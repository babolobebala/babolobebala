<?php

namespace Modules\Mare\Imports;

use Maatwebsite\Excel\Concerns\ToModel;
use Modules\Mare\Models\app_mare_konteks;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Validators\Failure;
use Maatwebsite\Excel\Concerns\SkipsFailures;

class app_mare_konteks_import implements ToModel, WithHeadingRow, WithValidation, SkipsOnFailure
{
    use SkipsFailures;
    private $rowFailures = [];

    public function model(array $row)
    {
        return new app_mare_konteks([
            'ikss' => $row['ikss'],
            'sasaran_strategis' => $row['sasaran_strategis'],
            'indikator_kinerja' => $row['indikator_kinerja']
        ]);
    }

    public function rules(): array
    {
        return [
            '*.ikss' => 'required|string',
            '*.sasaran_strategis' => 'required|string',
            '*.indikator_kinerja' => 'required|string',
        ];
    }

    public function onFailure(Failure ...$failures)
    {
        foreach ($failures as $failure) {
            $this->rowFailures[] = $failure->values();
        }
    }

    public function getRowFailures()
    {
        return $this->rowFailures;
    }
}
