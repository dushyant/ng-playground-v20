import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailInfo } from './email-info';

describe('EmailInfo', () => {
  let component: EmailInfo;
  let fixture: ComponentFixture<EmailInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
