<script setup>
// Insignia de un ODS con su número, nombre y color oficial
defineProps({ ods: Object, chica: Boolean })
</script>

<template>
  <span class="insignia-ods" :class="{ chica }" :style="{ background: ods.color }" :title="`ODS ${ods.numero}: ${ods.nombre}`">
    <b>{{ ods.numero }}</b>
    <span>{{ ods.nombre }}</span>
  </span>
</template>

<style scoped>
.insignia-ods { display: inline-flex; flex-direction: column; justify-content: space-between; gap: 6px; box-sizing: border-box; min-width: 96px; max-width: 170px; min-height: 96px; padding: 8px 10px; color: white; font-size: 11px; font-weight: 600; line-height: 1.2; text-transform: uppercase; vertical-align: top; border-radius: 10px; }
.insignia-ods b { font-size: 26px; line-height: 1; }
.insignia-ods span { word-break: keep-all; overflow-wrap: normal; hyphens: none; }
.insignia-ods.chica { min-width: 64px; max-width: 120px; min-height: 64px; padding: 5px 7px; gap: 4px; font-size: 8px; border-radius: 8px; }
.insignia-ods.chica b { font-size: 18px; }
</style>
