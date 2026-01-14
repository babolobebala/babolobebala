<?php

namespace Modules\Invs\Services;

use Modules\Invs\Models\app_invs_daftar;

// id
// nama_inovasi
// deskripsi_inovasi
// nama_inovator
// status_inovasi
// tanggal_pengajuan
// tanggal_estimasi_dimulai
// tanggal_estimasi_selesai
// file_form
// file_deskripsi
// status_pengajuan
// created_by
// updated_by
// created_at
// updated_at
class app_invs_daftar_service
{
    public function getAllData()
    {
        return app_invs_daftar::with(['creator', 'updater'])
            ->orderBy('tanggal_pengajuan', 'desc')
            ->get()
            ->map(function ($data) {
                $array = $data->toArray();
                // Custom
                $array['tanggal_pengajuan'] = optional($data->tanggal_pengajuan)->format('Y-m-d');
                $array['tanggal_estimasi_dimulai'] = optional($data->tanggal_estimasi_dimulai)->format('Y-m-d');
                $array['tanggal_estimasi_selesai'] = optional($data->tanggal_estimasi_selesai)->format('Y-m-d');
                $array['created_by'] = $data->creator?->username ?? 'sistem';
                $array['updated_by'] = $data->updater?->username ?? '-';
                return $array;
            })
            ->values()
            ->toArray();
    }
}
