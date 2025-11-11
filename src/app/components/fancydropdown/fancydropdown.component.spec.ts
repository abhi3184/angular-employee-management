import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FancydropdownComponent } from './fancydropdown.component';

describe('FancydropdownComponent', () => {
  let component: FancydropdownComponent;
  let fixture: ComponentFixture<FancydropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FancydropdownComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FancydropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
