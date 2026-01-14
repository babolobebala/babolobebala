<?php

namespace Modules\Knms\Http\Controllers;

use App\Traits\CRUDValidTraits;
use App\Traits\FileUploadTrait;
use Illuminate\Http\Request;
use Modules\Knms\Models\app_knms_daftar;

class KNMSCRUDController
{
    use CRUDValidTraits, FileUploadTrait;

    protected $rules = [
        'nama' => 'required|string',
        'deskripsi' => 'required|string',
        'link' => 'sometimes|array',
        'link.*.nama' => 'sometimes|string',
        'link.*.link' => 'sometimes',
        'pic' => 'required|string',
        'tanggal_pelaksanaan' => 'required|date',
        'kategori' => 'sometimes|array',
    ];

    // POST METHOD
    public function KNMSPost(Request $request)
    {
        $validated = $this->validate($this->rules, $request);
        app_knms_daftar::create($validated);
    }

    // PUT METHOD
    public function KNMSPut(Request $request)
    {
        $validated = $this->validate($this->rules, $request);
        $toUpdated = app_knms_daftar::findOrFail($request->id);
        $toUpdated->update($validated);
    }

    // DELETE METHOD
    public function KNMSDelete($id)
    {
        $toDeleted = app_knms_daftar::findOrFail($id);
        $toDeleted->delete();
    }
}
