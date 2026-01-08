import Team from './js/Team';

console.log('--- Classic Iterator Demo ---');

const char1 = {
    name: 'Лучник', type: 'Bowman', attack: 40, defence: 10,
};
const char2 = {
    name: 'Маг', type: 'Magician', attack: 20, defence: 40,
};

const team = new Team();
team.add(char1);
team.add(char2);

// Этот цикл сработает, только если вы правильно написали [Symbol.iterator] в Team.js
for (const char of team) {
    console.log(char);
}