import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiveFleetComponent } from './live-fleet.component';

describe('LiveFleetComponent', () => {
  let component: LiveFleetComponent;
  let fixture: ComponentFixture<LiveFleetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveFleetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveFleetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
