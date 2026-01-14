import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndyearComponent } from './endyear.component';

describe('EndyearComponent', () => {
  let component: EndyearComponent;
  let fixture: ComponentFixture<EndyearComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EndyearComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EndyearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
