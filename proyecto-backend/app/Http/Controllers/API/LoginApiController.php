<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Cliente;
use App\Models\Alquilador;
use App\Models\Admin;

use Illuminate\Support\Facades\Validator;

class LoginApiController extends Controller
{
    public function login(Request $request) {
        $dato = ['email'=>$request->email, 'password'=>$request->password];
        
        if(auth()->attempt($dato)){
            $user = auth()->user();
            $token = $user->createToken('MyApp')->accessToken; 
            $user->role;
            return response()->json(['token' => $token, 'role'=>$user->role],200);
        }else {
            return response()->json(['error'=>'No autorizado'],401);
        }

    }

    public function logout() {

        $user = auth()->user();
        // return response()->json(['user' => $user], 200); //
        $tokens = $user->tokens;
        foreach ($tokens as $token) {
            $token->revoke();
        }
        return response()->json(['token'=>'NULL']);

    }

    /*public function registro(Request $request) {
        $validacion = Validator::make($request->all(),
        ['email'=> 'required|email|unique:users',
        'password'=> 'required|min:5',
        'name'=> 'required',
        'role_id'=> 'required|exists:roles,id']);

    if ($validacion->fails()) {
        return response()->json(['Error'=>'Email/Password no validos'], 401);
    }

    $user = User::create([
        'email' => $request-> email,
        'password' => bcrypt($request-> password),
        'name' => $request-> name,
        'role_id'=> $request-> role_id
    ]);

    $token = $user->createToken('MyApp')->accessToken;
    return response()->json(['token' => $token],200);
    }*/

    public function registro(Request $request) {
        $validacion = Validator::make($request->all(), [
            'email' => 'required|email|unique:users',
            'password' => 'required|min:4',
            'name' => 'required',
            'role_id' => 'required|exists:roles,id',
        ]);
    
        if ($validacion->fails()) {
            return response()->json(['Error' => $validacion->errors()], 401);
        }

        $user = User::create([
            'email' => $request-> email,
            'password' => bcrypt($request-> password),
            'name' => $request-> name,
            'role_id'=> $request-> role_id
        ]);

        if ($request->role_id == 1) { // Cliente
            Admin::create([
                'nombre' => $request->name,
                'user_id' => $user->id, // Asegúrate de incluir esta línea
    
            ]);
        // Crear el cliente o alquilador según el rol
        } else if ($request->role_id == 3) { // Cliente
            Cliente::create([
                'nombre' => $request->name,
                'telefono' => $request->telefono,
                'direccion' => $request->direccion,
                'user_id' => $user->id, // Asegúrate de incluir esta línea

            ]);
        } else if ($request->role_id == 2) { // Alquilador
            Alquilador::create([
                'nombre' => $request->name,
                'telefono' => $request->telefono,
                'user_id' => $user->id, // Asegúrate de incluir esta línea

            ]);
        }
    
        // Generar el token de acceso
        $token = $user->createToken('MyApp')->accessToken;
        return response()->json(['token' => $token], 200);
    }
    
    
}
