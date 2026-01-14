<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class SpatieSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Role
        Role::create(['name' => '_Super Admin', 'description' => 'Memiliki semua akses dan kontrol penuh terhadap sistem.']);
        Role::create(['name' => 'Admin Auth', 'description' => 'Bertanggung jawab atas manajemen autentikasi dan otorisasi user.']);
        Role::create(['name' => 'Admin OneDrive', 'description' => 'Mengelola dan mengatur akses penyimpanan berbasis cloud OneDrive.']);
        Role::create(['name' => 'Tim Umum', 'description' => 'Tim Umum BPS Kabupaten Sumbawa Barat']);
        Role::create(['name' => 'Tim PSS', 'description' => 'Tim Pembinaan Statistik Sektoral BPS Kabupaten Sumbawa Barat']);
        Role::create(['name' => 'Tim Ruta', 'description' => 'Tim Statistik Rumah Tangga BPS Kabupaten Sumbawa Barat']);
        Role::create(['name' => 'Tim Produksi', 'description' => 'Tim Statistik Pertanian, Industri, dan PEK BPS Kabupaten Sumbawa Barat']);
        Role::create(['name' => 'Tim RB', 'description' => 'Tim Reformasi Birokrasi BPS Kabupaten Sumbawa Barat']);
        Role::create(['name' => 'Tim Distribusi', 'description' => 'Tim Statistik Distribusi BPS Kabupaten Sumbawa Barat']);
        Role::create(['name' => 'Tim Neraca', 'description' => 'Tim Neraca dan Analisis Statistik BPS Kabupaten Sumbawa Barat']);
        Role::create(['name' => 'Tim PTID', 'description' => 'Tim Pengolahan, TI, dan Diseminasi BPS Kabupaten Sumbawa Barat']);


        // Tim kerja di sumbawa barat
        // Role::create(['name' => 'Tim Pembinaan Statistik Sektoral ']);
        // Role::create(['name' => 'Tim Statistik Rumah Tangga']);
        // Role::create(['name' => 'Tim Statistik Pertanian, Industri, dan PEK']);
        // Role::create(['name' => 'Tim Reformasi Birokrasi']);
        // Role::create(['name' => 'Tim Statistik Distribusi']);
        // Role::create(['name' => 'Tim Neraca dan Analisis Statistik']);
        // Role::create(['name' => 'Tim Pengolahan, TI, dan Diseminasi']);

        Permission::create(['name' => 'create-onedrive']);
        Permission::create(['name' => 'update-onedrive']);
        Permission::create(['name' => 'delete-onedrive']);

        Permission::create(['name' => 'create-role']);
        Permission::create(['name' => 'update-role']);
        Permission::create(['name' => 'delete-role']);
        Permission::create(['name' => 'create-permission']);
        Permission::create(['name' => 'update-permission']);
        Permission::create(['name' => 'delete-permission']);

        $roleOneDrive  = Role::findByName('Admin OneDrive');
        $roleOneDrive->givePermissionTo('create-onedrive');
        $roleOneDrive->givePermissionTo('update-onedrive');
        $roleOneDrive->givePermissionTo('delete-onedrive');

        $roleAuth = Role::findByName('Admin Auth');
        $roleAuth->givePermissionTo('create-role');
        $roleAuth->givePermissionTo('update-role');
        $roleAuth->givePermissionTo('delete-role');

        $roleAuth->givePermissionTo('create-permission');
        $roleAuth->givePermissionTo('update-permission');
        $roleAuth->givePermissionTo('delete-permission');
    }
}
