<?php

namespace Modules\Main\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class MainCRUDContoller
{
    // POST METHODE
    public function RolePost(Request $request)
    {
        $validated = $request->validate([
            'role' => 'required|string|unique:roles,name', // Tambah validasi unique
            'description' => 'required|string', // Wajib diisi saat create
            'permission' => 'sometimes|array',
            'user' => 'sometimes|array'
        ]);

        // 1. Buat role baru
        $role = Role::create([
            'name' => $validated['role'],
            'description' => $validated['description']
        ]);

        // 2. Attach permissions
        if (isset($validated['permission'])) {
            $permissions = Permission::whereIn('name', $validated['permission'])->pluck('id');
            $role->syncPermissions($permissions);
        }

        // 3. Attach users
        if (isset($validated['user'])) {
            $users = User::whereIn('nama', $validated['user'])->pluck('id');
            $role->users()->sync($users);
        }
    }

    // PUT METHOD
    public function RolePut(Request $request)
    {
        $validated = $request->validate([
            'role' => 'required|string',
            'description' => 'sometimes|string',
            'permission' => 'sometimes|array',
            'user' => 'sometimes|array'
        ]);

        // 0. Jika mengupdate [superadmin]
        if ($validated['role'] === '[superadmin]') {
            abort(403, 'Role [superadmin] Tidak Boleh Di Edit.');
        }

        // 1. Update deskripsi role
        $role = Role::where('name', $validated['role'])->firstOrFail();
        if (isset($validated['description'])) {
            $role->update(['description' => $validated['description']]);
        }

        // 2. Sync permissions
        if (isset($validated['permission'])) {
            $permissions = Permission::whereIn('name', $validated['permission'])->pluck('id');
            $role->syncPermissions($permissions);
        }

        // 3. Sync users
        if (isset($validated['user'])) {
            $users = User::whereIn('nama', $validated['user'])->pluck('id');
            $role->users()->sync($users);
        }
    }

    // DELETE METHOD 
    public function RoleDelete($data)
    {
        // 1. Cari Role
        $role = Role::where('name', $data)->first();

        // 2. Jika role tidak ada
        if (!$role) {
            abort(404, 'Role Tidak Ditemukan');
        }

        // 3. Cek jika role adalah "[superadmin]"
        if ($role->name === '[superadmin]') {
            abort(403, 'Role [superadmin] Tidak Boleh Dihapus!');
        }

        // 4. Hapus Role
        $role->delete();
    }
}
