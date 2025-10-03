<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Cliente;

class ClienteController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        /* autenticacion de la informacion para que pueda ser visible segun el rango del usuario */
        $user = auth()->user();
    if ($user->role->descripcion == 'alquilador' || auth()->user()->role->descripcion == "Admin") {
        $clientes = Cliente::all();
        return response()->json(/*['clientes' =>*/ $clientes);
    }else {
        return response()->json(['error' => 'No tienes permisos para ver la lista de clientes'], 403);
        }
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        //
        $cliente = Cliente::create($request->all());
        return response()->json(['result' => $cliente]);
        
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        //
        
        $cliente = Cliente::find($id);
        return response()->json(['result' => $cliente]);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        //
        $cliente = Cliente::find($id);
        $cliente->update($request->all());
        return response()->json(['result' => $cliente]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
{
    $cliente = Cliente::find($id);

    if (!$cliente) {
        return response()->json(['error' => 'Cliente no encontrado'], 404);
    }

    // Eliminar registros relacionados
    if ($cliente->pedidos()->count() > 0) {
        $cliente->pedidos()->delete(); // Asegúrate de tener la relación definida en el modelo Cliente
    }

    // Eliminar el cliente
    $cliente->delete();

    return response()->json(['message' => 'Cliente eliminado correctamente']);
}

    /*public function addPedido($id, $pedido_id) {
        $cliente = Cliente::find($id);
        $cliente->pedidos()->attach($pedido_id);
        return response()->json(['cliente' => $cliente]);
    }

    public function delPedido($id, $pedido_id) {
        $cliente = Cliente::find($id);
        $cliente->pedidos()->deteach($pedido_id);
        return response()->json(['cliente' => $cliente]);
    } */ 
    
    
}
