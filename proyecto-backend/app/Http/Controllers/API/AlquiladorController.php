<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Alquilador;

class AlquiladorController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
        $alquiladores = Alquilador::all();
        return response()->json(/*['alquiladores' =>*/ $alquiladores);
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
        $alquilador = Alquilador::create($request->all());
        return response()->json(['alquilador'=>$alquilador]);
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
        $alquilador = Alquilador::find($id);
        $alquilador->producto;
        return response()->json(['alquilador'=>$alquilador]);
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
        $alquilador = Alquilador::find($id);
        $alquilador->update($request->all());
        return result()->json(['alquilador' => $alquilador]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    /*public function destroy($id)
    {
        //
        $alquilador = Alquilador::find($id);
        $alquilador->delete();
        return response()->json(['alquilador' => $alquilador]);
    }*/

    public function destroy($id)
    {
        // Buscar al alquilador
        $alquilador = Alquilador::find($id);
        
        if (!$alquilador) {
            return response()->json(['error' => 'Alquilador no encontrado'], 404);
        }
        
        // Verificar y eliminar los productos asociados
        if ($alquilador->producto()->count() > 0) {
            foreach ($alquilador->producto as $producto) {
                $producto->delete();
            }
        }
        
        // Eliminar el alquilador
        $alquilador->delete();
        return response()->json(['message' => 'Alquilador eliminado correctamente']);
    }
    
    /*public function addProducto($id, $producto_id) {
        $alquilador = Alquilador::find($id);
        $alquilador->Productos()->attach($producto_id);
        return response()->json(['alquilador' => $alquilador]);
    }

    public function delProducto($id, $producto_id) {
        $alquilador = Alquilador::find($id);
        $alquilador->productos()->deteach($producto_id);
        return response()->json(['alquilador' => $alquilador]);
    } */
    
}
