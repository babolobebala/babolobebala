<?php

namespace Modules\Knms\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Knms\Services\app_knms_daftar_service;

class KNMSController
{

    protected $service;

    public function __construct(app_knms_daftar_service $service)
    {
        $this->service = $service;
    }

    public function KNMSManagePage(Request $request)
    {
        return Inertia::render(
            'Knms::KNMSManagePage',
            [
                'allData' => $this->service->getAllData(),
                'KNMSKategori' => $this->service->getKNMSKategori()
            ]
        );
    }
}
