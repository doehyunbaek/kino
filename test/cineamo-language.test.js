import test from 'node:test';
import assert from 'node:assert/strict';
import { isCineamoOriginalVersion } from '../cineamo-language.js';

test('CinemaxX Dune session 27696 is OV even though Cineamo leaves the flag false', () => {
  const showing = { language: 'eng', originalLanguage: 'eng', isOriginalLanguage: false, isDubbed: null };
  assert.equal(isCineamoOriginalVersion(showing, 'cinemaxx'), true);
  assert.equal(isCineamoOriginalVersion({ ...showing, language: 'deu' }, 'cinemaxx'), false);
  assert.equal(isCineamoOriginalVersion({ ...showing, originalLanguage: 'deu', language: 'deu' }, 'cinemaxx'), false);
  assert.equal(isCineamoOriginalVersion({ ...showing, originalLanguage: null }, 'cinemaxx'), false);
  assert.equal(isCineamoOriginalVersion({ ...showing, isDubbed: true }, 'cinemaxx'), false);
  assert.equal(isCineamoOriginalVersion(showing, 'delphi'), false);
});

test('explicit Cineamo OV flags are still honored for subtitled showings', () => {
  const showing = { language: 'deu', originalLanguage: 'eng', isOriginalLanguage: true, isSubtitled: true };
  assert.equal(isCineamoOriginalVersion(showing, 'cinemaxx'), true);
  assert.equal(isCineamoOriginalVersion(showing, 'delphi'), true);
});
