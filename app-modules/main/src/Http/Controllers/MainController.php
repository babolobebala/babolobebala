<?php

namespace Modules\Main\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Illuminate\Http\Request;

class MainController
{

    private function returnMainData()
    {
        $roles = Role::with(['permissions', 'users'])
            ->get();

        return $roles->map(function ($data) {
            return [
                'role' => $data->name,
                'description' => $data->description,
                'permissions' => $data->permissions->pluck('name')->toArray(),
                'users' => $data->users->pluck('nama')->toArray(),
            ];
        })->sortBy('role')
            ->values()
            ->toArray();
    }

    private function returnAllUser()
    {
        $user =  User::pluck('nama');
        return $user;
    }

    private function returnAllPermission()
    {
        $permissions = Permission::all()->pluck('name');
        return $permissions;
    }

    // GET ROUTE
    public function BerandaPage(Request $request)
    {
        return Inertia::render(
            'Main::BerandaPage'
        );
    }

    public function AppListPage()
    {
        return Inertia::render('Main::AppListPage');
    }

    public function RoleManagePage()
    {
        return Inertia::render(
            'Main::RoleManagePage',
            [

                'allData' => $this->returnMainData(),
                'allUser' => $this->returnAllUser(),
                'allPermission' => $this->returnAllPermission()
            ]
        );
    }

    // contoh tema (buat debug aja)
    public function ContohTema()
    {
        return Inertia::render('Main::ContohTema');
    }
}
