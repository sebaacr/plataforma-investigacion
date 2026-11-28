// Perfil académico público del investigador (filiación y enlaces de difusión)

export const perfilVacio = () => ({
  facultad: '', carrera: '', posgrado: '', asignaturas: [], orcid: '', researchgate: ''
})

// Convierte "Asignatura 1, Asignatura 2" en una lista limpia
export const textoAAsignaturas = (texto) =>
  String(texto || '').split(',').map(a => a.trim()).filter(Boolean)

const esEnlace = (url, dominio) => {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' && (u.hostname === dominio || u.hostname.endsWith('.' + dominio))
  } catch { return false }
}

// Devuelve un mensaje de error o '' si el perfil es válido
export function validarPerfil(perfil) {
  if (perfil.orcid && !esEnlace(perfil.orcid, 'orcid.org'))
    return 'El enlace de ORCID debe ser del tipo https://orcid.org/0000-0000-0000-0000.'
  if (perfil.researchgate && !esEnlace(perfil.researchgate, 'researchgate.net'))
    return 'El enlace de ResearchGate debe comenzar con https://www.researchgate.net/.'
  if ((perfil.asignaturas || []).length > 15) return 'Ingrese como máximo 15 asignaturas.'
  return ''
}

// Toma solo los campos del perfil y limpia los espacios
export const limpiarPerfil = (perfil) => ({
  facultad: String(perfil.facultad || '').trim(),
  carrera: String(perfil.carrera || '').trim(),
  posgrado: String(perfil.posgrado || '').trim(),
  asignaturas: Array.isArray(perfil.asignaturas) ? perfil.asignaturas : textoAAsignaturas(perfil.asignaturas),
  orcid: String(perfil.orcid || '').trim(),
  researchgate: String(perfil.researchgate || '').trim()
})
