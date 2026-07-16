import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import axios from 'axios'
import ConversorDivisas from '../components/ConversorDivisas.vue'

vi.mock('axios')

describe('ConversorDivisas', () => {
  beforeEach(() => {
  axios.get.mockResolvedValue({
    data: {
      rates: {
        EUR: '0.8',
        USD: '1',
        JPY: '150'
      }
    }
  })
})

 it('muestra el resultado convertido tras cargar las tasas', async () => {
  const wrapper = mount(ConversorDivisas)
  await flushPromises()

  const valores = wrapper.findAll('.valor')
  expect(valores[0].text()).toBe('125.00') // 100 EUR a USD
})

it('actualiza el resultado al cambiar la cantidad', async () => {
  const wrapper = mount(ConversorDivisas)
  await flushPromises()

  const input = wrapper.find('input[type="number"]')
  await input.setValue(50)

  const valores = wrapper.findAll('.valor')
  expect(valores[0].text()).toBe('62.50') // 50 EUR a USD
})
  it('muestra un mensaje de error si la API falla', async () => {
    axios.get.mockRejectedValue(new Error('Error de red'))
    const wrapper = mount(ConversorDivisas)
    await flushPromises()

    expect(wrapper.text()).toContain('No se pudieron cargar los tipos de cambio')
  })
})