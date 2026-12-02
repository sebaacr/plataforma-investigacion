const textoFuncion = { colaborador: 'Colaborador', coinvestigador: 'Co-investigador' }

export function proyectosDeParticipante(usuarioId, proyectos, participaciones, tareas = []) {
  const vistos = new Set()
  return participaciones
    .filter(p => p.usuarioId === usuarioId)
    .map(p => {
      const proyecto = proyectos.find(pr => pr.id === p.proyectoId)
      if (!proyecto || vistos.has(proyecto.id)) return null
      vistos.add(proyecto.id)
      const suyas = tareas.filter(t => t.proyectoId === proyecto.id && t.responsableId === usuarioId)
      return {
        proyecto,
        funcion: textoFuncion[p.funcion] || p.funcion || 'Colaborador',
        fechaIngreso: p.fechaIngreso || '',
        totalTareas: suyas.length,
        tareasPendientes: suyas.filter(t => t.estado !== 'cumplida').length
      }
    })
    .filter(Boolean)
    .sort((a, b) => a.proyecto.titulo.localeCompare(b.proyecto.titulo, 'es'))
}
