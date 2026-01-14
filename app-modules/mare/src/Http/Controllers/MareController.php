<?php

namespace Modules\Mare\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Mare\Services\app_mare_daftar_service;

class MAREController
{

    protected $service;

    public function __construct(app_mare_daftar_service $service)
    {
        $this->service = $service;
    }

    // GET METHOD
    public function MAREManagePage(Request $request)
    {
        return Inertia::render(
            'Mare::MAREManagePage',
            [
                'allData' => $this->service->getAllDataMako(),
                'allKonteks' => $this->service->getAllDataKonteks(),
                'MAKOPic' => $this->service->getMAKOPic(),
            ]
        );
    }

    // GET METHOD
    public function MAREKonteks(Request $request)
    {
        return Inertia::render(
            'Mare::MAREKonteks',
            [
                'allData' => $this->service->getAllDataKonteks(),
            ]
        );
    }
}
