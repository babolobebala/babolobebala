<?php

namespace Modules\Invs\Http\Controllers;

use App\Traits\CRUDValidTraits;
use App\Traits\FileUploadTrait;
use Illuminate\Http\Request;
use Modules\Invs\Models\app_invs_daftar;

class INVSCRUDController
{
    use CRUDValidTraits, FileUploadTrait;

    protected $rules = [
        'nama_inovasi' => 'required|string',
        'deskripsi_inovasi' => 'required|string',
        'nama_inovator' => 'required|string',
        'status_inovasi' => 'required|string',
        'tanggal_pengajuan' => 'required',
        'tanggal_estimasi_dimulai' => 'required',
        'tanggal_estimasi_selesai' => 'required',
        'file_form' => 'nullable|file|mimes:pdf|max:2048',
        'file_deskripsi' => 'nullable|file|mimes:pdf|max:2048',
        'status_pengajuan' => 'required|string',
        'status_tindaklanjut' => 'required|string'
    ];

    // POST METHOD
    public function INVSPost(Request $request)
    {
        $validated = $this->validate($this->rules, $request);
        app_invs_daftar::create($validated);
    }

    // POST FILE METHOD
    public function INVSFile(Request $request)
    {
        $validated = $this->validate($this->rules, $request);
        if ($path = $this->uploadFile($request, 'file_form', 'upload/inovasi', 'fileForm')) {
            $validated['file_form'] = $path;
        }
        if ($path = $this->uploadFile($request, 'file_deskripsi', 'upload/inovasi', 'fileDeskripsi')) {
            $validated['file_deskripsi'] = $path;
        }
        $toUpdated = app_invs_daftar::findOrFail($request->id);
        $toUpdated->update($validated);
    }

    // PUT METHOD
    public function INVSPut(Request $request)
    {
        $validated = $this->validate($this->rules, $request);
        $toUpdated = app_invs_daftar::findOrFail($request->id);
        $toUpdated->update($validated);
    }

    // DELETE METHOD
    public function INVSDelete($id)
    {
        $toDeleted = app_invs_daftar::findOrFail($id);
        $toDeleted->delete();
    }
}
