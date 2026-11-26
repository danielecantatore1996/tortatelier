import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getCakeSubcategories } from '../src/data/cakeCategories.js';

test('le foto delle torte sono assegnate alle sottocategorie riconoscibili', () => {
  assert.deepEqual(getCakeSubcategories('torta-di-compleanno-con-candeline.jpeg'), ['compleanno']);
  assert.deepEqual(getCakeSubcategories('crostata-con-frutta-fresca.jpeg'), ['crostate', 'frutta-fiori']);
  assert.deepEqual(getCakeSubcategories('torta-a-tema-pokemon.jpeg'), ['cake-design']);
  assert.deepEqual(getCakeSubcategories('torta-rettangolare-per-laurea.jpeg'), ['ricorrenze']);
  assert.deepEqual(getCakeSubcategories('torta-bianca-a-tre-piani.jpeg'), ['cake-design']);
  assert.deepEqual(getCakeSubcategories('torta-bianca-senza-altri-dettagli.jpeg'), ['cake-design']);
});
