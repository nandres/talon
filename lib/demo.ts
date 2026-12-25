import { randomInt } from 'node:crypto';

type Contacto = { nombre: string; telefono: string; correo: string | null };

/** El modo del negocio se consulta en el servidor. Los campos del visitante se ignoran en la demo. */
export function contactoReserva(demo: boolean, datos: Contacto): Contacto {
  if (demo !== false) {
    // Prefijo ficticio y sufijo independiente para que una reserva no sobreescriba otra.
    return { nombre: 'Visitante', telefono: '0000' + String(randomInt(1e10)).padStart(10, '0'), correo: null };
  }
  return { nombre: datos.nombre.slice(0, 80), telefono: datos.telefono.slice(0, 20), correo: datos.correo?.slice(0, 120) || null };
}

/** Las reservas anteriores al cambio también se muestran sin datos personales. */
export function contactoAgenda(demo: boolean, numero: number, datos: Contacto): Contacto {
  if (demo !== false) return { nombre: 'Visitante ' + String(numero).padStart(3, '0'), telefono: 'Simulado', correo: null };
  return datos;
}

const textos: Record<string, string> = {
  confirmacion: 'Tu turno quedó confirmado.',
  recordatorio: 'Te recordamos tu próximo turno.',
  cancelacion: 'Tu turno fue cancelado.',
  reprogramacion: 'Se modificó el horario de tu turno.',
};

export function mensajeVisible(demo: boolean, x: { tipo: string; destino: string; cuerpo: string }, numero?: number) {
  if (demo === false) return { destino: x.destino, cuerpo: x.cuerpo };
  // El texto original puede contener el nombre del cliente y su número de contacto.
  return { destino: numero ? 'Turno ' + String(numero).padStart(3, '0') : 'Visitante', cuerpo: textos[x.tipo] ?? 'Aviso simulado.' };
}
