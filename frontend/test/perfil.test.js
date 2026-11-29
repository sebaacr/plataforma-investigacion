import assert from 'node:assert/strict'
import test from 'node:test'
import { validarPerfil, limpiarPerfil, textoAAsignaturas } from '../src/services/perfilAcademico.js'
import { odsDelProyecto, ODS } from '../src/data/ods.js'

test('el perfil acepta hasta 15 asignaturas', () => {
  assert.equal(validarPerfil({}), '')
  assert.equal(validarPerfil({ facultad: 'Facultad de Ingeniería', asignaturas: Array(15).fill('Asignatura') }), '')
  assert.notEqual(validarPerfil({ asignaturas: Array(16).fill('Asignatura') }), '')
})

test('el perfil académico solo guarda filiación y asignaturas', () => {
  const perfil = limpiarPerfil({ facultad: 'Ingeniería', orcid: 'https://orcid.org/1', researchgate: 'x' })
  assert.deepEqual(Object.keys(perfil), ['facultad', 'carrera', 'posgrado', 'asignaturas'])
})

test('las asignaturas escritas con comas se guardan como lista', () => {
  assert.deepEqual(textoAAsignaturas(' Cálculo, , Física '), ['Cálculo', 'Física'])
  assert.deepEqual(limpiarPerfil({ asignaturas: 'A, B', facultad: ' Ingeniería ' }).asignaturas, ['A', 'B'])
  assert.equal(limpiarPerfil({ facultad: ' Ingeniería ' }).facultad, 'Ingeniería')
})

test('el catálogo tiene los 17 ODS y el proyecto muestra solo números válidos y ordenados', () => {
  assert.equal(ODS.length, 17)
  assert.deepEqual(odsDelProyecto({ ods: [10, 4, 99] }).map(o => o.numero), [4, 10])
  assert.deepEqual(odsDelProyecto({}), [])
})
