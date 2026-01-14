import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PisofthtmlComponent } from './pisofthtml.component';

describe('PisofthtmlComponent', () => {
  let component: PisofthtmlComponent;
  let fixture: ComponentFixture<PisofthtmlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PisofthtmlComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PisofthtmlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
