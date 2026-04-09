import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportModel } from './report.model';

describe('ReportModel', () => {
  let component: ReportModel;
  let fixture: ComponentFixture<ReportModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportModel],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportModel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
