import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnvironmentDevelopement } from './environment.developement';

describe('EnvironmentDevelopement', () => {
  let component: EnvironmentDevelopement;
  let fixture: ComponentFixture<EnvironmentDevelopement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnvironmentDevelopement],
    }).compileComponents();

    fixture = TestBed.createComponent(EnvironmentDevelopement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
