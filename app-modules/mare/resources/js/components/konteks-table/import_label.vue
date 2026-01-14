<script setup lang="ts">
import { media } from '@/lib/page';
</script>

<template>
    <div class="bg-primary/5 border p-1 shadow-sm">
        <span class="text-muted-foreground mb-4 text-sm"
            >Unduh
            <a :href="media + 'doc/konteks_template.xlsx'" class="font-medium text-blue-600 hover:underline">File Template</a>
            berikut untuk memastikan format data sesuai.</span
        >
    </div>
</template>
