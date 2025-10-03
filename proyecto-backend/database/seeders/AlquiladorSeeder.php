<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Alquilador;
use App\Models\User;
use App\Models\Role;

class AlquiladorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        //
        $role=Role::where('descripcion', '=', 'alquilador')->get()->first();
        $user=User::create(['email' => 'alquilador1@correo.com',
        'password' => bcrypt('12345'),
        'name' => 'ElectroLigth',
        'role_id'=> $role->id]);
        Alquilador::create(['nombre'=>'ElectroLigth', 'telefono'=>3229874587, 'user_id'=>$user->id]);

        $user=User::create(['email' => 'alquilador2@correo.com',
        'password' => bcrypt('12345'),
        'name' => 'ElectriSelec',
        'role_id'=> $role->id]);
        Alquilador::create(['nombre'=>'ElectriSelec', 'telefono'=>321876838, 'user_id'=>$user->id]);
        //Alquilador::create(['nombre'=>'RentalElectronic', 'telefono'=>3004699697]);
        //Alquilador::create(['nombre'=>'ElectroCompany', 'telefono'=>3218765654]);
    }
}
