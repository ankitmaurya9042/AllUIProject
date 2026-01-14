import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LikelihoodComponent } from './likelihood.component';

describe('LikelihoodComponent', () => {
  let component: LikelihoodComponent;
  let fixture: ComponentFixture<LikelihoodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LikelihoodComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LikelihoodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
