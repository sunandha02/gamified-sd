
export type Question = {
  question: string;
  options: string[];
  correctAnswer: string;
};

export type Quiz = {
  id: string;
  title: string;
  questions: Question[];
  timeLimit: number; // in seconds
};

export const quizzes: Quiz[] = [
  {
    id: 'renewable-energy',
    title: 'Renewable Energy Quiz',
    timeLimit: 90,
    questions: [
      {
        question: 'Which is NOT a renewable energy source?',
        options: ['Solar', 'Wind', 'Coal', 'Hydropower'],
        correctAnswer: 'Coal',
      },
      {
        question: 'What device converts sunlight into electricity?',
        options: ['Solar heater', 'Solar panel', 'Wind turbine', 'Battery'],
        correctAnswer: 'Solar panel',
      },
      {
        question: 'Which renewable energy uses moving air?',
        options: ['Biomass', 'Wind', 'Geothermal', 'Nuclear'],
        correctAnswer: 'Wind',
      },
    ],
  },
  {
    id: 'ocean-conservation',
    title: 'Ocean Conservation Quiz',
    timeLimit: 90,
    questions: [
      {
        question: 'What is the main cause of ocean plastic pollution?',
        options: ['Overfishing', 'Oil spills', 'Improper waste disposal', 'Coral bleaching'],
        correctAnswer: 'Improper waste disposal',
      },
      {
        question: 'Which marine animal is most affected by plastic bags?',
        options: ['Dolphins', 'Sea turtles', 'Sharks', 'Whales'],
        correctAnswer: 'Sea turtles',
      },
      {
        question: 'What does "marine protected area" mean?',
        options: ['Area where fishing is banned', 'Area for boating only', 'Coastal cities', 'Ship building zones'],
        correctAnswer: 'Area where fishing is banned',
      },
    ],
  },
  {
    id: 'forest-ecosystems',
    title: 'Forest Ecosystem Quiz',
    timeLimit: 90,
    questions: [
      {
        question: 'What do forests provide?',
        options: ['Oxygen', 'Habitat', 'Carbon storage', 'All of the above'],
        correctAnswer: 'All of the above',
      },
      {
        question: 'Which is a threat to forests?',
        options: ['Tree planting', 'Deforestation', 'Eco-tourism', 'Wildlife protection'],
        correctAnswer: 'Deforestation',
      },
      {
        question: 'Which forest is the largest in the world?',
        options: ['Congo', 'Amazon', 'Boreal', 'Sundarbans'],
        correctAnswer: 'Amazon',
      },
    ],
  },
   {
    id: 'climate-change',
    title: 'Climate Change Quiz',
    timeLimit: 90,
    questions: [
      {
        question: 'What gas causes most global warming?',
        options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'],
        correctAnswer: 'Carbon dioxide',
      },
      {
        question: 'Which is an effect of climate change?',
        options: ['Stable weather', 'Rising sea levels', 'Fewer storms', 'More forests'],
        correctAnswer: 'Rising sea levels',
      },
      {
        question: 'What can reduce climate change?',
        options: ['Burning more coal', 'Planting trees', 'Cutting forests', 'Using more plastic'],
        correctAnswer: 'Planting trees',
      },
    ],
  },
];
