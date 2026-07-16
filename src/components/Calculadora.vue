<script setup>
import { ref } from 'vue'
import { useMemoriaStore } from '@/stores/memoria'

const memoria = useMemoriaStore()

const pantalla = ref('0')
const operandoAnterior = ref(null)
const operadorActual = ref(null)
const esperandoNuevoNumero = ref(false)

function pulsarNumero(numero) {
  if (pantalla.value === '0' || pantalla.value === 'Error' || esperandoNuevoNumero.value) {
    pantalla.value = String(numero)
    esperandoNuevoNumero.value = false
  } else {
    pantalla.value += numero
  }
}

function limpiar() {
  pantalla.value = '0'
  operandoAnterior.value = null
  operadorActual.value = null
  esperandoNuevoNumero.value = false
}

function pulsarPunto() {
  if (esperandoNuevoNumero.value) {
    pantalla.value = '0.'
    esperandoNuevoNumero.value = false
    return
  }
  if (!pantalla.value.includes('.')) {
    pantalla.value += '.'
  }
}

function calcular() {
  if (operadorActual.value === null) return

  const actual = parseFloat(pantalla.value)
  let resultado

  switch (operadorActual.value) {
    case '+':
      resultado = operandoAnterior.value + actual
      break
    case '-':
      resultado = operandoAnterior.value - actual
      break
    case '×':
      resultado = operandoAnterior.value * actual
      break
    case '÷':
      if (actual === 0) {
        pantalla.value = 'Error'
        operandoAnterior.value = null
        operadorActual.value = null
        esperandoNuevoNumero.value = false
        return
      }
      resultado = operandoAnterior.value / actual
      break
  }

  pantalla.value = String(resultado)
  operandoAnterior.value = resultado
  operadorActual.value = null
  esperandoNuevoNumero.value = true
}

function elegirOperador(op) {
  if (operadorActual.value !== null) {
    calcular()
  } else {
    operandoAnterior.value = parseFloat(pantalla.value)
  }
  operadorActual.value = op
  esperandoNuevoNumero.value = true
}

function memoriaMasSumar() {
  memoria.sumarAMemoria(parseFloat(pantalla.value))
}

function memoriaRecuperar() {
  pantalla.value = String(memoria.valorGuardado)
}

function memoriaBorrar() {
  memoria.borrarMemoria()
}
</script>

<template>
  <section class="calculadora">
    <div class="memoria">
      <button @click="memoriaMasSumar">M+</button>
      <button @click="memoriaRecuperar">MR</button>
      <button @click="memoriaBorrar">MC</button>
    </div>
    <output class="pantalla">{{ pantalla }}</output>
    <div class="teclado">
      <button @click="pulsarNumero(7)">7</button>
      <button @click="pulsarNumero(8)">8</button>
      <button @click="pulsarNumero(9)">9</button>
      <button @click="elegirOperador('÷')" class="operador">÷</button>

      <button @click="pulsarNumero(4)">4</button>
      <button @click="pulsarNumero(5)">5</button>
      <button @click="pulsarNumero(6)">6</button>
      <button @click="elegirOperador('×')" class="operador">×</button>

      <button @click="pulsarNumero(1)">1</button>
      <button @click="pulsarNumero(2)">2</button>
      <button @click="pulsarNumero(3)">3</button>
      <button @click="elegirOperador('-')" class="operador">−</button>

      <button @click="pulsarNumero(0)" class="cero">0</button>
      <button @click="pulsarPunto">.</button>
      <button @click="elegirOperador('+')" class="operador">+</button>

      <button @click="calcular" class="igual">=</button>
      <button @click="limpiar" class="ce">CE</button>
    </div>
  </section>
</template>

<style scoped>
.calculadora {
  padding: 10px;
}

.pantalla {
  background-color: #eaf7ec;
  border-radius: 8px;
  padding: 10px;
  text-align: right;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 8px;
  display: block;
}

.teclado {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  grid-template-areas:
    "n7 n8 n9 div"
    "n4 n5 n6 mul"
    "n1 n2 n3 min"
    "n0 n0 dot mas"
    "ce ce igual igual";
}

.teclado button:nth-child(1)  { grid-area: n7; }
.teclado button:nth-child(2)  { grid-area: n8; }
.teclado button:nth-child(3)  { grid-area: n9; }
.teclado button:nth-child(4)  { grid-area: div; }
.teclado button:nth-child(5)  { grid-area: n4; }
.teclado button:nth-child(6)  { grid-area: n5; }
.teclado button:nth-child(7)  { grid-area: n6; }
.teclado button:nth-child(8)  { grid-area: mul; }
.teclado button:nth-child(9)  { grid-area: n1; }
.teclado button:nth-child(10) { grid-area: n2; }
.teclado button:nth-child(11) { grid-area: n3; }
.teclado button:nth-child(12) { grid-area: min; }
.teclado button:nth-child(13) { grid-area: n0; }
.teclado button:nth-child(14) { grid-area: dot; }
.teclado button:nth-child(15) { grid-area: mas; }
.teclado button:nth-child(16) { grid-area: igual; }
.teclado button:nth-child(17) { grid-area: ce; }

.teclado button {
  padding: 10px;
  font-size: 1.4rem;
  border: none;
  border-radius: 8px;
  background-color: #f5f3ec;
  cursor: pointer;
}

.teclado button.operador {
  background-color: #6b6ba3;
  color: white;
  font-size: 1.6rem;
  font-weight: bold;
}

.teclado button.ce {
  background-color: #d9c4a3;
}

.teclado button.igual {
  background-color: #2d2a5e;
  color: white;
  font-weight: bold;
}

.teclado button:hover {
  opacity: 0.85;
}

.memoria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-bottom: 8px;
}

.memoria button {
  padding: 8px;
  font-size: 0.95rem;
  border: none;
  border-radius: 8px;
  background-color: #cfe0f5;
  cursor: pointer;
}

.memoria button:hover {
  opacity: 0.85;
}
</style>