import assert from 'node:assert/strict'
import test from 'node:test'
import { proyectosDeParticipante } from '../src/services/misProyectos.js'

const proyectos = [
  { id: '1', titulo: 'Hábitos de estudio' },
  { id: '2', titulo: 'Uso de IA en educación rural' },
  { id: '3', titulo: 'Calidad del agua' }
]

const participaciones = [
  { proyectoId: '1', usuarioId: 'juan', funcion: 'colaborador', fechaIngreso: '2026-09-01' },
  { proyectoId: '2', usuarioId: 'juan', funcion: 'colaborador', fechaIngreso: '2026-11-28' },
  { proyectoId: '3', usuarioId: 'maria', funcion: 'colaborador' }
]

const tareas = [
  { proyectoId: '1', responsableId: 'juan', estado: 'pendiente' },
  { proyectoId: '1', responsableId: 'juan', estado: 'cumplida' },
  { proyectoId: '1', responsableId: 'maria', estado: 'pendiente' }
]

test('el colaborador ve todos los proyectos donde participa, aunque no tenga tareas', () => {
  const lista = proyectosDeParticipante('juan', proyectos, participaciones, tareas)
  assert.deepEqual(lista.map(m => m.proyecto.id), ['1', '2'])
  const sinTareas = lista.find(m => m.proyecto.id === '2')
  assert.equal(sinTareas.totalTareas, 0)
  assert.equal(sinTareas.tareasPendientes, 0)
})

test('cuenta solo las tareas propias y cuántas faltan por terminar', () => {
  const [habitos] = proyectosDeParticipante('juan', proyectos, participaciones, tareas)
  assert.equal(habitos.totalTareas, 2)
  assert.equal(habitos.tareasPendientes, 1)
  assert.equal(habitos.funcion, 'Colaborador')
})

test('no muestra proyectos de otras personas ni proyectos repetidos', () => {
  const repetida = [...participaciones, { proyectoId: '1', usuarioId: 'juan', funcion: 'colaborador' }]
  const lista = proyectosDeParticipante('juan', proyectos, repetida, tareas)
  assert.equal(lista.length, 2)
  assert.ok(!lista.some(m => m.proyecto.id === '3'))
})
