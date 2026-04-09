import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssestModel } from './assest.model';

describe('AssestModel', () => {
  let component: AssestModel;
  let fixture: ComponentFixture<AssestModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssestModel],
    }).compileComponents();

    fixture = TestBed.createComponent(AssestModel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
