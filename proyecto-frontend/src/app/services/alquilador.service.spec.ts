import { TestBed } from '@angular/core/testing';

import { AlquiladorService } from './alquilador.service';

describe('AlquiladorService', () => {
  let service: AlquiladorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlquiladorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
