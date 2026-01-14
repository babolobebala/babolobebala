<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class() extends Migration {

    public function up(): void
    {
        // app_clod_onedrive
        Schema::create('app_clod_onedrive', function (Blueprint $table) {
            $table->id();
            $table->string('nama')->nullable();
            $table->string('link')->nullable();
            $table->enum('jenis', ['personal', 'kolaboratif']);
            $table->string('id_jenis')->nullable(); // NIP or TIM
            $table->enum('akses', ['edit', 'view'])->default('edit');
            $table->string('created_by')->nullable();
            $table->string('updated_by')->nullable();
            $table->timestamps();
        });

        // TODO onedrive. buat aja langsung disini, directive, folder nya ke siapa siapa aja. ga perlu lagi buat personal kolaboratif dll
    }

    public function down(): void
    {
        Schema::dropIfExists('app_clod_onedrive');
    }
};
