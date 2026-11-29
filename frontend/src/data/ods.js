// Catálogo de los 17 Objetivos de Desarrollo Sostenible (ODS)
// Nombres oficiales en español y colores institucionales de Naciones Unidas.
// Referencia: https://ods.mma.gob.cl/que-son-los-ods/
export const ODS = [
  { numero: 1, nombre: 'Fin de la pobreza', color: '#E5243B' },
  { numero: 2, nombre: 'Hambre cero', color: '#DDA63A' },
  { numero: 3, nombre: 'Salud y bienestar', color: '#4C9F38' },
  { numero: 4, nombre: 'Educación de calidad', color: '#C5192D' },
  { numero: 5, nombre: 'Igualdad de género', color: '#FF3A21' },
  { numero: 6, nombre: 'Agua limpia y saneamiento', color: '#26BDE2' },
  { numero: 7, nombre: 'Energía asequible y no contaminante', color: '#FCC30B' },
  { numero: 8, nombre: 'Trabajo decente y crecimiento económico', color: '#A21942' },
  { numero: 9, nombre: 'Industria, innovación e infraestructura', color: '#FD6925' },
  { numero: 10, nombre: 'Reducción de las desigualdades', color: '#DD1367' },
  { numero: 11, nombre: 'Ciudades y comunidades sostenibles', color: '#FD9D24' },
  { numero: 12, nombre: 'Producción y consumo responsables', color: '#BF8B2E' },
  { numero: 13, nombre: 'Acción por el clima', color: '#3F7E44' },
  { numero: 14, nombre: 'Vida submarina', color: '#0A97D9' },
  { numero: 15, nombre: 'Vida de ecosistemas terrestres', color: '#56C02B' },
  { numero: 16, nombre: 'Paz, justicia e instituciones sólidas', color: '#00689D' },
  { numero: 17, nombre: 'Alianzas para lograr los objetivos', color: '#19486A' }
]

export const odsPorNumero = (numero) => ODS.find(o => o.numero === Number(numero))

// Devuelve los ODS de un proyecto ordenados, ignorando números que no existen
export const odsDelProyecto = (proyecto) =>
  (proyecto?.ods || []).map(odsPorNumero).filter(Boolean).sort((a, b) => a.numero - b.numero)
