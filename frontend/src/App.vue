<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { usuario, cerrarSesion } from './sesion'
import MenuLateral from './components/MenuLateral.vue'

const router = useRouter()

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
    <nav>
      <RouterLink to="/">Portal público</RouterLink>
      <template v-if="usuario">
        <span class="nombre-usuario">{{ usuario.nombre }} ({{ usuario.rol }})</span>
        <a href="#" @click.prevent="salir">Salir</a>
      </template>
      <RouterLink v-else to="/login">Iniciar sesión</RouterLink>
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

@media (max-width: 700px) {
  .logos { width: 100%; justify-content: space-between; padding: 5px 4px; }
  .logo { height: 30px; padding: 0 7px; }
  .logo img { height: 26px; }
  .logo-texto b { font-size: 12px; }
  .logo-texto small { font-size: 8px; letter-spacing: .4px; }
}
</style>
