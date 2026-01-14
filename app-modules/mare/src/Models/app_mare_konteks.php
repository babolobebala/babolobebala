<?php

namespace Modules\Mare\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class app_mare_konteks extends Model
{
    protected $table = 'app_mare_konteks';

    protected $fillable = [
        'ikss',
        'sasaran_strategis',
        'indikator_kinerja',

        'created_by',
        'updated_by',
    ];

    protected $hidden = [
        'created_at',
        'updated_at'
    ];

    protected $casts = [];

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

    public function mako()
    {
        return $this->hasMany(app_mare_mako::class, 'konteks_id');
    }
}
