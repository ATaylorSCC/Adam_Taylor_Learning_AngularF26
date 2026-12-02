import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SavedPokemon } from './saved-pokemon';

describe('SavedPokemon', () => {
  let component: SavedPokemon;
  let fixture: ComponentFixture<SavedPokemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavedPokemon],
    }).compileComponents();

    fixture = TestBed.createComponent(SavedPokemon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
