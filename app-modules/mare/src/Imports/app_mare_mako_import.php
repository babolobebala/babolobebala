<?php

namespace Modules\Mare\Imports;

use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Validators\Failure;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Modules\Mare\Models\app_mare_mako;
use PhpOffice\PhpSpreadsheet\Shared\Date;

class app_mare_mako_import implements ToModel, WithHeadingRow, WithValidation, SkipsOnFailure
{
    use SkipsFailures;
    private $rowFailures = [];
    private $matrix = [
        5 => [1 => 9,  2 => 15, 3 => 18, 4 => 23, 5 => 25], // Hampir Pasti
        4 => [1 => 6,  2 => 12, 3 => 16, 4 => 19, 5 => 24], // Sering
        3 => [1 => 4,  2 => 10, 3 => 14, 4 => 17, 5 => 22], // Kadang
        2 => [1 => 2,  2 => 7,  3 => 11, 4 => 13, 5 => 21], // Jarang
        1 => [1 => 1,  2 => 3,  3 => 5,  4 => 8,  5 => 20], // Hampir Tidak
    ];

    public function model(array $row)
    {
        $risikoLevelKategori = null;
        if (!empty($row['risiko_levelkemungkinan']) && !empty($row['risiko_leveldampak'])) {
            $kemungkinan = $row['risiko_levelkemungkinan'];
            $dampak = $row['risiko_leveldampak'];
            $risikoLevelKategori = $this->matrix[$kemungkinan][$dampak] ?? null;
        }

        $rtpLevelKategori = null;
        if (!empty($row['rtp_levelkemungkinan']) && !empty($row['rtp_leveldampak'])) {
            $kemungkinan = $row['rtp_levelkemungkinan'];
            $dampak = $row['rtp_leveldampak'];
            $rtpLevelKategori = $this->matrix[$kemungkinan][$dampak] ?? null;
        }

        return new app_mare_mako([
            'konteks_id' => $row['konteks_id'],

            'identifikasi_no' => $row['identifikasi_no'],
            'identifikasi_tahapan' => $row['identifikasi_tahapan'],
            'identifikasi_uraian' => $row['identifikasi_uraian'],
            'identifikasi_pic' => json_decode($row['identifikasi_pic'], true),
            'status_pengajuan' => $row['status_pengajuan'],
            'status_tindaklanjut' => $row['status_tindaklanjut'],

            'risiko_pernyataan' => $row['risiko_pernyataan'],
            'risiko_penyebab' => $row['risiko_penyebab'],
            'risiko_dampak' => $row['risiko_dampak'],
            'risiko_levelkemungkinan' => $row['risiko_levelkemungkinan'],
            'risiko_leveldampak' => $row['risiko_leveldampak'],
            'risiko_levelkategori'   => $risikoLevelKategori,

            'rtp_uraian' => $row['rtp_uraian'],
            'rtp_output' => $row['rtp_output'],
            'rtp_waktu_mulai' => Date::excelToDateTimeObject($row['rtp_waktu_mulai']),
            'rtp_waktu_selesai' => Date::excelToDateTimeObject($row['rtp_waktu_selesai']),
            'rtp_levelkemungkinan' => $row['rtp_levelkemungkinan'],
            'rtp_leveldampak' => $row['rtp_leveldampak'],
            'rtp_levelkategori'      => $rtpLevelKategori,
        ]);
    }

    public function rules(): array
    {
        return [
            '*.konteks_id' => 'required|numeric',

            '*.identifikasi_no' => 'required|numeric',
            '*.identifikasi_tahapan' => 'required|string',
            '*.identifikasi_uraian' => 'required|string',
            '*.identifikasi_pic' => 'required|string',
            '*.status_pengajuan' => 'required|string',
            '*.status_tindaklanjut' => 'required|string',

            '*.risiko_pernyataan' => 'required|string',
            '*.risiko_penyebab' => 'required|string',
            '*.risiko_dampak' => 'required|string',
            '*.risiko_levelkemungkinan' => 'required|integer|between:1,5',
            '*.risiko_leveldampak' => 'required|integer|between:1,5',

            '*.rtp_uraian' => 'required|string',
            '*.rtp_output' => 'required|string',
            '*.rtp_waktu_mulai' => 'required|numeric',
            '*.rtp_waktu_selesai' => 'required|numeric',

            '*.rtp_levelkemungkinan' => 'required|integer|between:1,5',
            '*.rtp_leveldampak' => 'required|integer|between:1,5',

        ];
    }

    public function onFailure(Failure ...$failures)
    {
        foreach ($failures as $failure) {
            $this->rowFailures[] = [
                'row' => $failure->row(),
                'attribute' => $failure->attribute(),
                'errors' => $failure->errors(),
                'values' => $failure->values(),
            ];
        }
    }

    public function getRowFailures()
    {
        return $this->rowFailures;
    }
}
