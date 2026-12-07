/* Importes iniciales en Fénix. Cada fila sigue el orden de su división en el catálogo. */
const rateSchedule = {
  Intelligence: "16m 420e 28s 160s 19m 780p 380e 1800m 45s 900s 125s 240p",
  Neuro: "85s 780e 250s 160s 4200i 28m 115s 12m 85s 65s 24s 510i",
  Dream: "9m 19s 12s 55s 36m 82s 35m 78s 48s 68s 26m 74s",
  BioGenesis: "3400t 8600t 24000t 78000p 15000t 680t 36000t 1100t 360t 3900t 7500t 630t 21000t 17200t 125000p 54000t",
  Chronos: "510s 9600p 840s 64m 120s 620s 18500p 44m 5200s 290s 75m 185s 390e",
  Quantum: "950s 280m 360s 890i 24000p 2700i 85000p 13000s 32000p 160000p 56000p 21000p 3700s 19000i",
  Space: "7400v 180000v 1450000i 7800000p 5400000p 4800000000p 1200000p 215000000p 2650000000p 215000i 225000p 6800000p 3600d 9400000000p 18000000000p 6400000000p 240000p 1600000000p",
  CyberLife: "1450i 90m 2900i 95s 240i 18500p 8400p 38m 1100i 7400p 160s 65t 1350w 56000p 250e 180e",
  Genesis: "310000p 82000p 9400p 18000p 6300p 310s 96000p 68000p 1200d 2400e 4200p 850m",
  Matter: "870i 11t 6900t 3600p 830t 110t 2500t 48t 85t 12000p 4600i 490i 51000p 22000p",
  Energy: "12400i 62000p 240000p 960i 145000i 260000000p 180000000p 8600i 92000000p 1800i 98000p 31000i",
  Reality: "75s 130s 780s 95s 165s 940i 18m 52s 14m 97500p 3300s 125s 38s 23m",
  Sentinel: "430i 4800i 1150p 26m 73s 95m 18m 320m 21000i 44e 3600i 240e 25m 85m 160e",
  Terra: "960000p 85000p 270000p 180000p 64000p 460000p 78000000p 32500000p 360000p 35000p 165000000p 390000p 24000000p 8500000p",
  Eternity: "680m 42m 89m 3900e 58m 120e 8400e 16m 48e 620e 32m 1800e 920p 2600e",
  Psyche: "95s 42s 74s 45s 88s 110s 5700p 10m 68s 155s 26m 7800p 6800p",
  Lifestyle: "1450i 650i 160i 48t 24t 7m 21000i 940i 4300i 190i 42m 125i 28t 18s 11m 280w"
};
const legacyRates = "35s 175000m 480e 280000p 12s 320t";
const billingUnits = {
  m: "mes", s: "sesión", e: "expediente", p: "proyecto", i: "instalación",
  t: "intervención", v: "viaje", d: "día", w: "semana"
};
const rateBands = [
  ["Vida cotidiana", "Acceso personal, ocio y consumos de baja demanda", 1, 49],
  ["Servicio especializado", "Sesiones supervisadas, dispositivos y coberturas", 50, 999],
  ["Operación avanzada", "Infraestructura dedicada o entornos de acceso restringido", 1000, 24999],
  ["Contrato estratégico", "Instalaciones y despliegues con recursos compartidos a gran escala", 25000, 999999],
  ["Infraestructura mayor", "Proyectos orbitales, planetarios y estelares", 1000000, Infinity]
];
const fenixFormat = new Intl.NumberFormat("es-ES", {useGrouping: "always"});
function readRate(value) {
  const match = /^(\d+)([msepitvdw])$/.exec(value);
  if (!match) throw new Error("Tarifa no válida: " + value);
  const [, amount, code] = match;
  const credits = Number(amount);
  const band = rateBands.find(([, , minimum, maximum]) => credits >= minimum && credits <= maximum)[0];
  return {credits, unit: billingUnits[code], band, startingAt: "pitv".includes(code)};
}
const rates = Object.fromEntries([...canon.d, {key:"Colección", items:Array.from({length:6}, (_, i) => ({
  id: "COL-" + String(i + 1).padStart(3, "0")
}))}].flatMap(({key, items}) => {
  const values = (rateSchedule[key] || legacyRates).split(" ");
  if (values.length !== items.length) throw new Error("Tarifas incompletas: " + key);
  return items.map(({id}, i) => [id, readRate(values[i])]);
}));
function formatRate(rate) {
  return (rate.startingAt ? "Desde " : "") + fenixFormat.format(rate.credits) + " Fénix / " + rate.unit;
}
