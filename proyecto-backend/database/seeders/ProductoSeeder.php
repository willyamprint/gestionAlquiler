<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Producto;
use App\Models\Alquilador;

class ProductoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        //
        {
            $alquilador = Alquilador::where('nombre', '=', 'ElectroLigth')->get()->first();
            if ($alquilador) {
                Producto::create(['nombre'=>'Lavadora', 'marca'=>'Samsung', 'caracteristicas'=>'EcoBubble, AddWash,Control Wi-Fi', 'precio'=>'2300000', 'estado'=>'disponible', 'alquilador_id'=>$alquilador->id]);
                Producto::create(['nombre'=>'Lavadora', 'marca'=>'LG', 'caracteristicas'=>'Tecnología AI, TurboWash, Lavado a vapor', 'precio'=>'2500000', 'estado'=>'disponible', 'alquilador_id'=>$alquilador->id]);
                Producto::create(['nombre'=>'Lavadora', 'marca'=>'Whirlpool', 'caracteristicas'=>'Ciclos adaptativos, TurboWash, Lavado a vapor', 'precio'=>'2400000', 'estado'=>'disponible', 'alquilador_id'=>$alquilador->id]);
            }
            $alquilador = Alquilador::where('nombre', '=', 'ElectriSelec')->get()->first();
            if ($alquilador){
                Producto::create(['nombre'=>'Lavadora', 'marca'=>'Bosch', 'caracteristicas'=>'Tecnología AI, TurboWash, Diseño compacto', 'precio'=>'2200000', 'estado'=>'disponible', 'alquilador_id'=>$alquilador->id]);
                Producto::create(['nombre'=>'Lavadora', 'marca'=>'Electrolux', 'caracteristicas'=>'Cuidado de la ropa, TurboWash, Diseño elegante', 'precio'=>'2300000', 'estado'=>'disponible', 'alquilador_id'=>$alquilador->id]);
                Producto::create(['nombre'=>'Lavadora', 'marca'=>'Miele', 'caracteristicas'=>'Cuidado de la ropa, TurboWash, Diseño elegante', 'precio'=>'2100000',  'estado'=>'disponible', 'alquilador_id'=>$alquilador->id]);
            }

    
    }
}

}