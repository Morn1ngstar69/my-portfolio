export const profile = {
  name: 'Sadman Bin Rashid',
  role: 'AI Researcher · Data Science · Creative Development',
  location: 'Dhaka, Bangladesh',
  email: 'rson367@gmail.com',
  phone: '+880 19955-97471',
  intro: 'I turn complex questions into practical systems, research and experiences.',
  about: 'Computer Science and Engineering graduate from Ahsanullah University of Science and Technology (AUST), working across data science, machine learning, natural language processing, computer vision and software development. I enjoy moving between research and implementation: understanding a problem, testing ideas against evidence and building something useful from the result. Alongside technology, my experience in brand communications has strengthened how I think about people, collaboration and the way ideas are presented.',
  links: {
    github: 'https://github.com/Morn1ngstar69',
    linkedin: 'https://www.linkedin.com/in/sadman-bin-rashid-681952243/',
    facebook: 'https://www.facebook.com/Morningstar.471',
    email: 'mailto:rson367@gmail.com',
    paper: 'https://aclanthology.org/2026.winlp-main.8/'
  },
  heroImage: `${import.meta.env.BASE_URL}images/sadman-portfolio-portrait.png`
};

export const collaborators = [
  { name: 'JTI', website: 'https://www.jti.com/en/our-company/where-we-operate/bangladesh', context: 'Brand collaboration', logo: `${import.meta.env.BASE_URL}logos/jti.webp`, tone: 'light' },
  { name: 'Akij Group', website: 'https://www.akij.net/', context: 'Brand collaboration', logo: `${import.meta.env.BASE_URL}logos/akij-group.webp`, tone: 'light' },
  { name: 'AUST Career Development Club', website: 'https://austcdc.org/', context: 'Leadership & community', logo: `${import.meta.env.BASE_URL}logos/aust-cdc.webp`, tone: 'dark' },
  { name: 'IEOM Society', website: 'https://www.aust.edu/mpe/ipe/student_organization/ieom', context: 'Batch Ambassador · 6 months', logo: `${import.meta.env.BASE_URL}logos/ieom-society.png`, tone: 'light' },
  { name: 'AQUA Innovations & Co.', website: 'https://aquabd.pro/', context: 'Current workplace', logo: `${import.meta.env.BASE_URL}logos/aqua.webp`, tone: 'light', current: true }
];

export const experience = [
  { role: 'Assistant Manager — Brands and Communications', company: 'AQUA Innovations & Co.', place: 'Dhaka, Bangladesh', period: 'June 2026 — Present', points: ['Support brand development, strategic communication, campaign coordination and organizational initiatives.', 'Coordinate with internal stakeholders on communication planning, execution and business objectives.', 'Contribute to brand-related activities and cross-functional communication.'] },
  { role: 'Operations and IT Intern', company: 'Mashuk Vacation Homes Rental LLC', place: 'Dubai, UAE', period: 'May 2025 — July 2025', points: ['Supported IT and business operations, coordination, documentation and technology-related activities.', 'Assisted with operational problem solving in a remote international work environment.'] }
];

export const education = [
  { school: 'Ahsanullah University of Science and Technology', qualification: 'B.Sc. in Computer Science and Engineering', period: '2022 — 2026' },
  { school: 'Scholars’ School and College', qualification: 'Higher Secondary Certificate · Science', period: '2021' },
  { school: 'Scholars’ School and College', qualification: 'Secondary School Certificate · Science', period: '2019' }
];

export const projects = [
  { number: '01', title: 'NeatNet', category: 'Computer Vision / Research', description: 'A visual scoring system for assessing urban cleanliness from images. Work covered dataset preparation, feature extraction, model development and comparative evaluation.', stack: ['Python', 'XGBoost', 'Deep CNN1D', 'MLP', 'Autoencoder'], repo: '', demo: '', note: 'Runner-up · Undergraduate Research Poster Exhibition 2026, AUST', status: 'Published', visual: 'neatnet' },
  { number: '02', title: 'Classroom ToDo App', category: 'Mobile / Productivity', description: 'A Flutter-based academic productivity application integrating Google Classroom and Drive services with Firebase. Includes OAuth authentication and classroom data retrieval.', stack: ['Flutter', 'Dart', 'Google Classroom API', 'Google Drive API', 'Firebase'], repo: 'https://github.com/Morn1ngstar69/Classroom_ToDo_App', demo: '', status: 'Completed', visual: 'classroom' },
  { number: '03', title: 'Bengali News & Rumor Scraper', category: 'Data Engineering / NLP', description: 'A Python collection pipeline for gathering Bengali news and rumor-related text, organizing extracted content into CSV datasets for downstream NLP analysis.', stack: ['Python', 'Web Scraping', 'CSV', 'NLP'], repo: 'https://github.com/Morn1ngstar69/web_scraping_news', demo: '', status: 'Completed', visual: 'scraper' },
  { number: '04', title: 'Interactive Car Simulation', category: 'Creative Technology / 3D', description: 'An interactive computer graphics experience featuring a car moving along a road with dynamic light projection, built with WebGL and Three.js shaders.', stack: ['JavaScript', 'WebGL', 'Three.js', 'Vertex Shaders'], repo: 'https://github.com/Morn1ngstar69/CG-project-4.2-webgl', demo: '', status: 'Prototype', visual: 'webgl' },
  { number: '05', title: 'Lingua BD', category: 'Mobile / EdTech', description: 'A Bangla-first language learning application built with Flutter for a practical, accessible multilingual learning experience.', stack: ['Flutter', 'Dart', 'Android', 'iOS'], repo: 'https://github.com/Morn1ngstar69/lingua-bd', demo: '', status: 'Active', visual: 'lingua' },
  { number: '06', title: 'AQ HRMS', category: 'Web / Operations', description: 'A human-resource management system for organizational operations, employee workflows and internal process coordination.', stack: ['JavaScript', 'HTML', 'CSS'], repo: 'https://github.com/Morn1ngstar69/aq-hrms', demo: '', status: 'Deployed', visual: 'hrms' },
  { number: '07', title: 'PySpark Employee Network Analysis', category: 'Data / Analytics', description: 'A PySpark-based employee network analysis project exploring organizational relationships and graph-oriented data insights.', stack: ['PySpark', 'Python', 'Jupyter Notebook'], repo: 'https://github.com/Morn1ngstar69/pyspark-employee-network-analysis', demo: '', status: 'Completed', visual: 'spark' }
];

export const publication = {
  title: 'Marker Signal Void: Linguistic Deception Fingerprinting and Transformer Benchmarking on a Domain-Stratified Bangla Rumour Corpus',
  authors: 'Farzana Zahid Manoshi, Sadman Bin Rashid, Israt Jahan Anika, and Md. Rakibul Islam',
  venue: 'Proceedings of the 10th Widening NLP Workshop (WiNLP 2026)',
  details: 'Association for Computational Linguistics · 2026 · pp. 77–86',
  doi: '10.18653/2026.winlp-main.8',
  url: 'https://aclanthology.org/2026.winlp-main.8/',
  abstract: 'Introduces MisInfo-11K, a domain-stratified Bangla rumour corpus, and a framework for studying linguistically motivated markers. The paper benchmarks transformer-based and traditional machine-learning approaches.'
};

export const research = [
  { title: 'NeatNet: A Visual Scoring System for Urban Cleanliness', type: 'Undergraduate thesis', description: 'Computer vision and machine-learning research for image-based urban cleanliness assessment, including model comparison and performance evaluation.', tags: ['Computer Vision', 'Image Processing', 'XGBoost', 'Deep CNN1D', 'Autoencoder'] }
];

export const skills = [
  { label: 'Programming', items: 'Python, Dart, C, C++, JavaScript, HTML' },
  { label: 'Data & Machine Learning', items: 'Data analysis, preprocessing, feature engineering, Scikit-learn, XGBoost, SVM, MLP, Autoencoder' },
  { label: 'NLP & Computer Vision', items: 'BanglaBERT, MuRIL, TF-IDF, text classification, image processing, image classification, deep learning' },
  { label: 'Development & Platforms', items: 'Flutter, MySQL, Firebase Firestore, Google Cloud, APIs, Git, GitHub, WebGL, Three.js' }
];

export const credentials = [
  'Runner-up, Undergraduate Research Poster Exhibition 2026, AUST — NeatNet',
  'Batch Ambassador, IEOM Society AUST Student Chapter',
  'IELTS Academic — Overall Band Score 7.0 (2026)',
  'Coordinator, Sponsorship and Collaborations — AUST Career Development Club (Sep 2024 — May 2025)',
  'Sub Executive — AUST Career Development Club (Mar 2024 — Sep 2024)'
];


export const travels = [
  {
    number: '01',
    country: 'India',
    region: 'Sikkim',
    title: 'Winter at the edge of the border',
    description: 'Reached Zero Point near the Sikkim border and experienced the quiet beauty of winter in the Himalayas. The peaceful landscape and cultural diversity widened my perspective.',
    highlights: ['Sikkim border', 'Zero Point', 'Winter landscapes'],
    mood: 'sikkim',
    stamp: 'HIMALAYAS',
    image: `${import.meta.env.BASE_URL}images/travel-india.jpg`,
    imageAlt: 'Snow-capped peaks in the Himalayas'
  },
  {
    number: '02',
    country: 'Thailand',
    region: 'Bangkok · Krabi · Phi Phi Islands',
    title: 'Tropical coastlines & Maya Bay',
    description: 'Explored the energy of Bangkok, the coastal scenery of Krabi and the Phi Phi Islands. Maya Bay was a standout moment in the trip.',
    highlights: ['Bangkok', 'Krabi', 'Phi Phi Islands', 'Maya Bay'],
    mood: 'thailand',
    stamp: 'ANDAMAN SEA',
    image: `${import.meta.env.BASE_URL}images/travel-thailand.jpg`,
    imageAlt: 'Turquoise water and limestone cliffs at Maya Bay, Thailand'
  },
  {
    number: '03',
    country: 'Malaysia',
    region: 'Langkawi · Kuala Lumpur',
    title: 'Island roads to city heights',
    description: 'Visited Langkawi and Kuala Lumpur, saw the Petronas Towers and added a little speed to the trip with go-karting in Langkawi.',
    highlights: ['Langkawi', 'Petronas Towers', 'Go-karting'],
    mood: 'malaysia',
    stamp: 'TWO WORLDS',
    image: `${import.meta.env.BASE_URL}images/travel-malaysia.jpg`,
    imageAlt: 'The Petronas Towers above the Kuala Lumpur skyline'
  },
  {
    number: '04',
    country: 'Singapore',
    region: 'Marina Bay · Sentosa',
    title: 'A city built for discovery',
    description: 'Visited Gardens by the Bay, Sentosa Island, the Forest Dome, Merlion Bay and Marina Bay.',
    highlights: ['Gardens by the Bay', 'Sentosa Island', 'Forest Dome', 'Merlion Bay', 'Marina Bay'],
    mood: 'singapore',
    stamp: 'CITY / NATURE',
    image: `${import.meta.env.BASE_URL}images/travel-singapore.jpg`,
    imageAlt: 'Marina Bay Sands and Gardens by the Bay at sunset in Singapore'
  },
  {
    number: '05',
    country: 'Philippines',
    region: 'Manila',
    title: 'History in the middle of city life',
    description: 'Experienced the urban energy of Manila and visited Fort Santiago, connecting the modern city with its layered history.',
    highlights: ['Manila', 'Fort Santiago'],
    mood: 'philippines',
    stamp: 'INTRAMUROS',
    image: `${import.meta.env.BASE_URL}images/travel-philippines.jpg`,
    imageAlt: 'A turquoise bay framed by limestone cliffs in the Philippines'
  },
  {
    number: '06',
    country: 'China',
    region: 'Beijing · Shanghai',
    title: 'Ancient walls, future skylines',
    description: 'Visited the Great Wall of China in Beijing and explored Shanghai, including Shanghai Tower, the Bund and a memorable Bund cruise.',
    highlights: ['Great Wall of China', 'Shanghai Tower', 'The Bund', 'Bund cruise'],
    mood: 'china',
    stamp: 'PAST / FUTURE',
    image: `${import.meta.env.BASE_URL}images/travel-china.jpg`,
    imageAlt: 'The Great Wall winding across wooded mountains in China'
  }
];
