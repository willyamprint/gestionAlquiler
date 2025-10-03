<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Admin;
use App\Models\User;
use App\Models\Role;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $role=Role::where('descripcion', '=', 'Admin')->get()->first();
        $user=User::create(['email' => 'admin1@correo.com',
        'password' => bcrypt('12345'),
        'name' => 'Admin',
        'role_id'=> $role->id]);
        Admins::create(['nombre'=>'Admin1','user_id'=>$user->id]);
    }
}
