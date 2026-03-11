import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaisDetail } from './pais-detail';

describe('PaisDetail', () => {
  let component: PaisDetail;
  let fixture: ComponentFixture<PaisDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaisDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaisDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
