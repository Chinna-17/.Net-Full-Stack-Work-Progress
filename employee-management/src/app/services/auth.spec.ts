import { TestBed } from '@angular/core/testing';
import { auth } from './auth';

describe('Auth', () => {
  let service: auth;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(auth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
}); 
