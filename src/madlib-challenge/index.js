// TODO: Import prompt-sync and madlib.js

const prompt = require('prompt-sync')();



// TODO: Move the madlib function to its own file: madlib.js

const madlib = require('./madlib.js');

// TODO: Replace the hardcoded values with prompt calls
const main = () => {
  const profession = prompt('Choose a profession: ');
  const name = prompt('Choose a name: ');
  const verb = prompt('Choose a verb: ');
  const pet = prompt('Choose a pet: ');

  const storyContinuesResponse = prompt('Choose whether the story continues. Y or N: ');
  const storyContinues = storyContinuesResponse.toUpperCase() === 'Y';

  const story = madlib(profession, name, verb, pet, storyContinues);
  console.log(story);
};

main();
