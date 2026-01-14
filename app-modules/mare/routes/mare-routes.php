<?php

use Illuminate\Support\Facades\Route;
use Modules\Mare\Http\Controllers\MAREController;
use Modules\Mare\Http\Controllers\MARECRUDController;

Route::middleware('auth')
    ->prefix('manajemen-risiko')
    ->group(function () {

        // GET ROUTE
        Route::get('/risiko', [MAREController::class, 'MAREManagePage'])
            ->name('mare.main');

        Route::get('/konteks', [MAREController::class, 'MAREKonteks'])
            ->name('mare.konteks');

        // CREATE
        Route::post('main/create', [MARECRUDController::class, 'MAREPost'])
            ->name('mare.main.create');
        // UPDATE
        Route::put('main/update', [MARECRUDController::class, 'MAREPut'])
            ->name('mare.main.update');
        // DELETE
        Route::delete('main/delete/{id}', [MARECRUDController::class, 'MAREDelete'])
            ->name('mare.main.delete');
        // IMPORT KONTEKS
        Route::post('main/import', [MARECRUDController::class, 'MareImport'])
            ->name('mare.main.import');

        // CREATE
        Route::post('konteks/create', [MARECRUDController::class, 'MAREKonteksPost'])
            ->name('mare.konteks.create');
        // UPDATE
        Route::put('konteks/update', [MARECRUDController::class, 'MAREKonteksPut'])
            ->name('mare.konteks.update');
        // DELETE
        Route::delete('konteks/delete/{id}', [MARECRUDController::class, 'MAREKonteksDelete'])
            ->name('mare.konteks.delete');
        // IMPORT KONTEKS
        Route::post('konteks/import', [MARECRUDController::class, 'MareKonteksImport'])
            ->name('mare.konteks.import');
    });
