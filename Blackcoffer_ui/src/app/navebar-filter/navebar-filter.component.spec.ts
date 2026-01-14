import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavebarFilterComponent } from './navebar-filter.component';

describe('NavebarFilterComponent', () => {
  let component: NavebarFilterComponent;
  let fixture: ComponentFixture<NavebarFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NavebarFilterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavebarFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
