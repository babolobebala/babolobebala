 
import type { Style } from '@/lib/registry/styles';
import { styles } from '@/lib/registry/styles';
import type { Theme } from '@/lib/registry/themes';
import { useColorMode, useStorage } from '@vueuse/core';
import { computed } from 'vue';

interface Config {
    theme?: Theme['name'];
    radius: number;
    style: Style;
}

export const RADII = [0, 0.25, 0.5, 0.75, 1];

export function useConfigStore() {
    const mode = useColorMode({
        emitAuto: true,
        initialValue: 'light',
        modes: {
            light: 'light',
            dark: 'dark',
        },
        storageKey: 'vueuse-color-scheme',
    });

    const config = useStorage<Config>('config', {
        theme: 'BPSKSB',
        radius: 0.5,
        style: styles[0].name,
    });

    const themeClass = computed(() => `theme-${config.value.theme}`);

    const theme = computed(() => config.value.theme);
    const radius = computed(() => config.value.radius);
    const style = computed(() => config.value.style);

    function setTheme(themeName: Theme['name']) {
        config.value.theme = themeName;
    }

    function setRadius(newRadius: number) {
        config.value.radius = newRadius;
    }

    return {
        mode,
        config,
        theme,
        setTheme,
        radius,
        setRadius,
        themeClass,
        style,
    };
}
