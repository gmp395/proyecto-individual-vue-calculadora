<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'

const cantidad = ref(100)
const monedaOrigen = ref('EUR')
const destinoUno = ref('USD')
const destinoDos = ref('JPY')
const tasas = ref(null)
const cargando = ref(true)
const error = ref(null)

const banderas = {
  EUR: 'https://flagcdn.com/w40/eu.png',
  USD: 'https://flagcdn.com/w40/us.png',
  JPY: 'https://flagcdn.com/w40/jp.png'
}

// --- Mapeo: convierte la respuesta cruda de CurrencyFreaks en un objeto simple { moneda: tasaNumerica } ---
function mapearTasas(respuestaApi) {
  const tasasMapeadas = {}
  for (const moneda in respuestaApi.rates) {
    tasasMapeadas[moneda] = parseFloat(respuestaApi.rates[moneda])
  }
  return tasasMapeadas
}

async function cargarTasas() {
  cargando.value = true
  error.value = null
  try {
    const apiKey = import.meta.env.VITE_CURRENCYFREAKS_API_KEY
    const respuesta = await axios.get(`https://api.currencyfreaks.com/v2.0/rates/latest?apikey=${apiKey}`)
    tasas.value = mapearTasas(respuesta.data)
  } catch (e) {
    error.value = 'No se pudieron cargar los tipos de cambio.'
    console.error(e)
  } finally {
    cargando.value = false
  }
}

onMounted(cargarTasas)

function convertir(destino) {
  if (!tasas.value) return null
  const tasaOrigen = monedaOrigen.value === 'USD' ? 1 : tasas.value[monedaOrigen.value]
  const tasaDestino = destino === 'USD' ? 1 : tasas.value[destino]
  const enUSD = cantidad.value / tasaOrigen
  return (enUSD * tasaDestino).toFixed(2)
}

function tasaUnidad(destino) {
  if (!tasas.value) return null
  const tasaOrigen = monedaOrigen.value === 'USD' ? 1 : tasas.value[monedaOrigen.value]
  const tasaDestino = destino === 'USD' ? 1 : tasas.value[destino]
  return (tasaDestino / tasaOrigen).toFixed(4)
}

const resultadoUno = computed(() => convertir(destinoUno.value))
const resultadoDos = computed(() => convertir(destinoDos.value))
const tasaUno = computed(() => tasaUnidad(destinoUno.value))
const tasaDos = computed(() => tasaUnidad(destinoDos.value))
</script>

<template>
  <section class="conversor">
    <header class="cabecera">
      <div class="icono-euro">€</div>
      <div class="titulos">
        <h2>Conversor de Divisas</h2>
        <p class="subtitulo">Tasas en vivo</p>
      </div>
      <button class="btn-refrescar" @click="cargarTasas" title="Actualizar tasas">↻</button>
    </header>

    <p v-if="cargando">Cargando tipos de cambio...</p>
    <p v-else-if="error">{{ error }}</p>

    <div v-else>
      <label class="etiqueta">De</label>
      <div class="fila-origen">
        <input type="number" v-model.number="cantidad" min="0" />
        <div class="selector-con-bandera">
          <img :src="banderas[monedaOrigen]" class="bandera-img" alt="" />
          <select v-model="monedaOrigen">
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
            <option value="JPY">JPY</option>
          </select>
        </div>
      </div>

      <label class="etiqueta">A</label>
      <div class="fila-a-contenedor">
        <div class="filas-resultado">
          <div class="fila-resultado">
            <div class="selector-con-bandera">
              <img :src="banderas[destinoUno]" class="bandera-img" alt="" />
              <select v-model="destinoUno">
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="JPY">JPY</option>
              </select>
            </div>
            <output class="valor">{{ resultadoUno }}</output>
          </div>
          <div class="fila-resultado">
            <div class="selector-con-bandera">
              <img :src="banderas[destinoDos]" class="bandera-img" alt="" />
              <select v-model="destinoDos">
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="JPY">JPY</option>
              </select>
            </div>
            <output class="valor">{{ resultadoDos }}</output>
          </div>
        </div>
      </div>

      <p class="tasas-info">1 {{ monedaOrigen }} = {{ tasaUno }} {{ destinoUno }} · 1 {{ monedaOrigen }} = {{ tasaDos }} {{ destinoDos }}</p>
    </div>
  </section>
</template>

<style scoped>
.conversor {
  background-color: #f5f3ec;
  border-radius: 16px;
  padding: 10px 12px;
  color: #2d2a5e;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.cabecera {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.icono-euro {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background-color: #2d2a5e;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.titulos {
  flex: 1;
  min-width: 0;
}

.titulos h2 {
  font-size: 0.85rem;
  margin: 0;
}

.subtitulo {
  font-size: 0.6rem;
  color: #6b6ba3;
  margin: 0;
}

.btn-refrescar {
  background: none;
  border: none;
  color: #2d2a5e;
  font-size: 1rem;
  cursor: pointer;
  padding: 2px;
}

.etiqueta {
  display: block;
  font-size: 0.65rem;
  color: #6b6ba3;
  margin-bottom: 2px;
}

.fila-origen {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
}

.fila-origen input {
  flex: 1;
  min-width: 0;
  padding: 5px 8px;
  border-radius: 6px;
  border: 1px solid #d8d4c8;
  font-size: 0.85rem;
  background-color: white;
}

.selector-con-bandera {
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: white;
  border: 1px solid #d8d4c8;
  border-radius: 6px;
  padding: 5px 6px;
  flex-shrink: 0;
}

.selector-con-bandera select {
  border: none;
  background: transparent;
  font-size: 0.8rem;
  font-weight: bold;
  color: #2d2a5e;
  cursor: pointer;
}

.bandera-img {
  width: 16px;
  height: 11px;
  object-fit: cover;
  border-radius: 2px;
}

.fila-a-contenedor {
  display: flex;
  align-items: center;
  gap: 6px;
}

.filas-resultado {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fila-resultado {
  display: flex;
  gap: 6px;
  align-items: center;
}

.fila-resultado .selector-con-bandera {
  min-width: 75px;
}

.valor {
  flex: 1;
  min-width: 0;
  background-color: #e8e6f5;
  border-radius: 6px;
  padding: 5px 8px;
  color: #2d2a5e;
  font-weight: bold;
  text-align: right;
  font-size: 0.85rem;
}

.tasas-info {
  font-size: 0.6rem;
  color: #6b6ba3;
  margin-top: 4px;
}
</style>