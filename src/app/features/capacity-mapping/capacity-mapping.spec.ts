import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapacityMapping } from './capacity-mapping';

describe('CapacityMapping', () => {
  let component: CapacityMapping;
  let fixture: ComponentFixture<CapacityMapping>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CapacityMapping],
    }).compileComponents();

    fixture = TestBed.createComponent(CapacityMapping);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
