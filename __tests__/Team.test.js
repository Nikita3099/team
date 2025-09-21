import Team from '../src/Team';
import Character from '../src/Character';

test('add unique', () => {
  const team = new Team();
  const hero = new Character('Hero');
  team.add(hero);
  expect(team.toArray()).toEqual([hero]);
});

test('add duplicate throws', () => {
  const team = new Team();
  const hero = new Character('Hero');
  team.add(hero);
  expect(() => team.add(hero)).toThrow();
});

test('addAll ignores duplicates', () => {
  const team = new Team();
  const h1 = new Character('A');
  team.addAll(h1, h1);
  expect(team.toArray()).toEqual([h1]);
});
