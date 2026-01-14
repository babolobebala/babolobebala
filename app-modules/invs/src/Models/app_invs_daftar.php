<?php

namespace Modules\Invs\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class app_invs_daftar extends Model
{
    protected $table = 'app_invs_daftar';

    protected $fillable = [
        'nama_inovasi',
        'deskripsi_inovasi',
        'nama_inovator',
        'status_inovasi',
        'tanggal_pengajuan',
        'tanggal_estimasi_dimulai',
        'tanggal_estimasi_selesai',
        'file_form',
        'file_deskripsi',
        'status_pengajuan',
        'status_tindaklanjut',
        'created_by',
        'updated_by'
    ];

    protected $hidden = [
        'created_at',
        'updated_at'
    ];

    protected $casts = [
        'tanggal_pengajuan' => 'datetime',
        'tanggal_estimasi_dimulai' => 'datetime',
        'tanggal_estimasi_selesai' => 'datetime'
    ];

    public function creator()
    {
        return $this->hasOne(User::class, 'username', 'created_by');
    }

    public function updater()
    {
        return $this->hasOne(User::class, 'username', 'updated_by');
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            $model->created_by = Auth::user()?->username ?? 'unknown';
        });

        static::updating(function ($model) {
            $model->updated_by = Auth::user()?->username ?? 'unknown';
        });
    }
}
