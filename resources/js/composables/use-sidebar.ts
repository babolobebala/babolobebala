import type { NavGroup } from '@/components/app-sidebar/types';
import { usePage } from '@inertiajs/vue3';
import { CreditCard } from 'lucide-vue-next';
import { ref } from 'vue';

// ambil semua menu.ts
const allModules = import.meta.glob('../../../app-modules/*/resources/js/menu.ts', { eager: true });

export function useSidebar(AuthRole: any = []) {
    const navData = ref<NavGroup[]>();

    // ambil daftar modul terinstall dari inertia (backend share)
    const page = usePage<any>();
    const installedModules: string[] = page.props.installedModules ?? [];

    let allItemsUtama: any = [];
    let allItemsTambahan: any = [];
    let allItemsAdmin: any = [];

    // filter hanya module yang terinstall
    for (const path in allModules) {
        const match = path.match(/app-modules\/([^/]+)\/resources\/js\/menu\.ts$/);
        if (!match) continue;

        // Ini Intinya Untuk Generate Columns
        const moduleName = match[1];
        if (!installedModules.includes(moduleName)) continue;

        const mod = allModules[path] as any;

        if (mod?.utama && Object.keys(mod?.utama).length > 0) {
            allItemsUtama.push(mod.utama);
        }

        if (mod?.tambahan && Object.keys(mod?.tambahan).length > 0) {
            allItemsTambahan.push(mod.tambahan);
        }

        if (mod?.admin && Object.keys(mod?.admin).length > 0) {
            allItemsAdmin.push(mod.admin);
        }
    }

    // urut & flatten
    allItemsUtama = allItemsUtama
        .sort((a: { urutan: number }, b: { urutan: number }) => a.urutan - b.urutan)
        .flatMap((item: { items: any }) => item.items);
    allItemsTambahan = allItemsTambahan
        .sort((a: { urutan: number }, b: { urutan: number }) => a.urutan - b.urutan)
        .flatMap((item: { items: any }) => item.items);
    allItemsAdmin = allItemsAdmin
        .sort((a: { urutan: number }, b: { urutan: number }) => a.urutan - b.urutan)
        .flatMap((item: { items: any }) => item.items);

    const isiSidebar: NavGroup[] = [
        { title: 'Fitur Utama', items: allItemsUtama },
        { title: 'Essensial', items: allItemsTambahan },
        { title: 'Administrator', items: allItemsAdmin },
    ].filter((group) => group.items.length > 0);

    // filter role
    const filteredData = isiSidebar.filter((group) => {
        if (!group.items.some((item: any) => item.role) || group.items.every((item: any) => item.role === 0)) return true;
        return group.items.some((item: any) => item.role && item.role.some((requiredRole: any) => AuthRole.includes(requiredRole)));
    });

    navData.value = filteredData;

    const otherPages = ref<NavGroup[]>([
        {
            title: 'Other',
            items: [
                {
                    title: 'About Us',
                    icon: CreditCard,
                    url: '/tentang-kami',
                },
            ],
        },
    ]);

    return {
        navData,
        otherPages,
    };
}
