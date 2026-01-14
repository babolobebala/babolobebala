<?php

namespace Modules\Mare\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Traits\CRUDValidTraits;
use App\Traits\FileUploadTrait;
use Illuminate\Support\Arr;
use Modules\Mare\Models\app_mare_konteks;
use Modules\Mare\Models\app_mare_mako;
use Maatwebsite\Excel\Facades\Excel;
use Modules\Mare\Imports\app_mare_konteks_import;
use Modules\Mare\Imports\app_mare_mako_import;

class MARECRUDController extends Controller
{
    use CRUDValidTraits, FileUploadTrait;

    protected $rules = [
        'konteks_id' => 'required|integer',

        'identifikasi_no' =>  'required|integer',
        'identifikasi_tahapan' => 'required|string',
        'identifikasi_uraian' => 'required|string',
        'identifikasi_pic' => 'required|array',
        'status_pengajuan' => 'required|string',
        'status_tindaklanjut' => 'required|string',

        'risiko_pernyataan' => 'required|string',
        'risiko_penyebab' => 'required|string',
        'risiko_dampak' => 'required|string',
        'risiko_levelkemungkinan' => 'required|integer|between:1,5',
        'risiko_leveldampak' => 'required|integer|between:1,5',

        'rtp_uraian' => 'required|string',
        'rtp_output' => 'required|string',
        'rtp_waktu_mulai' => 'required|date',
        'rtp_waktu_selesai' => 'required|date',
        'rtp_file_path' => 'required|string',
        'rtp_levelkemungkinan' => 'required|integer|between:1,5',
        'rtp_leveldampak' => 'required|integer|between:1,5',
        'status_tindaklanjut' => 'required|string',

        'import' => 'required|file|mimes:xls,xlsx'
    ];

    protected $rules2 = [
        'ikss' => 'required|string',
        'sasaran_strategis' => 'required|string',
        'indikator_kinerja' => 'required|string',
        'import' => 'required|file|mimes:xls,xlsx'
    ];

    protected $matrix = [
        5 => [1 => 9,  2 => 15, 3 => 18, 4 => 23, 5 => 25], // Hampir Pasti
        4 => [1 => 6,  2 => 12, 3 => 16, 4 => 19, 5 => 24], // Sering
        3 => [1 => 4,  2 => 10, 3 => 14, 4 => 17, 5 => 22], // Kadang
        2 => [1 => 2,  2 => 7,  3 => 11, 4 => 13, 5 => 21], // Jarang
        1 => [1 => 1,  2 => 3,  3 => 5,  4 => 8,  5 => 20], // Hampir Tidak
    ];

    // MARE
    // POST METHOD
    public function MAREPost(Request $request)
    {
        // dd($request->all());
        $validated = $this->validate($this->rules, $request);
        // dd($validated);
        if (isset($validated['risiko_leveldampak'], $validated['risiko_levelkemungkinan'])) {
            $levelDampak = $validated['risiko_leveldampak'];
            $levelKemungkinan = $validated['risiko_levelkemungkinan'];
            $risikoLevelKategori = $this->matrix[$levelKemungkinan][$levelDampak] ?? null;
            if ($risikoLevelKategori !== null) {
                $validated['risiko_levelkategori'] = $risikoLevelKategori;
            }
        }
        if (isset($validated['rtp_leveldampak'], $validated['rtp_levelkemungkinan'])) {
            $levelDampak = $validated['rtp_leveldampak'];
            $levelKemungkinan = $validated['rtp_levelkemungkinan'];
            $risikoLevelKategori = $this->matrix[$levelKemungkinan][$levelDampak] ?? null;
            if ($risikoLevelKategori !== null) {
                $validated['rtp_levelkategori'] = $risikoLevelKategori;
            }
        }
        app_mare_mako::create($validated);
    }
    // PUT METHOD
    public function MAREPut(Request $request)
    {
        $validated = $this->validate($this->rules, $request);
        if (isset($validated['risiko_leveldampak'], $validated['risiko_levelkemungkinan'])) {
            $levelDampak = $validated['risiko_leveldampak'];
            $levelKemungkinan = $validated['risiko_levelkemungkinan'];
            $risikoLevelKategori = $this->matrix[$levelKemungkinan][$levelDampak] ?? null;
            if ($risikoLevelKategori !== null) {
                $validated['risiko_levelkategori'] = $risikoLevelKategori;
            }
        }
        if (isset($validated['rtp_leveldampak'], $validated['rtp_levelkemungkinan'])) {
            $levelDampak = $validated['rtp_leveldampak'];
            $levelKemungkinan = $validated['rtp_levelkemungkinan'];
            $risikoLevelKategori = $this->matrix[$levelKemungkinan][$levelDampak] ?? null;
            if ($risikoLevelKategori !== null) {
                $validated['rtp_levelkategori'] = $risikoLevelKategori;
            }
        }
        $toUpdated = app_mare_mako::findOrFail($request->id);
        $toUpdated->update($validated);
    }
    // DELETE METHOD
    public function MAREDelete($id)
    {
        $toDeleted = app_mare_mako::findOrFail($id);
        $toDeleted->delete();
    }
    // IMPORT METHOD
    public function MareImport(Request $request)
    {
        $validated = $this->validate($this->rules2, $request);
        // Todo
        $import = new app_mare_mako_import();
        Excel::import($import, $validated['import']);
        $failures = $import->getRowFailures();
        if (!empty($failures)) {
            return back()->with('importFailures', $failures);
        }
    }

    // KONTEKS
    // CREATE
    public function MAREKonteksPost(Request $request)
    {
        $validated = $this->validate($this->rules2, $request);
        app_mare_konteks::create($validated);
    }
    // PUT METHOD
    public function MAREKonteksPut(Request $request)
    {
        $validated = $this->validate($this->rules2, $request);
        $toUpdated = app_mare_konteks::findOrFail($request->id);
        $toUpdated->update($validated);
    }
    // DELETE METHOD
    public function MAREKonteksDelete($id)
    {
        $toDeleted = app_mare_konteks::findOrFail($id);
        $toDeleted->delete();
    }
    // IMPORT METHOD
    public function MareKonteksImport(Request $request)
    {
        $validated = $this->validate($this->rules2, $request);
        $import = new app_mare_konteks_import();
        Excel::import($import, $validated['import']);
        $failures = $import->getRowFailures();
        if (!empty($failures)) {
            return back()->with('importFailures', $failures);
        }
    }
}
