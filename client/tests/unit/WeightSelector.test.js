import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import WeightSelector from '../../src/components/molecules/WeightSelector.vue'

describe('WeightSelector', () => {
  it('should render preset weight buttons', () => {
    const wrapper = mount(WeightSelector)
    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBeGreaterThanOrEqual(7)
  })

  it('should emit select when preset is clicked', async () => {
    const wrapper = mount(WeightSelector)
    const buttons = wrapper.findAll('button')
    await buttons[0].trigger('click')
    expect(wrapper.emitted('select')).toBeTruthy()
    expect(wrapper.emitted('select')[0]).toEqual([0.5])
  })

  it('should emit select when custom weight is entered', async () => {
    const wrapper = mount(WeightSelector)
    const input = wrapper.find('input[type="number"]')
    await input.setValue(25)
    expect(wrapper.emitted('select')).toBeTruthy()
  })
})
