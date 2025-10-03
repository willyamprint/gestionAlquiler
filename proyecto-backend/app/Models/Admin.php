<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Admin extends Model
{
    use HasFactory;
    public $timestamps = false;
    public $fillable = ['nombre', 'user_id'];
    public $table='admins';


    public function user(){
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
}
