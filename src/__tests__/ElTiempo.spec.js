import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import axios from 'axios'
import ElTiempo from '../components/ElTiempo.vue'

vi.mock('axios')

const ciudadesFalsas = [
  {
    name: 'Oviedo',
    nameProvince: 'Asturias',
    stateSky: { description: 'Cubierto con lluvia', id: '26' },
    temperatures: { max: '25', min: '19' }
  },
  {
    name: 'Gijón',
    nameProvince: 'Asturias',
    stateSky: { description: 'Despejado', id: '11' },
    temperatures: { max: '27', min: '20' }
  }
]

describe('ElTiempo', () => {
  beforeEach(() => {
    axios.get.mockResolvedValue({
      data: { ciudades: ciudadesFalsas }
    })
  })

  it('muestra Oviedo por defecto en el ámbito Asturias', async () => {
    const wrapper = mount(ElTiempo)
    await flushPromises()

    expect(wrapper.find('.nombre-ciudad').text()).toBe('Oviedo')
    expect(wrapper.find('.descripcion-cielo').text()).toBe('Cubierto con lluvia')
  })

  it('cambia de ciudad al usar el selector', async () => {
    const wrapper = mount(ElTiempo)
    await flushPromises()

    await wrapper.find('.selector-ciudad').setValue('Gijón')

    expect(wrapper.find('.nombre-ciudad').text()).toBe('Gijón')
    expect(wrapper.find('.descripcion-cielo').text()).toBe('Despejado')
  })

  it('muestra un mensaje de error si la API falla', async () => {
    axios.get.mockRejectedValue(new Error('Error de red'))
    const wrapper = mount(ElTiempo)
    await flushPromises()

    expect(wrapper.text()).toContain('No se pudo cargar la información del tiempo')
  })
})