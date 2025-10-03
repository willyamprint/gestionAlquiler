<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Producto extends Model
{
    use HasFactory;
    public $timestamps = false;

    public $fillable = ['nombre', 'marca', 'caracteristicas', 'precio', 'estado', 'alquilador_id'];

    public function alquilador(){
        return $this->belongsTo(Alquilador::class, 'alquilador_id', 'id');
    }

    public function pedidos() {
        return $this->belongsToMany(Pedido::class, 'producto_has_pedido', 'producto_id', 'pedido_id');
    }
}
