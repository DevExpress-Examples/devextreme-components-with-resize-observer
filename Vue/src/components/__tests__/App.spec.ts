import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import App from '../../App.vue';
import router from '../../router';

vi.hoisted(() => {
  vi.stubGlobal('ResizeObserver', class {
    observe = vi.fn();

    unobserve = vi.fn();

    disconnect = vi.fn();
  });
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
});

describe('App', () => {
  it('renders the DevExtreme widget', async () => {
    router.push('/');
    await router.isReady();
    const wrapper = mount(App, { global: { plugins: [router] }, attachTo: document.body });
    await flushPromises();

    expect(wrapper.find('.dx-widget').exists()).toBe(true);
    wrapper.unmount();
  });
});
