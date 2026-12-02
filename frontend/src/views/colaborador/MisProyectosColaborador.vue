<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { obtenerProyectos, obtenerParticipaciones } from '../../services/proyectosApi'
import { obtenerTareas } from '../../services/tareasApi'
import { obtenerUsuarios } from '../../services/usuariosApi'
import { proyectosDeParticipante } from '../../services/misProyectos'
import { usuario } from '../../sesion'

const proyectos = ref([])
const participaciones = ref([])
const tareas = ref([])
const usuarios = ref([])
const cargando = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    proyectos.value = await obtenerProyectos()
    participaciones.value = await obtenerParticipaciones()
    tareas.value = await obtenerTareas()
    usuarios.value = await obtenerUsuarios()
  } catch { error.value = 'No se pudo conectar con la API.' }
  finally { cargando.value = false }
})

const misProyectos = computed(() =>
  proyectosDeParticipante(usuario.value.id, proyectos.value, participaciones.value, tareas.value)
)

const nombreDe = (id) => usuarios.value.find(u => u.id === id)?.nombre || '—'
const formato = (f) => f ? f.split('-').reverse().join('/') : '—'
</script>

<template>
  <h2>Mis proyectos</h2>
  <p class="meta">Proyectos en los que participas, tengas o no tareas asignadas.</p>

  <p v-if="error" class="error">{{ error }}</p>
  <p v-if="cargando">Cargando proyectos...</p>
  <p v-else-if="!error && misProyectos.length === 0">Todavía no participas en ningún proyecto.</p>

  <div class="lista-proyectos">
    <article v-for="m in misProyectos" :key="m.proyecto.id" class="tarjeta-proyecto">
      <div class="cabecera">
        <h3>{{ m.proyecto.titulo }}</h3>
        <span class="estado-proyecto" :class="m.proyecto.estado">{{ m.proyecto.estado }}</span>
      </div>

      <dl>
        <dt>Mi función</dt><dd>{{ m.funcion }}</dd>
        <dt>Investigador responsable</dt><dd>{{ nombreDe(m.proyecto.liderId) }}</dd>
        <dt>Fase actual</dt><dd>{{ m.proyecto.faseActual || '—' }}</dd>
        <dt>Participo desde</dt><dd>{{ formato(m.fechaIngreso) }}</dd>
      </dl>

      <p class="resumen-tareas" :class="{ sin: m.totalTareas === 0 }">
        <template v-if="m.totalTareas === 0">Sin tareas asignadas por ahora</template>
        <template v-else>{{ m.totalTareas }} tarea(s) · {{ m.tareasPendientes }} por terminar</template>
      </p>

      <div class="acciones">
        <RouterLink v-if="m.totalTareas" to="/mis-tareas" class="boton chico">Ver mis tareas</RouterLink>
        <RouterLink v-if="m.proyecto.esPublico" :to="`/proyecto/${m.proyecto.id}`" class="boton chico gris">Ficha pública</RouterLink>
      </div>
    </article>
  </div>
</template>

<style scoped>
.meta { color: #5b6b7c; margin-top: -6px; }
.lista-proyectos { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
.tarjeta-proyecto { background: white; border: 1px solid #dfe5ec; border-left: 5px solid var(--azul-claro); border-radius: 12px; padding: 16px 18px; display: flex; flex-direction: column; gap: 10px; }
.cabecera { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
.cabecera h3 { margin: 0; font-size: 16px; }
dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 0; font-size: 13px; }
dt { font-weight: 600; color: #5b6b7c; }
dd { margin: 0; }
.resumen-tareas { margin: 0; font-size: 13px; font-weight: 600; color: var(--azul); }
.resumen-tareas.sin { color: #8a96a3; font-weight: 500; }
.acciones { display: flex; gap: 8px; flex-wrap: wrap; margin-top: auto; }
</style>
