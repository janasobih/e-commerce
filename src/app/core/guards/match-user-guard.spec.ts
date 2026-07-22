import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { matchUserGuard } from './match-user-guard';

describe('matchUserGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => matchUserGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
