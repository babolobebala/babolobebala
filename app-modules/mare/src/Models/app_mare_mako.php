<?php

namespace Modules\Mare\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class app_mare_mako extends Model
{
    protected $table = 'app_mare_mako';

    protected $fillable = [
        'konteks_id',
        'kegiatan',
        'identifikasi_no',
        'identifikasi_kegiatan',
        'identifikasi_tahapan',
        'identifikasi_uraian',
        'identifikasi_pic',
        'status_pengajuan',
        'status_tindaklanjut',

        'risiko_pernyataan',
        'risiko_penyebab',
        'risiko_dampak',
        'risiko_levelkemungkinan',
        'risiko_leveldampak',
        'risiko_levelkategori',

        'rtp_uraian',
        'rtp_output',
        'rtp_waktu_mulai',
        'rtp_waktu_selesai',
        'rtp_levelkemungkinan',
        'rtp_leveldampak',
        'rtp_levelkategori',
        'status_tindaklanjut',
        'rtp_file_path',

        'created_by',
        'updated_by',
    ];

    protected $hidden = [
        'created_at',
        'updated_at'
    ];

    protected $casts = [
        'rtp_waktu_mulai' => 'datetime',
        'rtp_waktu_selesai' => 'datetime',
        'identifikasi_pic' => 'array',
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

    public function konteks()
    {
        return $this->belongsTo(app_mare_konteks::class, 'konteks_id');
    }
}
