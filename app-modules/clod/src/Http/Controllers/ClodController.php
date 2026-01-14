<?php

namespace Modules\Clod\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Clod\Models\app_clod_onedrive;

class ClodController
{
    private function onedrive_retrieve(Request $request)
    {
        $roleNya = $request->user() ? $request->user()->getRoleNames() : [];
        $hasil = app_clod_onedrive::whereIn('id_jenis', $roleNya)
            ->select('id_jenis', 'link') // Pilih kedua kolom
            ->get();



        $roleNya = $request->user() ? $request->user()->getRoleNames() : [];
        $username = $request->user() ? $request->user()["username"] : '';

        $hasil = app_clod_onedrive::where(function ($query) use ($roleNya, $username) {
            $query
                ->whereIn('id_jenis', $roleNya)
                ->orWhere('id_jenis', $username);
        })
            ->select('id_jenis', 'link')
            ->get()
            ->map(function ($item) use ($username) {
                $item->label = ($item->id_jenis === $username) ? 'Personal' : $item->id_jenis;
                return $item;
            });
        return $hasil;
    }

    // TODO
    private function returnMainData()
    {

        return app_clod_onedrive::with(['creator', 'updater'])
            ->select('id',  'nama', 'link',  'jenis', 'id_jenis',    'akses',  'created_by',     'updated_by')
            ->orderBy('jenis', 'asc')
            ->orderBy('id_jenis', 'asc')
            ->get()
            ->map(function ($data) {
                return [
                    'id' => $data->id,
                    'nama' => $data->nama,
                    'link' => $data->link,
                    'jenis' => $data->jenis,
                    'id_jenis' => $data->id_jenis,
                    'akses' => $data->akses,
                    'created_by' => $data->creator?->username ?? 'sistem',
                    'updated_by' => $data->updater?->username ?? '-',
                ];
            })
            ->values()
            ->toArray();
    }

    // GET METHOD
    public function OneDrivePage(Request $request)
    {
        return Inertia::render(
            'Clod::OneDrivePage',
            [
                'oneDriveData' => $this->onedrive_retrieve($request)
            ]
        );
    }

    public function EditProfilePage(Request $request)
    {
        return Inertia::render('Clod::EditProfilePage', [
            'oneDriveData' => $this->onedrive_retrieve($request)
        ]);
    }


    // TODO
    public function OneDriveManagePage()
    {
        return Inertia::render(
            'Clod::OneDriveManagePage',
            [
                'allData' => $this->returnMainData(),
            ]
        );
    }
}
