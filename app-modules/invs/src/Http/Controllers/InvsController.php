<?php

namespace Modules\Invs\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Invs\Services\app_invs_daftar_service;

class INVSController
{
    protected $service;

    public function __construct(app_invs_daftar_service $service)
    {
        $this->service = $service;
    }

    public function INVSManagePage(Request $request)
    {
        return Inertia::render(
            'Invs::INVSManagePage',
            [
                'allData' => $this->service->getAllData(),
            ]
        );
    }
}
