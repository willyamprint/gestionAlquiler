import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedidoConProductoComponent } from './pedido-con-producto.component';

describe('PedidoConProductoComponent', () => {
  let component: PedidoConProductoComponent;
  let fixture: ComponentFixture<PedidoConProductoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PedidoConProductoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PedidoConProductoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
