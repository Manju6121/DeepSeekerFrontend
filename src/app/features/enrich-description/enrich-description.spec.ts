import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrichDescription } from './enrich-description';

describe('EnrichDescription', () => {
  let component: EnrichDescription;
  let fixture: ComponentFixture<EnrichDescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnrichDescription],
    }).compileComponents();

    fixture = TestBed.createComponent(EnrichDescription);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
