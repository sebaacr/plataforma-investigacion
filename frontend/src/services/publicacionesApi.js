import { solicitud, enviar } from './api'

export const obtenerPublicaciones = () => solicitud('/publicaciones')
export const obtenerPublicacion = (id) => solicitud(`/publicaciones/${id}`)
export const crearPublicacion = (datos) => enviar('/publicaciones', 'POST', datos)
export const actualizarPublicacion = (id, datos) => enviar(`/publicaciones/${id}`, 'PUT', datos)
export const eliminarPublicacion = (id) => solicitud(`/publicaciones/${id}`, { method: 'DELETE' })
