<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class() extends Migration {
    public function up(): void
    {
        // app_mare_konteks
        Schema::create('app_mare_konteks', function (Blueprint $table) {
            $table->id();

            $table->string('ikss')->nullable();
            $table->string('sasaran_strategis')->nullable();
            $table->string('indikator_kinerja')->nullable();

            $table->string('created_by')->nullable();
            $table->string('updated_by')->nullable();
            $table->timestamps();
        });

        // app_mare_mako
        Schema::create('app_mare_mako', function (Blueprint $table) {
            $table->id();

            // Kegiatan nya apa
            $table->unsignedBigInteger('konteks_id')->nullable();
            $table->foreign('konteks_id')
                ->references('id')
                ->on('app_mare_konteks')
                ->onDelete('set null');

            $table->text('kegiatan')->nullable();

            // Identifikasi risiko
            $table->integer('identifikasi_no')->nullable();
            $table->text('identifikasi_tahapan')->nullable();
            $table->text('identifikasi_uraian')->nullable();
            $table->json('identifikasi_pic')->nullable();
            $table->enum('status_pengajuan', [
                'Diajukan',   // Menunggu persetujuan pimpinan
                'Ditolak',    // Ditolak pimpinan
                'Disetujui',  // Sudah disetujui pimpinan
            ])->default('Diajukan');

            // Risiko
            $table->text('risiko_pernyataan')->nullable();
            $table->text('risiko_penyebab')->nullable();
            $table->text('risiko_dampak')->nullable();
            $table->tinyInteger('risiko_levelkemungkinan')->nullable();
            $table->tinyInteger('risiko_leveldampak')->nullable();
            $table->tinyInteger('risiko_levelkategori')->nullable(); // Hasil hitung matriks

            // Rencana Tindak Pengendalian (RTP)
            $table->text('rtp_uraian')->nullable();
            $table->text('rtp_output')->nullable();
            $table->dateTime('rtp_waktu_mulai')->nullable();
            $table->dateTime('rtp_waktu_selesai')->nullable();
            $table->tinyInteger('rtp_levelkemungkinan')->nullable();
            $table->tinyInteger('rtp_leveldampak')->nullable();
            $table->tinyInteger('rtp_levelkategori')->nullable(); // Hasil hitung matriks
            $table->text('rtp_file_path')->nullable(); // path ke file realisasi
            $table->enum('status_tindaklanjut', [
                'Belum',
                'Sudah'
            ])->default('Belum');

            // Audit trail
            $table->string('created_by')->nullable();
            $table->string('updated_by')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('app_mare_mako');
        Schema::dropIfExists('app_mare_konteks');
    }
};
