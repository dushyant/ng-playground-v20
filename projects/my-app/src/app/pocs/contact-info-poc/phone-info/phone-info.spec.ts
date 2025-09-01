import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhoneInfo } from './phone-info';

describe('PhoneInfo', () => {
  let component: PhoneInfo;
  let fixture: ComponentFixture<PhoneInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhoneInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhoneInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
