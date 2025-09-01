import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PocNavigation } from './poc-navigation';

describe('PocNavigation', () => {
  let component: PocNavigation;
  let fixture: ComponentFixture<PocNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocNavigation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PocNavigation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
