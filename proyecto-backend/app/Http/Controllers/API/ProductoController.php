<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Producto;


class ProductoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
    
    if (auth()->user()->role->descripcion == "alquilador"){
    $alquilador=auth()->user()->alquilador;
    $productos = Producto::where('alquilador_id', $alquilador->id)->get();
    return response()->json($productos);
    }

    if (auth()->user()->role->descripcion == "cliente" || auth()->user()->role->descripcion == "Admin" ){
        $cliente=auth()->user()->cliente;
        $productos = Producto::all();
        return response()->json($productos);
        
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
        if (auth()->user()->role->descripcion=="alquilador"){
            $alquilador=auth()->user()->alquilador;

            $producto = Producto::create(['nombre'=>$request->nombre,
                                        'marca'=>$request->marca,
                                    'caracteristicas'=>$request->caracteristicas,
                                    'precio'=>$request->precio,
                                    'estado'=>'disponible',
                                    'alquilador_id'=>$alquilador->id]);
            return response()->json(['producto' => $producto]);


        } else {
            return response()->json(['error'=>'no autorizado, debes ser un alquilador'], 401);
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
        $producto = Producto::find($id);
        $producto->alquilador;
        return response()->json(['producto' => $producto]);
        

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
        $producto = Producto::find($id);
        $producto->update($request->all());
        return response()->json(['producto' => $producto]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        /*$producto = Producto::find($id);
        $producto->delete();
        return response()->json(['producto' => $producto]);*/
        if (auth()->user()->role->descripcion == "alquilador" || auth()->user()->role->descripcion == "Admin"){
            $alquilador=auth()->user()->alquilador;
            $producto = Producto::find($id);
            $producto->delete();
            return response()->json(['producto' => $producto]);
        } else {
            return response()->json(['error'=>'no autorizado, debes ser un alquilador o un admin'], 401);
        }

    }
    

    public function addPedido($id, $pedido_id) {
    $producto = Producto::find($id);
    $producto->pedidos()->attach($pedido_id);
    $producto->pedidos;
    return response()->json(['producto' => $producto]);
    }

    public function delPedido($id, $pedido_id) {
        $producto = Producto::find($id);
        $producto->pedidos()->detach($pedido_id);
        return response()->json(['producto' => $producto]);
    }


    public function pedidoConProducto() {
    $alquilador = auth()->user()->alquilador;
    if (!$alquilador) {
        return response()->json(['error' => 'No autorizado para acceder a estos datos'], 403);
    }
    $productos = Producto::where('alquilador_id', $alquilador->id) // Recuperar todos los productos del alquilador con sus pedidos y clientes
        ->with(['pedidos' => function ($query) { // Opcional: Puedes agregar más filtros a los pedidos aquí
            $query->with('clientes.user'); // Relación anidada para incluir datos del cliente y su usuario
            }
        ])
        ->get();
        // Retornar los datos como JSON
    return response()->json($productos);
    }



 public function restriccionProducto($producto_id) {
    $producto = Producto::findOrFail($producto_id); // Verifica el pedido esta disponible o no //
    if ($producto->estado === 'no disponible') {
        return response()->json(['message' => 'El producto ya está alquilado y no puede ser añadido al pedido.'], 400);
    } else {
        
    $producto->estado = 'no disponible';
    $producto->save();
    return response()->json(['producto' => $producto, 'message' => 'Producto añadido al pedido y marcado como no disponible.']);
        }
    }


    public function cambiarEstadoProducto($producto_id) {
        // Buscar el producto por ID
        $producto = Producto::findOrFail($producto_id);
    
        // Verificar si el producto ya está disponible
        if ($producto->estado === 'disponible') {
            return response()->json(['message' => 'El producto ya está disponible.'], 400);
        } else {
            // Cambiar el estado del producto a "disponible"
            $producto->estado = 'disponible';
            $producto->save();
    
            return response()->json(['producto' => $producto, 'message' => 'Producto marcado como disponible.']);
        }
    }
}
