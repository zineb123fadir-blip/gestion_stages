<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Stage;
use App\Models\User;

class Candidature extends Model
{
    protected $fillable = [
        'user_id',
        'stage_id',
        'cv',
        'lettre_motivation',
        'statut',
    ];

    public function stage()
    {
        return $this->belongsTo(Stage::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}