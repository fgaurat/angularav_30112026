import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Parent04 } from './parent-04';

describe('Parent04', () => {
  let component: Parent04;
  let fixture: ComponentFixture<Parent04>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Parent04],
    }).compileComponents();

    fixture = TestBed.createComponent(Parent04);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
