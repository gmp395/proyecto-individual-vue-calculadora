import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMemoriaStore = defineStore('memoria', () => {
  const valorGuardado = ref(0)

  function sumarAMemoria(numero) {
    valorGuardado.value += numero
  }

  function borrarMemoria() {
    valorGuardado.value = 0
  }

  return { valorGuardado, sumarAMemoria, borrarMemoria }
})