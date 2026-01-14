<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::insert([
            ['email' => 'ketut.alit@bps.go.id', 'nama' => 'alit', 'nip' => '340063161', 'created_at' => now()],
            ['email' => 'wahyu.hidayat@bps.go.id', 'nama' => 'wahyu', 'nip' => '340063162', 'created_at' => now()],
            ['email' => 'vina.dewi@bps.go.id', 'nama' => 'vina', 'nip' => '340063163', 'created_at' => now()],
            ['email' => 'fatihwisesa@bps.go.id', 'nama' => 'fatih', 'nip' => '340063164', 'created_at' => now()],
            ['email' => 'siti.nurdian@bps.go.id', 'nama' => 'dian', 'nip' => '340063165', 'created_at' => now()],
            ['email' => 'qurratulaini@bps.go.id', 'nama' => 'quratul', 'nip' => '340063166', 'created_at' => now()],
            ['email' => 'mon.indra@bps.go.id', 'nama' => 'mon', 'nip' => '340063167', 'created_at' => now()],
            ['email' => 'agung.cahyono@bps.go.id', 'nama' => 'agung', 'nip' => '340063168', 'created_at' => now()],
            ['email' => 'syirrul_hadi@bps.go.id', 'nama' => 'sirul', 'nip' => '340063169', 'created_at' => now()],
            ['email' => 'ahzansf@bps.go.id', 'nama' => 'ahzan', 'nip' => '340063170', 'created_at' => now()],
            ['email' => 'ririn.fatonah@bps.go.id', 'nama' => 'ririnf', 'nip' => '340063171', 'created_at' => now()],
            ['email' => 'wardhany@bps.go.id', 'nama' => 'heni', 'nip' => '340063172', 'created_at' => now()],
            ['email' => 'dwisulis@bps.go.id', 'nama' => 'ririndwi', 'nip' => '340063173', 'created_at' => now()],
            ['email' => 'rofiqoh.prastiwi@bps.go.id', 'nama' => 'iqoh', 'nip' => '340063174', 'created_at' => now()],
            ['email' => 'dwipramana-pppk@bps.go.id', 'nama' => 'pram', 'nip' => '340063175', 'created_at' => now()],
            ['email' => 'siti.rafika@bps.go.id', 'nama' => 'fika', 'nip' => '340063176', 'created_at' => now()],
            ['email' => 'erwin.wazari@bps.go.id', 'nama' => 'erwin', 'nip' => '340063177', 'created_at' => now()],
            ['email' => 'zulfikr@bps.go.id', 'nama' => 'fikri', 'nip' => '340063178', 'created_at' => now()],
            ['email' => 'akhmad.fatikh@bps.go.id', 'nama' => 'fatikhul', 'nip' => '340063179', 'created_at' => now()],
            ['email' => 'tamiemdaiky@bps.go.id', 'nama' => 'tamiem', 'nip' => '340063180', 'created_at' => now()],
            ['email' => 'ary.arzaky@bps.go.id', 'nama' => 'ari', 'nip' => '340063181', 'created_at' => now()],
            ['email' => 'muh.humaini@bps.go.id', 'nama' => 'yan', 'nip' => '340063182', 'created_at' => now()],
            ['email' => 'latif.albanna@bps.go.id', 'nama' => 'latif', 'nip' => '340063183', 'created_at' => now()],
            ['email' => 'anjar.prasetyo@bps.go.id', 'nama' => 'anjar', 'nip' => '340063184', 'created_at' => now()],
            ['email' => 'sa.adah@bps.go.id', 'nama' => 'adah', 'nip' => '340063185', 'created_at' => now()],
        ]);
    }
}
