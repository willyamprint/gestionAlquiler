<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pedido extends Model
{
    use HasFactory;
    public $timestamps = false;
    public $fillable = ['fecha_entrega','fecha_devolucion','metodo_de_pago','cliente_id', 'finalizado']; // agragamos el campo finalizado//

    protected $casts = [        //Definimos que el atributo finalizado se trate como un booleano. Laravel convierte automáticamente valores como 1, 0, 'true', 'false' en true o false al usar este cast.
    'finalizado' => 'boolean',
    ];


    public function productos() {
        return $this->belongsToMany(Producto::class, 'producto_has_pedido', 'pedido_id', 'producto_id');
    }

    public function clientes(){
        return $this->belongsTo(Cliente::class,'cliente_id', 'id');
    }


}

