<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { IApp } from '../type';

defineProps<{ app: IApp }>();
</script>

<template>
    <Card class="relative">
        <CardHeader>
            <div class="flex">
                <component :is="app.logo" />
                <div class="ml-2">
                    <CardTitle>
                        {{ app.name }}
                    </CardTitle>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            <CardDescription class="mt-2">
                {{ app.desc }}
            </CardDescription>
        </CardContent>
    </Card>
</template>

<style scoped></style>
