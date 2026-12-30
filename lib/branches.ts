export interface Branch {
  id: "mixcoac" | "azcapotzalco"
  name: string
  address: string
  hours: { days: string; time: string }[]
}

export const BRANCHES: Branch[] = [
  {
    id: "mixcoac",
    name: "Mixcoac",
    address: "Av. Revolución 918, Sta. Cruz Atoyac, C.P. 03310, CDMX",
    hours: [
      { days: "Lunes y miércoles", time: "8:00 – 9:30 PM" },
      { days: "Martes y jueves", time: "8:00 – 9:30 PM" },
      { days: "Sábados", time: "12:00 – 1:30 PM" },
      { days: "Domingos", time: "11:00 AM – 12:30 PM" },
    ],
  },
  {
    id: "azcapotzalco",
    name: "Azcapotzalco",
    address: "Calle Castilla Ote. 69B, San Rafael, Azcapotzalco, 02010 Ciudad de México, CDMX",
    hours: [{ days: "Martes y jueves", time: "8:00 – 9:30 PM" }],
  },
]
