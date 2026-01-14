import { TestBed } from '@angular/core/testing';

import { HttpServiceAppointmentService } from './http-service-appointment.service';

describe('HttpServiceAppointmentService', () => {
  let service: HttpServiceAppointmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HttpServiceAppointmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
