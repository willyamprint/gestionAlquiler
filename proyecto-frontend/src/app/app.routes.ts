//se importan las rutas que se van a utilizar en el proyecto //
import { Routes } from '@angular/router';
import { IndexComponent } from './producto/index/index.component'; // importada //
import { CreateComponent } from './producto/create/create.component'; // importada //
import { BodyComponent } from './home/body/body.component'; //importada //
import { IndexComponent as PedidoIndex } from './pedido/index/index.component'; //importada //
import { CreateComponent as CreatePedido } from './pedido/create/create.component'; // importada //
import { IndexComponent as ClienteIndex } from './cliente/index/index.component';
import { RegistrarComponent } from './home/registrar/registrar.component';
import { VerComponent } from './pedido/ver/ver.component';
import { AddProductoComponent } from './pedido/add-producto/add-producto.component';
import { PedidoConProductoComponent } from './producto/pedido-con-producto/pedido-con-producto.component';
import { IndexComponent as AlquiladorIndex } from './alquilador/index/index.component';


export const routes: Routes = [
    // define las rutas y componentes que se importaron anteriormente, en el path //
    {path: '', redirectTo: 'home/body', pathMatch:'full'}, //se establece la ruta con la cual rediccionar cuando la solicitud no tenga informacion//
    {path: 'home/body', component: BodyComponent},
    {path:'producto/index', component: IndexComponent}, 
    {path:'producto/create', component: CreateComponent},  
    {path:'pedido/index', component: PedidoIndex},
    {path:'pedido/create', component: CreatePedido},
    {path:'pedido/ver/:id', component: VerComponent},
    {path:'pedido/addProducto/:id', component: AddProductoComponent},
    {path:'cliente/index', component: ClienteIndex},
    {path:'home/registrar', component: RegistrarComponent},
    {path:'pedido/pedidoconproducto', component: PedidoConProductoComponent},
    {path:'alquilador/index', component: AlquiladorIndex}

];
