<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Pedido;

class PedidoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        //
    
        Pedido::create(['fecha_entrega'=>"2024-01-01", 'fecha_devolucion'=>"2024-02-01", 'metodo_de_pago'=>'efectivo','cliente_id'=>1]);

        Pedido::create(['fecha_entrega'=>"2024-03-03", 'fecha_devolucion'=>"2024-04-03", 'metodo_de_pago'=>'Consignacion','cliente_id'=>2]);

        //Pedido::create(['fecha_entrega'=>"2024-05-05", 'fecha_devolucion'=>"2024-06-05", 'metodo_de_pago'=>'cheque', 'cliente_id'=>3]);
        
        //Pedido::create(['fecha_entrega'=>"2024-07-07", 'fecha_devolucion'=>"2024-08-07", 'metodo_de_pago'=>'efectivo','cliente_id'=>4]);
    }
}
