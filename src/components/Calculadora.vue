<script setup>
import { ref } from 'vue'

const pantalla = ref('0')

function probarCambio() {
  pantalla.value = '5'
}
</script>

<template>
  <div class="calculadora">
    <div class="pantalla">{{ pantalla }}</div>
    <button @click="probarCambio">Probar</button>
  </div>
</template>

<style scoped>
.calculadora {
  max-width: 320px;
  margin: 0 auto;
  border-radius: 12px;
  background-color: #f0f0f0;
  padding: 16px;
}

.pantalla {
  background-color: #e8e8e0;
  border-radius: 8px;
  padding: 16px;
  text-align: right;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 12px;
}
</style>