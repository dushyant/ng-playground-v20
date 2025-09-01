import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PocContainer } from './poc-container';

describe('PocContainer', () => {
  let component: PocContainer;
  let fixture: ComponentFixture<PocContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PocContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
