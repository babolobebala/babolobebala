<?php

use Illuminate\Support\Facades\Route;
use Modules\Clod\Http\Controllers\ClodController;
use Modules\Clod\Http\Controllers\ClodCRUDContoller;

// TODO UBAH MANAGE/ JADI ROUTE() GAYA ZIGGY

Route::middleware('auth')->group(function () {
    Route::get('drive', [ClodController::class, 'OneDrivePage'])
        ->name('cloud.drive');

    Route::get('edit-profile', [ClodController::class, 'EditProfilePage'])
        ->name('cloud.edit');

    Route::put('edit-profile/edit-email', [ClodCRUDContoller::class, 'updateOnedriveEmail'])
        ->name('cloud.editmail');



    Route::middleware(['role:Admin Auth||[superadmin]'])->group(function () {
        // CLOUD MANAGEMENT
        Route::get('drive-manage', [ClodController::class, 'OneDriveManagePage'])
            ->name('cloud.drivemanage');

        // TODO
        // CREATE
        Route::post('cloud-manage/create', [ClodCRUDContoller::class, 'CloudPost'])
            ->name('main.cloudmanage.create');

        // TODO
        // UPDATE
        Route::put('cloud-manage/update', [ClodCRUDContoller::class, 'CloudPut'])
            ->name('main.cloudmanage.update');


        // DELETE
        Route::delete('cloud-manage/delete/{username}', [ClodCRUDContoller::class, 'CloudDelete'])
            ->name('cloud.cloudmanage.delete');
    });
});
