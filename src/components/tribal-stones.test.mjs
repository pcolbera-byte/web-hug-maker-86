import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const source = readFileSync(new URL('./MoedimApp.jsx', import.meta.url), 'utf8');
const start = source.indexOf('const STONES = {');
const end = source.indexOf('// Mapa de acesso rápido por ID', start);
const { STONES, TRIBES, stoneName } = runInNewContext(`${source.slice(start, end)}; ({ STONES, TRIBES, stoneName })`);

const expected = [
  ['Yehudá', 4, 'Esmeralda', 'נֹפֶךְ'],
  ['Yissachar', 9, 'Ametista', 'אַחְלָמָה'],
  ['Zevulun', 10, 'Berilo', 'תַּרְשִׁישׁ'],
  ['Reuven', 1, 'Sárdio', 'אֹדֶם'],
  ['Shimon', 2, 'Topázio', 'פִּטְדָה'],
  ['Gad', 7, 'Jacinto', 'לֶשֶׁם'],
  ['Efraim', 11, 'Ônix', 'שֹׁהַם'],
  ['Menashe', 11, 'Ônix', 'שֹׁהַם'],
  ['Binyamin', 12, 'Jaspe', 'יָשְׁפֵה'],
  ['Dan', 5, 'Safira', 'סַפִּיר'],
  ['Asher', 8, 'Ágata', 'שְׁבוֹ'],
  ['Naftali', 6, 'Diamante', 'יַהֲלֹם'],
];

for (const [name, position, stone, hebrew] of expected) {
  test(`${name} retains its supplied Hoshen stone in every associated month`, () => {
    const tribes = TRIBES.filter(tribe => tribe.tribe === name);
    assert.equal(tribes.length, name === 'Naftali' ? 2 : 1);
    for (const tribe of tribes) {
      assert.equal(tribe.stonePos, position);
      assert.equal(tribe.stone, stone);
      assert.equal(tribe.stoneHeb, hebrew);
      assert.equal(stoneName(tribe, 'pt'), stone);
      assert.equal(stoneName(tribe, 'he'), hebrew);
      assert.equal(STONES[position].row, Math.ceil(position / 3));
    }
  });
}

test('translated names resolve the same stone rather than the old Portuguese value', () => {
  const judah = TRIBES.find(tribe => tribe.tribe === 'Yehudá');
  assert.equal(stoneName(judah, 'en'), 'Emerald');
  assert.equal(stoneName(judah, 'es'), 'Rubí');
  assert.equal(stoneName(judah, 'fr'), 'Escarboucle');
  assert.equal(stoneName(judah, 'de'), 'Rubin');
  assert.equal(stoneName(judah, 'ru'), 'Карбункул');
  assert.equal(stoneName(judah, 'unknown'), 'Esmeralda');
});