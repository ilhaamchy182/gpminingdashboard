import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyTopoComponent } from './survey-topo.component';

describe('SurveyTopoComponent', () => {
  let component: SurveyTopoComponent;
  let fixture: ComponentFixture<SurveyTopoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyTopoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurveyTopoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
