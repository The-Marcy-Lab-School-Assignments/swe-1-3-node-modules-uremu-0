const madlib = (profession, name, verb, pet, storyContinues) => {
    let story = `There once was a ${profession} named ${name}.\n`;
    story += `Every day, ${name} would practice ${verb} with their pet ${pet} by their side.\n`;

    if (storyContinues) {
        story += `Suddenly, ${name} discovered a hidden talent that no one knew about, and everything changed!\n`;
    } else {
        story += `${name} continued their days peacefully, always practicing ${verb} with their pet ${pet}.\n`;
    }

    story += 'The end.';

    return story;
};

// Default export
module.exports = madlib;