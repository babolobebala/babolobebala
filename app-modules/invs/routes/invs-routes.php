<?php

use Illuminate\Support\Facades\Route;
use Modules\Invs\Http\Controllers\INVSController;
use Modules\Invs\Http\Controllers\INVSCRUDController;

Route::middleware('auth')
    ->prefix('inovasi')
    ->group(function () {
        Route::get('/', [INVSController::class, 'INVSManagePage'])
            ->name('invs.main');

        // CREATE
        Route::post('main/create', [INVSCRUDController::class, 'INVSPost'])
            ->name('invs.main.create');

        // CREATE FILE
        Route::post('main/file', [INVSCRUDController::class, 'INVSFile'])
            ->name('invs.main.file');

        // UPDATE
        Route::put('main/update', [INVSCRUDController::class, 'INVSPut'])
            ->name('invs.main.update');

        // DELETE
        Route::delete('main/delete/{id}', [INVSCRUDController::class, 'INVSDelete'])
            ->name('invs.main.delete');
    });
