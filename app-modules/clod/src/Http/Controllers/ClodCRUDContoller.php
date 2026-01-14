<?php

namespace Modules\Clod\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Arr;
use Modules\Clod\Models\app_clod_onedrive;

class ClodCRUDContoller
{
    // PUT METHOD
    public function updateOnedriveEmail(Request $request)
    {
        try {
            $validated = $request->validate([
                'email_onedrive' => 'required|email'
            ]);

            $user = Auth::user();
            $user->email_onedrive = $validated['email_onedrive'];
            $user->save();

            return back()->with('bps', 'Email Onedrive berhasil diupdate');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return back()->withErrors($e->errors())->with('bps', 'Email gagal diupdate: format email tidak valid');
        } catch (\Exception $e) {
            return back()->with('bps', 'Email gagal diupdate: ' . $e->getMessage());
        }
    }

    // CLOUD
    // TODO POST METHOD
    public function CloudPost(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string',
            'link' => 'required|string',
            'jenis' => 'required|string',
            'id_jenis' => 'required|string',
            'akses' => 'required|string',
        ]);

        // 1. Create new entry
        app_clod_onedrive::create([
            'nama' =>  $validated['nama'],
            'link' =>  $validated['link'],
            'jenis' =>  $validated['jenis'],
            'id_jenis' =>  $validated['id_jenis'],
            'akses' =>  $validated['akses'],
        ]);
    }

    // TODO PUT METHOD
    public function CloudPut(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required',
            'nama' => 'required|string',
            'link' => 'required|string',
            'jenis' => 'required|string',
            'id_jenis' => 'required|string',
            'akses' => 'required|string',
        ]);

        // 1. Find and update KNMS
        $knms = app_clod_onedrive::findOrFail($validated['id']);

        // 2. Update fields if provided
        $updateData = Arr::only($validated, [
            'nama',
            'link',
            'jenis',
            'id_jenis',
            'akses',
        ]);

        if (!empty($updateData)) {
            $knms->update($updateData);
        }
    }

    // DELETE METHOD
    public function CloudDelete($data)
    {
        // 1. Find and update KNMS
        $knms = app_clod_onedrive::where('id', $data)->first();

        // 2. Jika role tidak ada
        if (!$knms) {
            abort(404, 'Cloud Tidak Ditemukan');
        }

        // 4. Hapus Role
        $knms->delete();
    }
}
