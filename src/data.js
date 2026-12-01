//text data
export const profile = {
  name: 'Govher Sapardurdyyeva',
  firstName: 'Govher',
  lastName: 'Sapardurdyyeva',
  logo: 'Govher S.',
  eyebrow: '< Hello World, I am',
  rippleText:
    "They don't recognise that humanity, developing by a historical living process, will become at last a normal society, but they believe that a social system that has come out of some mathematical brain is going to organise all humanity at once and make it just and sinless in an instant, quicker than any living process! That's why they instinctively dislike history, 'nothing but ugliness and stupidity in it,' and they explain it all as stupidity! That's why they so dislike the *living* process of life; they don't want a *living soul*! The *living* soul demands life, the soul won't obey the rules of mechanics, the soul is an object of suspicion, the soul is retrograde! But what they want though it smells of death and can be made of india-rubber, at least is not alive, has no will, is servile and won't revolt! And it comes in the end to their reducing everything to the building of walls and the planning of rooms and passages in a phalanstery! The phalanstery is ready, indeed, but your human nature is not ready for the phalanstery—it wants life, it hasn't completed its vital process, it's too soon for the graveyard! You can't skip over nature by logic. Logic presupposes three possibilities, but there are millions! Cut away a million, and reduce it all to the question of comfort! That's the easiest solution of the problem! It's seductively clear and you mustn't think about it. That's the great thing, you mustn't think! The whole secret of life in two pages of print!",
  about: [
    "I'm a computer science senior at South Dakota State University (May 2027) focused on applying AI to healthcare - especially training models that interpret images.",
    'My background in architecture and 3D design shapes how I build software. I care about how things look and feel.',
    "On campus I've been a Resident Assistant since 2023, and I led the Housing Program team through the 2026 summer camp season. Watching students lean on AI tools every day shaped how I think about building AI responsibly.",
  ],
  facts: [
    { label: 'Based in', value: 'Brookings, South Dakota' },
    { label: 'Studying', value: 'B.S. Computer Science, SDSU' },
    { label: 'Graduating', value: 'May 2027' },
    { label: 'Focus', value: 'Computer vision for medical imaging' },
    { label: 'Languages', value: 'English, Russian, Turkmen, Turkish, some German' },
  ],
  toolbox: [
    'Java',
    'JavaScript',
    'Python',
    'C#',
    'C',
    'C++',
    'SQL',
    'React',
    'Vite',
    'JavaFX',
    'Django',
    '.NET',
    'Flutter',
    'PyTorch',
    'TensorFlow',
    'Git',
    'Docker',
    'Unity',
    'Figma',
    'AutoCAD',
  ],
};

export const menuItems = [
  { label: 'Home', ariaLabel: 'Go to the top of the page', link: '#home' },
  { label: 'About', ariaLabel: 'Read about me', link: '#about' },
  { label: 'Projects', ariaLabel: 'See my projects', link: '#projects' },
  { label: 'Experience', ariaLabel: 'See my experience', link: '#experience' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '#contact' },
];

export const socials = [
  { label: 'GitHub', link: 'https://github.com/govher-s' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/govher-sapardurdyyeva-701a96201/' },
];

export const projects = [
  {
    title: 'Radar algorithm for sprayer boom height control',
    period: 'Aug 2026 to May 2027',
    kind: 'Senior design team project for Company CNH (Raven Industries)',
    status: 'In progress',
    description:
      'Training Deep Learning Algorithms that turn radar data into real-time canopy and ground distances, and benchmark them against the classical CFAR algorithms at a matched false-alarm rate.',
    tags: ['Neural networks', 'Radar', 'CI/CD', 'CFAR'],
  },
  {
    title: 'JaGuard',
    period: 'Sep 2025 - May 2026',
    kind: 'Cloud-based breach monitoring platform, team project',
    status: null,
    link: 'https://github.com/govher-s/se305-project-repo',
    description:
      'Developed the frontend in React, Vite, and JavaScript, building dashboards for monitoring breach data. Contributed to the C# backend and its integration with the React frontend. Conceptualized the product and designed the UI in Figma and Adobe Illustrator, including logo, naming, and platform theme',
    tags: ['React', 'Vite', 'JavaScript', 'C#'],
  },
  /*
  {
    title: 'Kisa',
    period: 'Sep 2026 to present',
    kind: 'Desktop weekly planner, solo project',
    status: 'In progress',
    description:
      'A desktop app for Linux and Windows that schedules tasks up to a week ahead, flags priority tasks and sends due-date reminders. I am designing and building it on my own.',
    tags: ['Java', 'JavaFX'],
  },*/
  {
    title: 'manGO',
    period: 'Jan 2026 - May 2026',
    kind: 'Campus scooter and bike rental app, team project',
    status: null,
    description: 'Designed the Android UI and UX in Figma and Adobe Illustrator, and developed the app in Flutter.',
    tags: ['Flutter', 'Dart', 'Figma', 'Illustrator'],
  },
  {
    title: 'Deep learning classification on ultrasound imaging',
    period: 'Jan 2026 - May 2026',
    kind: 'Ovarian condition classification',
    status: null,
    link: `${import.meta.env.BASE_URL}FinalReport_LocalMinima-1.pdf`,
    description:
      'Preprocessed ultrasound image datasets and built supervised and semi-supervised deep learning models, comparing them with standard evaluation metrics.',
    tags: ['Python', 'Deep learning', 'Semi-supervised'],
  },
];

export const experience = [
  {
    role: 'Housing Program Team Lead',
    org: 'SDSU Housing and Residential Life',
    period: 'Apr 2026 - Aug 2026',
    detail:
      'Led a team of 6 Housing Program Assistants, built staff schedules and coordinated residential logistics across 20 to 25 summer camps.',
  },
  {
    role: 'Resident Assistant',
    org: 'SDSU Housing and Residential Life',
    period: 'Aug 2023 - present',
    detail: 'A primary resource and mentor for residents on personal, academic and social issues.',
  },
  {
    role: 'Esports Desk Attendant',
    org: 'Miller Wellness Center, SDSU',
    period: 'Mar 2023 - present',
    detail:
      "Maintain the esports lab's gaming PCs and consoles and troubleshoot hardware, software and network issues in real time. Employee of the Month, March 2026.",
  },
  {
    role: '3D Designer',
    org: 'Yedi Dost Mebel',
    period: 'Jun 2022 - Nov 2022',
    detail: 'Built 3D furniture models in AutoCad/Blender and kept project costs within budget.',
  },
  {
    role: 'Architect Assistant',
    org: 'Inros Lackner & Gap Construction',
    period: 'Oct 2017 - Mar 2020',
    detail: 'Revised technical drawings in AutoCAD and tracked revisions and quantities for an international seaport project.',
  },
];

export const volunteering = [
  {
    role: 'Student Mentor',
    org: 'Technovation Girls',
    period: 'Oct 2021 - Apr 2025, seasonal',
    detail: 'Mentored a team of girls designing and building an app to address a community problem.',
  },
  {
    role: 'Technology Volunteer',
    org: 'School for children with disabilities, Turkmenbashi',
    period: 'Nov 2020 - May 2021',
    detail: 'Designed and led hands-on activities to help children get comfortable with technology.',
  },
];

export const awards = [
  { name: 'Jerome J. Lohr College of Engineering Scholarship', year: '2026' },
  { name: 'Han & Bang Kim Student Employee Award', year: '2024, 2026' },
  { name: 'Top-Up Scholarship, American Councils for International Education', year: '2023 - 2025' },
  { name: 'Jackrabbit Guarantee Scholarship', year: '2023 - present' },
];

export const contact = {
  heading: "Let's talk.",
  text: "I'm looking for internships and research work in software engineering, computer vision and healthcare AI.",
  // Set to null to hide the email address.
  email: 'gs.govher@gmail.com',
};
