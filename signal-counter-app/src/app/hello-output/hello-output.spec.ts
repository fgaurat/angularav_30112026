import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelloOutput } from './hello-output';

describe('HelloOutput', () => {
  let component: HelloOutput;
  let fixture: ComponentFixture<HelloOutput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloOutput],
    }).compileComponents();

    fixture = TestBed.createComponent(HelloOutput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
