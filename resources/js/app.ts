import '../css/app.css';
import '../css/scrollbar.css';
import '../css/themes.css';

import { createInertiaApp, router } from '@inertiajs/vue3';
import { createApp, DefineComponent, h, ref } from 'vue';
import { ZiggyVue } from 'ziggy-js';
import { initializeTheme } from './composables/use-appearance';
import LoadingOverlay from './components/LoadingOverlay.vue';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => {
        const pages = import.meta.glob<DefineComponent>(['./pages/**/*.vue', '../../app-modules/*/resources/js/pages/**/*.vue']);
        const regex = /([^:]+)::(.+)/;
        const matches = regex.exec(name);

        if (matches && matches.length > 2) {
            // hyphenate the Pascal case name as is done
            // for directory names by the internachi/modular package
            const module = matches[1].replace(/[A-Z]/g, (m, offset) => (offset > 0 ? '-' : '') + m.toLowerCase());

            const pageName = matches[2];

            return pages[`../../app-modules/${module}/resources/js/pages/${pageName}.vue`]();
        } else {
            return pages[`./pages/${name}.vue`]();
        }
    },
    setup({ el, App, props, plugin }) {
        const isNavigating = ref(false);

        const stopLoading = () => {
            isNavigating.value = false;
        };

        router.on('start', () => {
            isNavigating.value = true;
        });
        router.on('finish', stopLoading);
        router.on('error', stopLoading);

        createApp({
            render: () =>
                h('div', [
                    h(App, props),
                    h(LoadingOverlay, { show: isNavigating.value }),
                ]),
        })
            .use(plugin)
            .use(ZiggyVue)
            .mount(el);
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on page load...
initializeTheme();
