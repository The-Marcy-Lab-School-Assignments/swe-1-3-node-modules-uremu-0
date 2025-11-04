// TODO: Import prompt-sync and madlib.js

const prompt = require('prompt-sync')();



// TODO: Move the madlib function to its own file: madlib.js

const madlib = require('./madlib.js');

// TODO: Replace the hardcoded values with prompt calls
const main = () => {
  const profession = 'Wizard';
  const name = 'Harry';
  const verb = 'magic spells';
  const pet = 'owl';

  const storyContinuesResponse = prompt('Choose whether the story continues. Y or N: ');
  const storyContinues = storyContinuesResponse.trim().toUpperCase() === 'Y';

  madlib(profession, name, verb, pet, storyContinues);
};

main();
