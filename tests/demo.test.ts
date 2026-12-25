import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contactoAgenda, contactoReserva, mensajeVisible } from '../lib/demo.ts';

const visitante = { nombre: 'Persona de prueba', telefono: '0981555555', correo: 'ejemplo@example.org' };

test('la demo descarta los datos enviados incluso si el cliente todavía usa el formulario anterior', () => {
  const datos = contactoReserva(true, visitante);
  assert.equal(datos.nombre, 'Visitante');
  assert.equal(datos.correo, null);
  assert.match(datos.telefono, /^0000\d{10}$/);
});

test('ni la agenda ni el texto de avisos previos revelan los datos de la reserva en demo', () => {
  assert.deepEqual(contactoAgenda(true, 8, visitante), { nombre: 'Visitante 008', telefono: 'Simulado', correo: null });
  assert.deepEqual(mensajeVisible(true, { tipo: 'confirmacion', destino: visitante.telefono, cuerpo: visitante.nombre }, 8),
    { destino: 'Turno 008', cuerpo: 'Tu turno quedó confirmado.' });
});

test('fuera de la demo el contacto y los avisos se conservan', () => {
  assert.deepEqual(contactoReserva(false, visitante), visitante);
  assert.deepEqual(contactoAgenda(false, 8, visitante), visitante);
  const aviso = { destino: visitante.telefono, cuerpo: 'Hola ' + visitante.nombre };
  assert.deepEqual(mensajeVisible(false, { ...aviso, tipo: 'recordatorio' }), aviso);
});
