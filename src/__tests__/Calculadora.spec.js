import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import Calculadora from '../components/Calculadora.vue'

describe('Calculadora', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('muestra 0 al montar el componente', () => {
    const wrapper = mount(Calculadora)
    expect(wrapper.find('.pantalla').text()).toBe('0')
  })

  it('escribe un número al pulsarlo', async () => {
    const wrapper = mount(Calculadora)
    const boton5 = wrapper.findAll('button').find(b => b.text() === '5')
    await boton5.trigger('click')
    expect(wrapper.find('.pantalla').text()).toBe('5')
  })

  it('suma dos números correctamente', async () => {
    const wrapper = mount(Calculadora)
    const botones = wrapper.findAll('button')

    await botones.find(b => b.text() === '5').trigger('click')
    await botones.find(b => b.text() === '+').trigger('click')
    await botones.find(b => b.text() === '3').trigger('click')
    await botones.find(b => b.text() === '=').trigger('click')

    expect(wrapper.find('.pantalla').text()).toBe('8')
  })

  it('muestra Error al dividir entre 0', async () => {
    const wrapper = mount(Calculadora)
    const botones = wrapper.findAll('button')

    await botones.find(b => b.text() === '5').trigger('click')
    await botones.find(b => b.text() === '÷').trigger('click')
    await botones.find(b => b.text() === '0').trigger('click')
    await botones.find(b => b.text() === '=').trigger('click')

    expect(wrapper.find('.pantalla').text()).toBe('Error')
  })
})