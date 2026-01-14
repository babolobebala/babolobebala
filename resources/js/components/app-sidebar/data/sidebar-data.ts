import type { SidebarData } from '../types';

import { useSidebar } from '@/composables/use-sidebar';

const { navData } = useSidebar();

export const sidebarData: SidebarData = {
    navMain: navData.value!,
};
