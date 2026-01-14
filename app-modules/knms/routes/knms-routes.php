<?php

use Illuminate\Support\Facades\Route;
use Modules\Knms\Http\Controllers\KNMSController;
use Modules\Knms\Http\Controllers\KNMSCRUDController;

Route::middleware('auth')
    ->prefix('kms')
    ->group(function () {

        Route::get('/', [KNMSController::class, 'KNMSManagePage'])
            ->name('knms.main');

        // CREATE
        Route::post('main/create', [KNMSCRUDController::class, 'KNMSPost'])
            ->name('knms.main.create');

        // UPDATE
        Route::put('main/update', [KNMSCRUDController::class, 'KNMSPut'])
            ->name('knms.main.update');

        // DELETE
        Route::delete('main/delete/{id}', [KNMSCRUDController::class, 'KNMSDelete'])
            ->name('knms.main.delete');
    });
