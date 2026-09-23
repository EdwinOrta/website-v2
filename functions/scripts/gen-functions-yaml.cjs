#!/usr/bin/env node
/*
 * Genera functions/functions.yaml para el discovery de firebase-tools.
 *
 * firebase-tools descubre las funciones spawn-eando el bin .cmd de
 * `firebase-functions`; en esta máquina Node no puede spawnear .cmd
 * (EINVAL), así que generamos el manifest de antemano (en predeploy).
 * Si el archivo existe, firebase-tools lo usa directamente sin spawnear nada
 * (detectFromYaml) y el deploy funciona sin tocar la configuración.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const functionsDir = path.resolve(__dirname, "..");

async function main() {
  // Requiere por ruta directa: el package.json de firebase-functions tiene un
  // mapa "exports" que bloquea los subpaths de ./lib/runtime/*.
  const sdk = (rel) =>
    require(path.join(functionsDir, "node_modules", "firebase-functions", rel));
  const { loadStack } = sdk(path.join("lib", "runtime", "loader.js"));
  const { stackToWire } = sdk(path.join("lib", "runtime", "manifest.js"));

  const stack = await loadStack(functionsDir);
  const wire = stackToWire(stack);
  const outPath = path.join(functionsDir, "functions.yaml");
  fs.writeFileSync(outPath, JSON.stringify(wire, null, 2), "utf8");
  const names = Object.keys(wire.endpoints ?? {});
  console.log(`functions.yaml generado: ${names.join(", ")}`);
}

main().catch((err) => {
  console.error("gen-functions-yaml falló:", err);
  process.exit(1);
});
