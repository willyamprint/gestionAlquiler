<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Pedido;
use App\Models\Producto;

class PedidoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
        if (auth()->user()->role->descripcion=="cliente"){
            $cliente=auth()->user()->cliente;
            $pedidos = Pedido::where('cliente_id', '=', $cliente->id)->get();
            return response()->json(/*['pedidos' =>*/ $pedidos);
        } else {
            $pedidos = Pedido::all();
            return response()->json(/*['pedidos' =>*/ $pedidos);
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
        /*$pedido = Pedido::create($request->all());
        return response()->json(['result' => $pedido]);*/

        if (auth()->user()->role->descripcion=="cliente"){
            $cliente=auth()->user()->cliente;

            $pedido = Pedido::create(['fecha_entrega'=>$request->fecha_entrega,
                                        'fecha_devolucion'=>$request->fecha_devolucion,
                                    'metodo_de_pago'=>$request->metodo_de_pago,
                                    'cliente_id'=>$cliente->id]);
            return response()->json(['result' => $pedido]);


        } else {
            return response()->json(['error'=>'no autorizado, debes ser un cliente, para crear un producto'], 401);
        }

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
        $pedido = Pedido::find($id);
        $pedido->productos;
        return response()->json($pedido);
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
        $pedido = Pedido::find($id);
        $pedido->update($request->all());
        return response()->json(['result' => $pedido]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        
        /*$pedido = Pedido::find($id);
        $pedido->delete();
        return response()->json(['result' => $pedido]);*/
        if (auth()->user()->role->descripcion=="cliente"){
            $cliente=auth()->user()->cliente;

            $pedido = Pedido::find($id);
            $pedido->delete();
            return response()->json(['pedido' => $pedido]);
        } else {
            return response()->json(['error'=>'no autorizado, debes ser un cliente'], 401);
        }
    } 

    public function finalizarPedido($id ) {
        $pedido = Pedido::findOrFail($id);

        if ($pedido->finalizado) {
            return response()->json(['message' => 'El pedido ya está finalizado.'], 400);
        }
    
        // Cambiar el estado de 'finalizado' a true
        $pedido->finalizado = true;
        $pedido->save();
    
        // Actualizar el estado de los productos asociados
        foreach ($pedido->productos as $producto) {
            $producto->estado = 'no disponible';
            $producto->save();
        }
    
        return response()->json(['message' => 'Pedido finalizado correctamente y productos actualizados.']);
    }



    public function addProducto($id, $producto_id) {
    $pedido = Pedido::findOrFail($id);     // Verifica si el pedido está finalizado//
        if ($pedido->finalizado) {
        return response()->json(['message' => 'No se puede agregar productos a un pedido finalizado.'], 400);
    }
        //$pedido = Pedido::find($id);
        $pedido->productos()->attach($producto_id);
        $pedido->productos;
        return response()->json(['pedido' => $pedido]);
    }


    /*public function restriccionProducto($id, $productos) {
        $producto = Producto::findOrFail($id); // Verifica el pedido esta disponible o no //
        if ($producto->estado === 'no disponible') {
            return response()->json(['message' => 'El producto ya está alquilado y no puede ser añadido al pedido.'], 400);
        } else {

        $producto->estado = 'no disponible';
        $producto->save();
        return response()->json(['producto' => $producto, 'message' => 'Producto añadido al pedido y marcado como no disponible.']);

        }
    }*/



    public function delProducto($id,  $producto_id) {
        $pedido = Pedido::findOrFail($id);     // Verifica si el pedido está finalizado//
    if ($pedido->finalizado) {
        return response()->json(['message' => 'No se puede eliminar productos de un pedido finalizado.'], 400);
    }
        $pedido = Pedido::find($id);
        $pedido->productos()->detach($producto_id);
        $pedido->productos;
        return response()->json(['pedido' => $pedido]);
    }


    public function getProductosDisponibles($id) {
        $pedido = $pedido = Pedido::find($id);
        $idsProductos=$pedido->productos->pluck(['id'])->toArray();
        $productos = Producto::whereNotIn('id', $idsProductos)->get();
        return response()->json($productos);
    }


    public function getPedidosByAlquilador($alquilador_id) {
        $alquilador = auth()->user()->alquilador;
        if ($alquilador->id != $alquilador_id) {
            return response()->json(['error' => 'No autorizado para acceder a estos datos'], 403);
        }
        
        $pedidos_temp = DB::table('pedidos')
        ->join('producto_has_pedido', 'pedidos.id', '=', 'producto_has_pedido.pedido_id')
        ->join('productos', 'producto_has_pedido.producto_id', '=', 'productos.id')
        ->join('alquiladores', 'productos.alquilador_id', '=', 'alquiladores.id')
        ->select('pedidos.id')
        ->where('alquiladores', '=',  $alquilador_id)
        ->get();

        $pedidos = Pedido::whereIn('id', $pedidos_temp)->with('productos');

        return response()->json(['pedidos' => $pedidos]);

    }


}
