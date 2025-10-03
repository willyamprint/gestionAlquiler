<?php
// se importan los controladores //
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\ProductoController;
use App\Http\Controllers\API\AlquiladorController;
use App\Http\Controllers\API\ClienteController;
use App\Http\Controllers\API\PedidoController;
use App\Http\Controllers\API\LoginApiController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/


Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});


Route::post('login', [LoginApiController::class, 'login']);
Route::post('registrar', [LoginApiController::class, 'registro']);



// la linea de abajo sirve para la autenticacion para acceder a la informacion, la ruta que se encuentre fuera de esta, es visible para cualquier usuario //

Route::middleware('auth:api')->group(function() {
    Route::get('logout', [LoginApiController::class, 'logout']);

    
    Route::apiResource('cliente', ClienteController::class);

    //Route::apiResource('producto', ProductoController::class);// sacamos la api de los productos fuera del middleware 
    Route::apiResource('producto', ProductoController::class);
    Route::get('producto/addPedido/{id}/{pedido_id}', [ProductoController::class, 'addPedido']);
    Route::delete('producto/delPedido/{id}/{pedido_id}', [ProductoController::class, 'delPedido']);

    Route::apiResource('alquilador', AlquiladorController::class);

    Route::apiResource('pedido', PedidoController::class);

    Route::get('pedido/addProducto/{id}/{producto_id}', [PedidoController::class, 'addProducto']);
    Route::delete('pedido/delProducto/{id}/{producto_id}', [PedidoController::class, 'delProducto']);
    Route::get('pedido/getProductosDisponibles/{id}', [PedidoController::class, 'getProductosDisponibles']);

    Route::get('pedido/finalizarPedido/{id}', [PedidoController::class, 'finalizarPedido']); // agragamos la ruta del controlador //

    Route::get('productos/pedidoConProducto',[ProductoController::class, 'pedidoConProducto']);
    Route::get('pedido/getPedidosByAlquilador/{alquilador_id}', [PedidoController::class, 'getPedidosByAlquilador']);

    Route::post('producto/restriccionProducto/{producto_id}', [ProductoController::class, 'restriccionProducto']);

    Route::post('producto/cambiarEstadoProducto/{producto_id}', [ProductoController::class, 'cambiarEstadoProducto']);

});






