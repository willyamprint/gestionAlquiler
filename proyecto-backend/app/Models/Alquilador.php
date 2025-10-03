<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Alquilador extends Model
{
    use HasFactory;
    public $timestamps = false;
    public $fillable = ['nombre', 'telefono', 'user_id'];
    public $table='alquiladores';
    
    public function producto() {
        return $this->hasMany(Producto::class,'alquilador_id','id');
    }
    public function user(){
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
}
