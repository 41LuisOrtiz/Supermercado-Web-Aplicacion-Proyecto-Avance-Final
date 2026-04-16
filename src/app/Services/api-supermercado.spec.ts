import { TestBed } from '@angular/core/testing';

import { ApiSupermercado } from './api-supermercado';

describe('ApiSupermercado', () => {
  let service: ApiSupermercado;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiSupermercado);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
