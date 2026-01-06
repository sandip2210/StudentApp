import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyStudent } from './my-student';

describe('MyStudent', () => {
  let component: MyStudent;
  let fixture: ComponentFixture<MyStudent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyStudent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyStudent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
