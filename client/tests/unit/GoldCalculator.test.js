import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import GoldCalculator from '../../src/components/organisms/GoldCalculator.vue'

vi.mock('axios')

describe('GoldCalculator', () => {
  it('should render the weight selector', () => {
    const wrapper = mount(GoldCalculator)
    expect(wrapper.find('.gold-calculator__selector').exists()).toBe(true)
  })

  it('should render without errors', () => {
    const wrapper = mount(GoldCalculator)
    expect(wrapper.exists()).toBe(true)
  })
})
