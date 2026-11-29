<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { usuario, cerrarSesion } from './sesion'
import MenuLateral from './components/MenuLateral.vue'

const router = useRouter()

const nombresRol = { admin: 'Administrador', investigador: 'Investigador', colaborador: 'Colaborador' }
const rolTexto = computed(() => nombresRol[usuario.value?.rol] || usuario.value?.rol || '')
const inicial = computed(() => {
  const nombre = (usuario.value?.nombre || '').replace(/^(dra?\.|dr\.)\s*/i, '')
  return nombre.charAt(0).toUpperCase()
})

function salir() {
  cerrarSesion()
  router.push('/')
}
</script>

<template>
  <header class="barra-top">
    <RouterLink to="/" class="logos" aria-label="Ir al portal público">
      <span class="logo logo-texto"><b>UNACH</b></span>
      <span class="logo"><img src="/logos/crea-evas.svg" alt="CREA-EVAS" /></span>
      <span class="logo logo-texto"><small>Ingeniería</small><b>Informática</b></span>
      <span class="logo logo-texto"><b>CDT</b></span>
    </RouterLink>
    <nav class="nav-top">
      <RouterLink to="/" class="nav-boton contorno" exact-active-class="activo">
        <span aria-hidden="true">⌂</span> Portal público
      </RouterLink>
      <template v-if="usuario">
        <span class="usuario-chip">
          <span class="avatar" aria-hidden="true">{{ inicial }}</span>
          <span class="usuario-datos">
            <b>{{ usuario.nombre }}</b>
            <small v-if="rolTexto !== usuario.nombre">{{ rolTexto }}</small>
          </span>
        </span>
        <button type="button" class="nav-boton contorno" @click="salir">
          Salir <span aria-hidden="true">→</span>
        </button>
      </template>
      <RouterLink v-else to="/login" class="nav-boton relleno">
        Iniciar sesión <span aria-hidden="true">→</span>
      </RouterLink>
    </nav>
  </header>

  <div v-if="usuario" class="contenedor">
    <MenuLateral />
    <main class="principal"><RouterView /></main>
  </div>
  <RouterView v-else />
</template>

<style scoped>
/* Franja de logos: una sola cápsula blanca con los logos separados por líneas finas */
.logos { display: flex; align-items: center; background: white; border-radius: 14px; padding: 6px; text-decoration: none; box-shadow: 0 2px 8px rgba(0, 0, 0, .15); }
.logo { display: flex; align-items: center; height: 40px; padding: 0 14px; }
.logo + .logo { border-left: 1px solid #dfe5ec; }
.logo img { height: 38px; display: block; }
.logo-texto { flex-direction: column; justify-content: center; color: var(--azul); line-height: 1.1; }
.logo-texto b { font-size: 15px; font-weight: 800; letter-spacing: .5px; }
.logo-texto small { font-size: 10px; text-transform: uppercase; letter-spacing: .8px; color: #5b6b7c; }

.nav-top { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.nav-boton { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 999px; font: inherit; font-size: 14px; font-weight: 600; text-decoration: none; cursor: pointer; transition: background .15s, color .15s, border-color .15s, transform .15s; }
.nav-boton:hover { transform: translateY(-1px); }
.nav-boton:focus-visible { outline: 2px solid white; outline-offset: 2px; }
.nav-boton.contorno { color: white; background: rgba(255, 255, 255, .08); border: 1px solid rgba(255, 255, 255, .45); }
.nav-boton.contorno:hover, .nav-boton.contorno.activo { background: white; color: var(--azul); border-color: white; }
.nav-boton.relleno { color: var(--azul); background: white; border: 1px solid white; box-shadow: 0 2px 8px rgba(0, 0, 0, .15); }
.nav-boton.relleno:hover { background: #e8f1fb; }

.usuario-chip { display: inline-flex; align-items: center; gap: 9px; padding: 4px 14px 4px 4px; border-radius: 999px; background: rgba(255, 255, 255, .1); color: white; }
.avatar { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: white; color: var(--azul); font-weight: 800; font-size: 14px; }
.usuario-datos { display: flex; flex-direction: column; line-height: 1.15; }
.usuario-datos b { font-size: 13px; }
.usuario-datos small { font-size: 11px; opacity: .8; }

@media (max-width: 700px) {
  .nav-top { width: 100%; justify-content: center; }
  .nav-boton { padding: 7px 13px; font-size: 13px; }
  .usuario-chip { order: -1; width: 100%; justify-content: center; background: transparent; }
  .logos { width: 100%; justify-content: space-between; padding: 5px 4px; }
  .logo { height: 30px; padding: 0 7px; }
  .logo img { height: 26px; }
  .logo-texto b { font-size: 12px; }
  .logo-texto small { font-size: 8px; letter-spacing: .4px; }
}
</style>
