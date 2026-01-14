import { onMounted, onUnmounted, ref, watchEffect } from 'vue';

export function useColumnVisibility() {
    const isMobile = ref(false);
    const columnVisibility = ref<Record<string, boolean>>({});

    const checkBreakpoint = () => {
        isMobile.value = window.innerWidth < 768; // md breakpoint
    };

    onMounted(() => {
        checkBreakpoint();
        window.addEventListener('resize', checkBreakpoint);
    });

    onUnmounted(() => {
        window.removeEventListener('resize', checkBreakpoint);
    });

    // Function untuk menginisialisasi visibility
    const initVisibility = (columns: any[]) => {
        watchEffect(() => {
            const newVisibility: Record<string, boolean> = {};

            columns.forEach((column) => {
                const key = column.accessorKey || column.id;
                if (key === 'role' || key === 'actions') {
                    newVisibility[key] = true; // Selalu tampilkan kolom role dan actions
                } else {
                    newVisibility[key] = !isMobile.value; // Sembunyikan di mobile
                }
            });

            columnVisibility.value = newVisibility;
        });
    };

    return { columnVisibility, initVisibility };
}
