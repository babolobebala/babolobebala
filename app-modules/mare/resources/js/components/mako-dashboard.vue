<script setup lang="ts">
import { ArcElement, Chart as ChartJS, Legend, Title, Tooltip } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { computed } from 'vue';
import { Pie } from 'vue-chartjs';
ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

ChartJS.register(Title, Tooltip, Legend, ArcElement);

const props = defineProps<{
    allData: any[];
}>();

// JUMLAH SEMUA MAKO
const totalMako = computed(() => props.allData.length);

const levelRisikoCounts = computed(() => {
    const ranges = {
        'Sangat Rendah': 0,
        Rendah: 0,
        Sedang: 0,
        Tinggi: 0,
        'Sangat Tinggi': 0,
    };
    props.allData.forEach((d: any) => {
        const level = d.risiko_levelkategori;
        if (level >= 1 && level <= 5) ranges['Sangat Rendah']++;
        else if (level >= 6 && level <= 10) ranges['Rendah']++;
        else if (level >= 11 && level <= 14) ranges['Sedang']++;
        else if (level >= 15 && level <= 19) ranges['Tinggi']++;
        else if (level >= 20) ranges['Sangat Tinggi']++;
    });
    return ranges;
});

const levelRisikoData = computed(() => ({
    labels: ['Sangat Rendah', 'Rendah', 'Sedang', 'Tinggi', 'Sangat Tinggi'],
    datasets: [
        {
            label: 'Persentase Level Risiko',
            data: Object.values(levelRisikoCounts.value),
            backgroundColor: [
                '#003a66', // primary,
                '#009764', // success
                '#efb100', // yellow
                '#dd7025', // secondary
                '#e9003e', // destructive
            ],
        },
    ],
}));

// LEVEL RISIKO RESIDUAL
const levelResidualCounts = computed(() => {
    const ranges = {
        'Sangat Rendah': 0,
        Rendah: 0,
        Sedang: 0,
        Tinggi: 0,
        'Sangat Tinggi': 0,
    };
    props.allData.forEach((d: any) => {
        const level = d.rtp_levelkategori;
        if (level >= 1 && level <= 5) ranges['Sangat Rendah']++;
        else if (level >= 6 && level <= 10) ranges['Rendah']++;
        else if (level >= 11 && level <= 14) ranges['Sedang']++;
        else if (level >= 15 && level <= 19) ranges['Tinggi']++;
        else if (level >= 20) ranges['Sangat Tinggi']++;
    });
    return ranges;
});

const levelResidualData = computed(() => ({
    labels: ['Sangat Rendah', 'Rendah', 'Sedang', 'Tinggi', 'Sangat Tinggi'],
    datasets: [
        {
            label: 'Persentase Level Risiko',
            data: Object.values(levelResidualCounts.value),
            backgroundColor: [
                '#003a66', // primary,
                '#009764', // success
                '#efb100', // yellow
                '#dd7025', // secondary
                '#e9003e', // destructive
            ],
        },
    ],
}));
</script>

<template>
    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <!-- JUMLAH SEMUA MAKO -->
        <div class="flex flex-col gap-4">
            <div class="flex flex-1 flex-col items-center justify-center rounded bg-white p-4 shadow">
                <div class="text-lg font-semibold">Jumlah Risiko</div>
                <p class="text-primary text-3xl font-bold">{{ totalMako }}</p>
            </div>
        </div>

        <!-- CHART LEVEL RISIKO -->
        <div class="flex flex-1 flex-col rounded bg-white p-2 shadow">
            <div class="text-md mb-2 font-semibold">Persentase Level Risiko</div>
            <div class="flex-1">
                <Pie
                    :data="levelRisikoData"
                    :options="{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: true, position: 'right', labels: { font: { size: 10 }, boxWidth: 10 } },
                            datalabels: {
                                color: 'rgba(0,0,0,1)',
                                font: { weight: 'bold', size: 8 },
                                align: 'start',
                                anchor: 'end',
                                backgroundColor: 'rgba(255,255,255,0.6)',
                                borderRadius: 4,
                                padding: 2,
                                formatter: (value) => {
                                    return ` ${value}`;
                                },
                            },
                        },
                    }"
                    class="h-32"
                />
            </div>
        </div>

        <!-- CHART LEVEL RISIKO RESIDUAL -->
        <div class="flex flex-1 flex-col rounded bg-white p-2 shadow">
            <div class="text-md mb-2 font-semibold">Persentase Level Risiko (Residual Harapan)</div>
            <div class="flex-1">
                <Pie
                    :data="levelResidualData"
                    :options="{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: true, position: 'right', labels: { font: { size: 10 }, boxWidth: 10 } },
                            datalabels: {
                                color: 'rgba(0,0,0,1)',
                                font: { weight: 'bold', size: 8 },
                                align: 'start',
                                anchor: 'end',
                                backgroundColor: 'rgba(255,255,255,0.6)',
                                borderRadius: 4,
                                padding: 2,
                                formatter: (value) => {
                                    return ` ${value}`;
                                },
                            },
                        },
                    }"
                    class="h-32"
                />
            </div>
        </div>
    </div>
</template>
