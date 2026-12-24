const programs = {
  explorers: {
    description: 'For first-time tinkerers. Playful projects that turn “how does it work?” into “I made it work!”',
    projects: [
      { label: 'A LITTLE SPARK', category: 'ELECTRONICS & DISCOVERY', title: 'Make a lightbulb moment.', description: 'Connect a simple circuit and discover the magic of making an LED glow.', skill: 'Curiosity meets circuits' },
      { label: 'HELLO, LITTLE ROBOT', category: 'BUILDING & ROBOTICS', title: 'Meet your first robot.', description: 'Build a friendly little rover and explore what makes wheels turn.', skill: 'Little builders, big smiles' },
      { label: 'IDEAS INTO ACTION', category: 'CODING & CREATIVITY', title: 'Code a little adventure.', description: "Snap together visual coding blocks to bring a character's story to life.", skill: 'Think it. Code it. Try it.' },
    ],
  },
  makers: {
    description: 'For growing problem-solvers. Connect ideas, experiment with sensors, and build things that respond.',
    projects: [
      { label: 'SENSE SOMETHING NEW', category: 'SENSORS & ELECTRONICS', title: 'A light that thinks.', description: 'Use a light sensor to make a night lamp that switches on when the room gets dark.', skill: 'Sense it. Solve it.' },
      { label: 'READY, SET, ROVER', category: 'ROBOTICS & LOGIC', title: 'Find a way around.', description: 'Build an obstacle-detecting rover and help it navigate a classroom challenge.', skill: 'A new route to discovery' },
      { label: 'A PLAYFUL CHALLENGE', category: 'CODING & GAME DESIGN', title: 'Make your own game.', description: 'Combine loops, conditions, and a little imagination to create a playable game.', skill: 'Level up your logic' },
    ],
  },
  innovators: {
    description: 'For tomorrow’s inventors. Turn real-world problems into thoughtful prototypes, with code and creativity.',
    projects: [
      { label: 'GROW A BIG IDEA', category: 'SMART SYSTEMS & SENSORS', title: 'Help a plant thrive.', description: 'Prototype a soil-moisture monitor and use sensor readings to decide when to water.', skill: 'Real problems. Clever ideas.' },
      { label: 'FOLLOW YOUR CURIOSITY', category: 'PROGRAMMABLE ROBOTICS', title: 'A robot with direction.', description: 'Program a line-following robot, then test and refine how it handles each turn.', skill: 'Build. Test. Make it better.' },
      { label: 'MEET MACHINE LEARNING', category: 'INTRODUCTORY AI & CODING', title: 'Teach a computer to see.', description: 'Explore image classification with everyday objects and discover why training data matters.', skill: 'Understand the ideas behind AI' },
    ],
  },
};

const tabs = [...document.querySelectorAll('[data-program]')];
const panel = document.querySelector('#program-panel');
const projectCards = [...document.querySelectorAll('.project-card')];

function selectProgram(tab) {
  const program = programs[tab.dataset.program];
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', tab.id);
  document.querySelector('#program-description').textContent = program.description;
  projectCards.forEach((card, index) => {
    const project = program.projects[index];
    card.querySelector('.project-label').textContent = project.label;
    card.querySelector('.project-category').textContent = project.category;
    card.querySelector('h3').textContent = project.title;
    card.querySelector('.project-copy > p').textContent = project.description;
    card.querySelector('.skill-tag').textContent = project.skill;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectProgram(tab));
  tab.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    selectProgram(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});
