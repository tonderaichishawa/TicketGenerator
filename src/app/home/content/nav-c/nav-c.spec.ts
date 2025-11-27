import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavC } from './nav-c';

describe('NavC', () => {
  let component: NavC;
  let fixture: ComponentFixture<NavC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavC);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
