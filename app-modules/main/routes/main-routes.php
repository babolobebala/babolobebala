<?php

use Illuminate\Support\Facades\Route;
use Modules\Main\Http\Controllers\MainController;
use Modules\Main\Http\Controllers\MainCRUDContoller;

// TODO UBAH MANAGE/ JADI ROUTE() GAYA ZIGGY

Route::middleware('auth')->group(function () {
    Route::get('home', [MainController::class, 'BerandaPage'])
        ->name('main.home');

    Route::get('app-list', [MainController::class, 'AppListPage'])
        ->name('main.applist');

    Route::middleware(['role:Admin Auth||[superadmin]'])->group(function () {
        // ROLE MANAGEMENT
        Route::get('role-manage', [MainController::class, 'RoleManagePage'])
            ->name('main.rolemanage');

        // CREATE
        Route::post('role-manage/create', [MainCRUDContoller::class, 'RolePost'])
            ->name('main.rolemanage.create');

        // UPDATE
        Route::put('role-manage/update', [MainCRUDContoller::class, 'RolePut'])
            ->name('main.rolemanage.update');

        // DELETE
        Route::delete('role-manage/delete/{username}', [MainCRUDContoller::class, 'RoleDelete'])
            ->name('main.rolemanage.delete');
    });

    // DEBUG : CONTOH TEMA
    Route::get('debug-tema', [MainController::class, 'ContohTema'])
        ->name('main.contoh.t');
});
