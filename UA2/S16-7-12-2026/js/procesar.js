// S16 · Ejercicio 2 · Preguntas sobre un vector de reservas.

const reservasDia = [
  { cliente: "Ana", servicio: "retrato", precio: 45000, pagada: true },
  { cliente: "Luis", servicio: "producto", precio: 30000, pagada: false },
  { cliente: "Carla", servicio: "evento", precio: 120000, pagada: true },
  { cliente: "Marco", servicio: "retrato", precio: 65000, pagada: false },
  { cliente: "Sofía", servicio: "producto", precio: 30000, pagada: true },
];

// 1. reduce suma el precio de todas las reservas.
const total = reservasDia.reduce((suma, reserva) => suma + reserva.precio, 0);
console.log("1. Total:", total);

// 2. filter obtiene las reservas pendientes; map extrae los nombres.
const sinPagar = reservasDia
  .filter((reserva) => !reserva.pagada)
  .map((reserva) => reserva.cliente);
console.log("2. Sin pagar:", sinPagar.join(", "));

// 3. find encuentra la primera reserva de tipo evento.
const evento = reservasDia.find((reserva) => reserva.servicio === "evento");
console.log("3. Evento:", evento?.cliente ?? "No hay reservas de eventos");

// 4. reduce encuentra la reserva de mayor precio.
const masCara = reservasDia.reduce((mayor, reserva) =>
  reserva.precio > mayor.precio ? reserva : mayor
);
console.log("4. Más cara:", `${masCara.cliente} (${masCara.precio})`);

// 5. filter cuenta cuántas reservas corresponden a retratos.
const cantidadRetratos = reservasDia.filter(
  (reserva) => reserva.servicio === "retrato"
).length;
console.log("5. Retratos:", cantidadRetratos);
