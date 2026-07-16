<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'

const ambito = ref('asturias') // 'nacional' o 'asturias'
const datos = ref(null)
const cargando = ref(true)
const error = ref(null)
const ciudadSeleccionada = ref(null)

// --- Mapeo: convierte cada ciudad cruda de la API en un objeto simple, con nombres en español ---
function mapearCiudad(ciudadApi) {
  return {
    nombre: ciudadApi.name,
    provincia: ciudadApi.nameProvince,
    temperaturaMax: ciudadApi.temperatures.max,
    temperaturaMin: ciudadApi.temperatures.min,
    descripcionCielo: ciudadApi.stateSky.description,
    idCielo: ciudadApi.stateSky.id
  }
}

function mapearCiudades(ciudadesApi) {
  return ciudadesApi.map(mapearCiudad)
}

async function cargarTiempo() {
  cargando.value = true
  error.value = null
  try {
    const url = ambito.value === 'nacional'
      ? 'https://api.el-tiempo.net/json/v3/general'
      : 'https://api.el-tiempo.net/json/v3/provincias/33'
    const respuesta = await axios.get(url)
    datos.value = mapearCiudades(respuesta.data.ciudades)
  } catch (e) {
    error.value = 'No se pudo cargar la información del tiempo.'
    console.error(e)
  } finally {
    cargando.value = false
  }
}

onMounted(cargarTiempo)

function cambiarAmbito(nuevoAmbito) {
  if (ambito.value === nuevoAmbito) return
  ambito.value = nuevoAmbito
  ciudadSeleccionada.value = null
  cargarTiempo()
}

function iconoPorId(id) {
  const numero = parseInt(id)
  if (numero === 11) return '☀️'
  if (numero === 12) return '🌤️'
  if ([13, 17].includes(numero)) return '⛅'
  if (numero === 14) return '☁️'
  if (numero === 15) return '🌥️'
  if (numero === 16) return '☁️'
  if ([23, 24, 25, 26, 43, 44].includes(numero)) return '🌧️'
  if ([33, 34, 35, 36].includes(numero)) return '❄️'
  return '🌡️'
}

const ciudadMostrada = computed(() => {
  if (!datos.value) return null

  if (ciudadSeleccionada.value) {
    return datos.value.find(c => c.nombre === ciudadSeleccionada.value) || datos.value[0]
  }

  if (ambito.value === 'asturias') {
    return datos.value.find(c => c.nombre.trim().toLowerCase() === 'oviedo') || datos.value[0]
  }

  return datos.value.find(c => c.nombre === 'Madrid') || datos.value[0]
})
</script>

<template>
  <section class="el-tiempo">
    <nav class="botones-ambito">
      <button
        :class="{ activo: ambito === 'nacional' }"
        @click="cambiarAmbito('nacional')"
      >
        Nacional
      </button>
      <button
        :class="{ activo: ambito === 'asturias' }"
        @click="cambiarAmbito('asturias')"
      >
        Asturias
      </button>
    </nav>

    <p v-if="cargando">Cargando el tiempo...</p>
    <p v-else-if="error">{{ error }}</p>

    <template v-else-if="ciudadMostrada">
      <select v-if="datos" v-model="ciudadSeleccionada" class="selector-ciudad">
        <option :value="null">{{ ambito === 'asturias' ? 'Oviedo (por defecto)' : 'Madrid (por defecto)' }}</option>
        <option v-for="c in datos" :key="c.nombre" :value="c.nombre">{{ c.nombre }}</option>
      </select>

      <article class="tarjeta-ciudad-unica">
        <header class="cabecera-ciudad">
          <span class="nombre-ciudad">{{ ciudadMostrada.nombre }}</span>
          <span class="ubicacion">📍 {{ ciudadMostrada.provincia }}</span>
        </header>
        <div class="cuerpo-tiempo">
          <span class="icono-tiempo-grande">{{ iconoPorId(ciudadMostrada.idCielo) }}</span>
          <span class="temperatura-actual">{{ ciudadMostrada.temperaturaMax }}°</span>
        </div>
        <p class="descripcion-cielo">{{ ciudadMostrada.descripcionCielo }}</p>
        <footer class="min-max">
          <span>Mín: {{ ciudadMostrada.temperaturaMin }}°</span>
          <span>Máx: {{ ciudadMostrada.temperaturaMax }}°</span>
        </footer>
      </article>
    </template>
  </section>
</template>

<style scoped>
.el-tiempo {
  background-color: #2d2a5e;
  border-radius: 16px;
  padding: 10px 12px;
  color: white;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.botones-ambito {
  display: flex;
  gap: 6px;
  margin-bottom: 6px;
}

.botones-ambito button {
  flex: 1;
  padding: 5px;
  border: none;
  border-radius: 6px;
  background-color: rgba(255, 255, 255, 0.15);
  color: white;
  cursor: pointer;
  font-size: 0.8rem;
}

.botones-ambito button.activo {
  background-color: white;
  color: #2d2a5e;
  font-weight: bold;
}

.selector-ciudad {
  width: 100%;
  padding: 4px 6px;
  border-radius: 6px;
  border: none;
  margin-bottom: 6px;
  font-size: 0.75rem;
  background-color: white;
  color: #2d2a5e;
}

.tarjeta-ciudad-unica {
  text-align: left;
}

.cabecera-ciudad {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
  font-size: 0.75rem;
}

.nombre-ciudad {
  font-weight: bold;
  font-size: 0.85rem;
}

.ubicacion {
  color: #b8b6d9;
}

.cuerpo-tiempo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.icono-tiempo-grande {
  font-size: 1.6rem;
}

.temperatura-actual {
  font-size: 1.3rem;
  font-weight: bold;
}

.descripcion-cielo {
  margin: 0 0 4px 0;
  font-size: 0.75rem;
  color: #b8b6d9;
}

.min-max {
  display: flex;
  gap: 12px;
  font-size: 0.75rem;
}
</style>