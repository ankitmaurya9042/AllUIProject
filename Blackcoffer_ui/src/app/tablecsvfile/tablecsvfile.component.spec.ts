import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablecsvfileComponent } from './tablecsvfile.component';

describe('TablecsvfileComponent', () => {
  let component: TablecsvfileComponent;
  let fixture: ComponentFixture<TablecsvfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TablecsvfileComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablecsvfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
