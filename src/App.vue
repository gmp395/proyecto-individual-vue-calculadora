<script setup>
import ConversorDivisas from './components/ConversorDivisas.vue'
import ElTiempo from './components/ElTiempo.vue'
import Calculadora from './components/Calculadora.vue'
</script>

<template>
  <main class="app-movil">
    <ConversorDivisas />
    <ElTiempo />
    <Calculadora />
  </main>
</template>

<style>
body {
  margin: 0;
  overflow-x: hidden;
  background-color: #d8d5cc;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 24px 0;
}

* {
  box-sizing: border-box;
  min-width: 0;
}

.app-movil {
  max-width: 320px;
  width: 100%;
  background-color: #ffffff;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>