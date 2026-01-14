<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class() extends Migration {
    public function up(): void
    {
        // app_invs_daftar
        Schema::create('app_invs_daftar', function (Blueprint $table) {
            $table->id();

            $table->string('nama_inovasi')->nullable();
            $table->text('deskripsi_inovasi')->nullable();
            $table->string('nama_inovator')->nullable();
            $table->enum('status_inovasi', [
                'Baru',
                'Lama'
            ])->default('Baru');
            $table->dateTime('tanggal_pengajuan')->nullable();
            $table->dateTime('tanggal_estimasi_dimulai')->nullable();
            $table->dateTime('tanggal_estimasi_selesai')->nullable();
            $table->string('file_form')->nullable();
            $table->string('file_deskripsi')->nullable();

            $table->enum('status_pengajuan', [
                'Diajukan',
                'Ditolak',
                'Disetujui',
            ])->default('Diajukan');

            $table->enum('status_tindaklanjut', [
                'Belum',
                'Sudah'
            ])->default('Belum');


            $table->string('created_by')->nullable();
            $table->string('updated_by')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('app_invs_daftar');
    }
};
