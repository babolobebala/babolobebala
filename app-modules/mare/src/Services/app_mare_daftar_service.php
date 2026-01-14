<?php

namespace Modules\Mare\Services;

use Modules\Mare\Models\app_mare_konteks;
use Modules\Mare\Models\app_mare_mako;

class app_mare_daftar_service
{
    public function getAllDataKonteks()
    {
        return app_mare_konteks::with(['creator', 'updater'])
            ->orderBy('ikss', 'asc')
            ->get()
            ->map(function ($data) {
                $array = $data->toArray();
                // Custom
                $array['created_by'] = $data->creator?->username ?? 'sistem';
                $array['updated_by'] = $data->updater?->username ?? '-';
                return $array;
            })
            ->values()
            ->toArray();
    }

    public function getAllDataMako()
    {
        return app_mare_mako::with(['creator', 'updater'])
            ->orderBy('konteks_id', 'asc')
            ->get()
            ->map(function ($data) {
                $array = $data->toArray();
                // Custom
                $array['rtp_waktu_mulai'] = optional($data->rtp_waktu_mulai)->format('Y-m-d');
                $array['rtp_waktu_selesai'] = optional($data->rtp_waktu_selesai)->format('Y-m-d');

                $array['created_by'] = $data->creator?->username ?? 'sistem';
                $array['updated_by'] = $data->updater?->username ?? '-';


                $array['konteks_ikss'] = $data->konteks?->ikss ?? null;
                $array['konteks_sasaran_strategis'] = $data->konteks?->sasaran_strategis ?? null;
                $array['konteks_indikator_kinerja'] = $data->konteks?->indikator_kinerja ?? null;
                return $array;
            })
            ->values()
            ->toArray();
    }

    public function getMAKOPic()
    {
        $uniqueCategories = app_mare_mako::all()
            ->pluck('identifikasi_pic')
            ->flatten()
            ->unique()
            ->values()
            ->toArray();
        return $uniqueCategories;
    }
}
