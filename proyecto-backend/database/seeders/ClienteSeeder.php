<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Cliente;
use App\Models\User;
use App\Models\Role;


class ClienteSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        //
        $role=Role::where('descripcion', '=', 'cliente')->get()->first();
        $user=User::create(['email' => 'cliente1@correo.com',
        'password' => bcrypt('12345'),
        'name' => 'Andres',
        'role_id'=> $role->id]);
        Cliente::create(['nombre'=>'Andres', 'telefono'=>3213456788, 'direccion'=>'Cl.33A 78A-92, Medellín', 'user_id'=>$user->id]);
        $user=User::create(['email' => 'cliente2@correo.com',
        'password' => bcrypt('12345'),
        'name' => 'Isaac',
        'role_id'=> $role->id]);
        Cliente::create(['nombre'=>'Isaac', 'telefono'=>3228956786, 'direccion'=>'Cl 7 No. 10-73, Floridablanca' , 'user_id'=>$user->id]);
        //Cliente::create(['nombre'=>'Lucas', 'telefono'=>3003455630, 'direccion'=>'Street:  Cr 31 No. 52B-160, Bucaramanga']);
        //Cliente::create(['nombre'=>'Mateo', 'telefono'=>3225865678, 'direccion'=>'Cl 47 No. 26-14, Palmira']);
    }
}
