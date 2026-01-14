<?php

namespace Modules\Knms\Services;

use Modules\Knms\Models\app_knms_daftar;

// id
// nama
// deskripsi
// link
// pic
// tanggal_pelaksanaan
// kategori
// created_by
// updated_by
// created_at
// updated_at


class app_knms_daftar_service
{
    public function getAllData()
    {
        return app_knms_daftar::with(['creator', 'updater'])
            ->orderBy('tanggal_pelaksanaan', 'desc')
            ->get()
            ->map(function ($data) {
                $array = $data->toArray();
                // Custom
                $array['tanggal_pelaksanaan'] = optional($data->tanggal_pelaksanaan)->format('Y-m-d');
                $array['kategori'] = $data->kategori ?? [];
                $array['created_by'] = $data->creator?->username ?? 'sistem';
                $array['updated_by'] = $data->updater?->username ?? '-';
                return $array;
            })
            ->values()
            ->toArray();
    }

    public function getKNMSKategori()
    {
        $uniqueCategories = app_knms_daftar::all()
            ->pluck('kategori')
            ->flatten()
            ->unique()
            ->values()
            ->toArray();

        return $uniqueCategories;
    }
}
