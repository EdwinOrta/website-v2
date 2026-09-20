"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listPayments = exports.mpWebhook = exports.createPreference = void 0;
const crypto_1 = require("crypto");
const app_1 = require("firebase-admin/app");
const firestore_1 = require("firebase-admin/firestore");
const https_1 = require("firebase-functions/v2/https");
const v2_1 = require("firebase-functions/v2");
const params_1 = require("firebase-functions/params");
(0, v2_1.setGlobalOptions)({ region: "us-central1", maxInstances: 10 });
(0, app_1.initializeApp)();
const db = (0, firestore_1.getFirestore)();
const MP_API = "https://api.mercadopago.com";
const WHATSAPP_URL = "https://wa.me/525579388566";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/**
 * Cursos comprables en línea: talleres de 5 semanas.
 * Clave: <dia>-ind | <dia>-par. Precios MXN antes de promo.
 * Debe coincidir con `productId` de los talleres en components/pricing-section.tsx
 * y con los precios mostrados en la página.
 */
const CATALOG = {
    "sabados-ind": {
        title: "Taller de Salsa (5 semanas) · Sábados 12:00-2:00 PM · Mixcoac · Individual",
        base: 1300,
    },
    "sabados-par": {
        title: "Taller de Salsa (5 semanas) · Sábados 12:00-2:00 PM · Mixcoac · En pareja",
        base: 2200,
    },
    "domingos-ind": {
        title: "Taller de Salsa (5 semanas) · Domingos 11:00 AM-1:00 PM · Mixcoac · Individual",
        base: 1300,
    },
    "domingos-par": {
        title: "Taller de Salsa (5 semanas) · Domingos 11:00 AM-1:00 PM · Mixcoac · En pareja",
        base: 2200,
    },
    "lunes-ind": {
        title: "Taller de Salsa (5 semanas) · Lunes y Miércoles 8:00-9:30 PM · Mixcoac · Individual",
        base: 1300,
    },
    "lunes-par": {
        title: "Taller de Salsa (5 semanas) · Lunes y Miércoles 8:00-9:30 PM · Mixcoac · En pareja",
        base: 2200,
    },
    "martes-ind": {
        title: "Taller de Salsa (5 semanas) · Martes y Jueves 8:00-9:30 PM · Mixcoac y Azcapotzalco · Individual",
        base: 1300,
    },
    "martes-par": {
        title: "Taller de Salsa (5 semanas) · Martes y Jueves 8:00-9:30 PM · Mixcoac y Azcapotzalco · En pareja",
        base: 2200,
    },
};
// ⚠️ Mantener sincronizado con lib/promo.ts (lado cliente)
const PROMO_END = new Date("2026-09-30T23:59:59").getTime();
const PROMO_DISCOUNT = 0.5;
function priceFor(base) {
    return Date.now() < PROMO_END ? Math.round(base * (1 - PROMO_DISCOUNT)) : base;
}
function safeEqual(a, b) {
    const ab = Buffer.from(a);
    const bb = Buffer.from(b);
    if (ab.length !== bb.length)
        return false;
    return (0, crypto_1.timingSafeEqual)(ab, bb);
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function setCors(res) {
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");
}
const SECRETS = {
    mpAccessToken: (0, params_1.defineSecret)("MP_ACCESS_TOKEN"),
    mpWebhookSecret: (0, params_1.defineSecret)("MP_WEBHOOK_SECRET"),
    siteUrl: (0, params_1.defineSecret)("SITE_URL"),
    resendKey: (0, params_1.defineSecret)("RESEND_API_KEY"),
    resendFrom: (0, params_1.defineSecret)("RESEND_FROM"),
    adminCode: (0, params_1.defineSecret)("ADMIN_CODE"),
};
async function secretValue(p) {
    try {
        return String(await p.value);
    }
    catch {
        return "";
    }
}
/**
 * Verifica la firma x-signature del webhook de Mercado Pago (v1):
 * header: "v1,t=<timestamp>,v1=<hmac sha256 hex>"
 * hmac = HMAC_SHA256("<timestamp>.<paymentId>", WEBHOOK_SECRET)
 */
function mpVerifySignature(header, paymentId, webhookSecret) {
    const match = header.match(/t=(\d+),v1=([a-f0-9]+)/i);
    if (!match)
        return false;
    const expected = (0, crypto_1.createHmac)("sha256", webhookSecret).update(`${match[1]}.${paymentId}`).digest("hex");
    return safeEqual(expected, match[2]);
}
function formatMXN(value) {
    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        maximumFractionDigits: 0,
    }).format(value);
}
function receiptHtml(d) {
    const fecha = d.fecha
        ? new Date(d.fecha).toLocaleDateString("es-MX", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "America/Mexico_City",
        })
        : "hoy";
    const rows = [
        ["Alumna / alumno", d.nombre],
        ["Curso", d.curso],
        ["Importe pagado", formatMXN(d.importe)],
        ["Fecha del pago", fecha],
        ["Método de pago", d.metodo || "—"],
        ["ID de pago (Mercado Pago)", d.paymentId],
    ];
    const body = rows
        .map(([k, v]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #eadfca;color:#8a7a66;font-size:13px;white-space:nowrap;">${k}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #eadfca;color:#241511;font-size:14px;font-weight:bold;">${v}</td>
        </tr>`)
        .join("");
    return `<!DOCTYPE html>
<html lang="es">
<body style="margin:0;padding:0;background:#f6f0e4;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f0e4;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #eadfca;max-width:600px;">
        <tr><td style="background:#c02318;padding:22px 32px;">
          <p style="margin:0;color:#ffffff;font-size:20px;font-weight:bold;">Somos Candela y Pica Pica</p>
          <p style="margin:4px 0 0;color:#f3c14b;font-size:13px;letter-spacing:2px;text-transform:uppercase;">Comprobante de pago</p>
        </td></tr>
        <tr><td style="padding:30px 32px 10px;">
          <p style="margin:0 0 10px;color:#241511;font-size:15px;">Hola, <strong>${d.nombre}</strong>:</p>
          <p style="margin:0 0 22px;color:#5c4d40;font-size:14px;line-height:1.6;">Recibimos tu pago. Este es tu comprobante y los datos de tu lugar en el taller. ¡Te esperamos en la pista!</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eadfca;border-radius:12px;overflow:hidden;">${body}
          </table>
        </td></tr>
        <tr><td style="padding:20px 32px 8px;">
          <p style="margin:0;color:#5c4d40;font-size:14px;line-height:1.6;">Si no reconoces este cargo o tienes cualquier duda, escríbenos al
          <a href="${WHATSAPP_URL}" style="color:#c02318;font-weight:bold;">WhatsApp +52 55 7938 8566</a> y con gusto te ayudamos.</p>
        </td></tr>
        <tr><td style="padding:18px 32px 26px;color:#a09078;font-size:12px;line-height:1.6;">
          Este comprobante se envió automáticamente desde <a href="https://somoscandelaypicapica.mx" style="color:#c02318;">somoscandelaypicapica.mx</a>.<br/>
          Usamos tu nombre y correo únicamente para confirmar tu reserva.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
/* ------------------------------------------------------------------ */
/* 1) Crea la preferencia de Checkout Pro y devuelve el init_point     */
/* ------------------------------------------------------------------ */
exports.createPreference = (0, https_1.onRequest)(async (req, res) => {
    setCors(res);
    if (req.method === "OPTIONS") {
        res.status(204).end();
        return;
    }
    if (req.method !== "POST") {
        res.status(405).json({ error: "Método no permitido." });
        return;
    }
    const { nombre, email, cursoId } = (req.body ?? {});
    const name = typeof nombre === "string" ? nombre.trim() : "";
    const mail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const key = typeof cursoId === "string" ? cursoId.trim() : "";
    if (name.length < 3 || name.length > 80) {
        res.status(400).json({ error: "Escribe tu nombre completo." });
        return;
    }
    if (!EMAIL_RE.test(mail)) {
        res.status(400).json({ error: "Escribe un correo electrónico válido (ahí llegará tu comprobante)." });
        return;
    }
    const item = CATALOG[key];
    if (!item) {
        res.status(400).json({ error: "Ese curso no está disponible en línea. Elige un taller de la lista." });
        return;
    }
    const token = await secretValue(SECRETS.mpAccessToken);
    if (!token) {
        console.error("createPreference: falta el secreto MP_ACCESS_TOKEN");
        res.status(503).json({ error: "Los pagos en línea están temporalmente desactivados. Escríbenos por WhatsApp." });
        return;
    }
    const siteUrl = (await secretValue(SECRETS.siteUrl)) || "https://somoscandelaypicapica.mx";
    const amount = priceFor(item.base);
    const externalReference = (0, crypto_1.randomUUID)();
    try {
        const mpRes = await fetch(`${MP_API}/checkout/preferences`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                items: [
                    {
                        id: key,
                        title: item.title,
                        description: "Taller de 5 semanas · Escuela de baile Somos Candela y Pica Pica",
                        quantity: 1,
                        unit_price: amount,
                        currency_id: "MXN",
                    },
                ],
                payer: { name: name, email: mail },
                external_reference: externalReference,
                statement_descriptor: "SOMOS CANDELA Y PICA",
                auto_return: "approved",
                back_urls: {
                    success: `${siteUrl}/pago-exitoso?estado=approved`,
                    pending: `${siteUrl}/pago-exitoso?estado=pending`,
                    failure: `${siteUrl}/pago-exitoso?estado=failure`,
                },
            }),
        });
        const mpJson = (await mpRes.json().catch(() => null));
        if (!mpRes.ok || !mpJson?.init_point) {
            console.error("createPreference: error de Mercado Pago", mpRes.status, JSON.stringify(mpJson));
            res.status(502).json({
                error: "No se pudo iniciar el pago. Intenta de nuevo en unos minutos o escríbenos por WhatsApp.",
            });
            return;
        }
        res.status(200).json({ initPoint: mpJson.init_point, externalReference });
    }
    catch (err) {
        console.error("createPreference: error inesperado", err);
        res.status(500).json({ error: "Ocurrió un error inesperado. Intenta de nuevo o escríbenos por WhatsApp." });
    }
});
/* ------------------------------------------------------------------ */
/* 2) Webhook de Mercado Pago: registra el pago y envía el comprobante */
/* ------------------------------------------------------------------ */
exports.mpWebhook = (0, https_1.onRequest)(async (req, res) => {
    if (req.method === "OPTIONS") {
        setCors(res);
        res.status(204).end();
        return;
    }
    if (req.method !== "POST") {
        res.status(405).end();
        return;
    }
    const topic = String(req.query.topic ?? "");
    const paymentId = String(req.query.id ?? "");
    if (topic !== "payment" || !paymentId) {
        res.status(200).json({ ignored: true });
        return;
    }
    const webhookSecret = await secretValue(SECRETS.mpWebhookSecret);
    const signature = req.headers["x-signature"];
    if (webhookSecret) {
        if (typeof signature !== "string" || !signature) {
            console.warn(`mpWebhook: llega sin firma (${paymentId})`);
            res.status(401).json({ error: "Falta la firma." });
            return;
        }
        if (!mpVerifySignature(signature, paymentId, webhookSecret)) {
            console.warn(`mpWebhook: firma inválida para el pago ${paymentId}`);
            res.status(401).json({ error: "Firma inválida." });
            return;
        }
    }
    else {
        console.warn("mpWebhook: MP_WEBHOOK_SECRET no configurado — verificando sin firma (solo desarrollo)");
    }
    const token = await secretValue(SECRETS.mpAccessToken);
    if (!token) {
        console.error("mpWebhook: falta MP_ACCESS_TOKEN");
        res.status(503).json({ error: "Configuración incompleta." });
        return;
    }
    let payment;
    try {
        const payRes = await fetch(`${MP_API}/v1/payments/${paymentId}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!payRes.ok) {
            console.warn(`mpWebhook: no pude consultar el pago ${paymentId} (${payRes.status})`);
            res.status(200).json({ ignored: true });
            return;
        }
        payment = await payRes.json();
    }
    catch (err) {
        console.error("mpWebhook: error consultando Mercado Pago", err);
        // 500 para que MP reintente
        res.status(500).json({ error: "Inténtalo de nuevo." });
        return;
    }
    const cursoId = payment?.order?.items?.[0]?.id;
    const curso = (cursoId && CATALOG[cursoId]?.title) ||
        payment?.order?.items?.[0]?.title ||
        payment?.description ||
        "Taller de salsa (5 semanas)";
    const receipt = {
        nombre: payment?.payer?.name || "—",
        email: (payment?.payer?.email || "").toLowerCase(),
        curso,
        importe: payment?.transaction_details?.total_paid_amount ?? payment?.transaction_amount ?? 0,
        moneda: payment?.currency_id || "MXN",
        fecha: payment?.date_approved || null,
        metodo: payment?.payment_method_id || "",
        paymentId: String(payment?.id ?? paymentId),
    };
    const doc = db.collection("payments").doc(String(payment.id));
    const existing = await doc.get();
    const data = {
        nombre: receipt.nombre,
        email: receipt.email,
        cursoId: cursoId ?? null,
        curso: receipt.curso,
        importe: receipt.importe,
        moneda: receipt.moneda,
        estado: payment.status,
        metodoPago: receipt.metodo,
        externalReference: payment?.external_reference || null,
        fechaCreacion: payment?.date_created || new Date().toISOString(),
        fechaPago: receipt.fecha,
        emailEnviado: existing?.data()?.emailEnviado ?? false,
        actualizado: new Date().toISOString(),
    };
    await doc.set(data, { merge: true });
    console.log(`mpWebhook: pago ${payment.id} registrado con estado ${payment.status}`);
    // Comprobante por correo, solo cuando el pago se aprueba (y no lo hayamos enviado ya)
    if (payment.status === "approved" && receipt.email && !data.emailEnviado) {
        const resendKey = await secretValue(SECRETS.resendKey);
        if (resendKey) {
            const from = (await secretValue(SECRETS.resendFrom)) || "Somos Candela y Pica Pica <onboarding@resend.dev>";
            try {
                const mailRes = await fetch("https://api.resend.com/emails", {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${resendKey}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        from,
                        to: [receipt.email],
                        subject: `Comprobante de pago · ${receipt.nombre} · Somos Candela y Pica Pica`,
                        html: receiptHtml(receipt),
                    }),
                });
                if (!mailRes.ok) {
                    const errText = await mailRes.text().catch(() => "");
                    console.error(`mpWebhook: Resend falló (${mailRes.status})`, errText);
                }
                else {
                    await doc.update({ emailEnviado: true });
                    console.log(`mpWebhook: comprobante enviado a ${receipt.email}`);
                }
            }
            catch (err) {
                console.error("mpWebhook: error enviando correo", err);
            }
        }
        else {
            console.warn("mpWebhook: RESEND_API_KEY no configurada — no se envió el comprobante");
        }
    }
    res.status(200).json({ ok: true });
});
/* ------------------------------------------------------------------ */
/* 3) Admin: listado de pagos (protegido con código de acceso)         */
/* ------------------------------------------------------------------ */
exports.listPayments = (0, https_1.onRequest)(async (req, res) => {
    setCors(res);
    if (req.method === "OPTIONS") {
        res.status(204).end();
        return;
    }
    if (req.method !== "POST") {
        res.status(405).json({ error: "Método no permitido." });
        return;
    }
    const { code, csv, limit } = (req.body ?? {});
    const adminCode = await secretValue(SECRETS.adminCode);
    if (!adminCode) {
        console.error("listPayments: ADMIN_CODE no configurado");
        res.status(503).json({ error: "No configurado." });
        return;
    }
    if (typeof code !== "string" || !safeEqual(code, adminCode)) {
        res.status(401).json({ error: "Código de acceso incorrecto." });
        return;
    }
    const max = Math.min(Math.max(Number(limit) || 300, 1), 1000);
    const snapshot = await db
        .collection("payments")
        .orderBy("actualizado", "desc")
        .limit(max)
        .get();
    const rows = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
    }));
    if (csv) {
        const headers = [
            "fechaPago",
            "nombre",
            "email",
            "curso",
            "importe",
            "moneda",
            "estado",
            "metodoPago",
            "paymentId",
            "externalReference",
        ];
        const escape = (v) => {
            const s = v == null ? "" : String(v);
            return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        };
        const lines = [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))];
        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", 'attachment; filename="pagos.csv"');
        res.send(lines.join("\n"));
        return;
    }
    res.status(200).json({ count: rows.length, payments: rows });
});
//# sourceMappingURL=index.js.map