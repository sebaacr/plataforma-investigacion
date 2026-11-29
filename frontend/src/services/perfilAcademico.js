// Perfil académico público del investigador (filiación)

export const perfilVacio = () => ({
  facultad: '', carrera: '', posgrado: '', asignaturas: []
})

// Convierte "Asignatura 1, Asignatura 2" en una lista limpia
export const textoAAsignaturas = (texto) =>
  String(texto || '').split(',').map(a => a.trim()).filter(Boolean)

// Devuelve un mensaje de error o '' si el perfil es válido
export function validarPerfil(perfil) {
  if ((perfil.asignaturas || []).length > 15) return 'Ingrese como máximo 15 asignaturas.'
  return ''
}

// Toma solo los campos del perfil y limpia los espacios
export const limpiarPerfil = (perfil) => ({
  facultad: String(perfil.facultad || '').trim(),
  carrera: String(perfil.carrera || '').trim(),
  posgrado: String(perfil.posgrado || '').trim(),
  asignaturas: Array.isArray(perfil.asignaturas) ? perfil.asignaturas : textoAAsignaturas(perfil.asignaturas)
})
