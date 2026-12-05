export type Lang = 'en' | 'zh';

export const DEFAULT_LANG: Lang = 'en';

const derivationPaper = 'https://openreview.net/forum?id=Z1BIcq3OfW';
const seizurePaper = 'https://doi.org/10.54097/gp3axg67';
const wristbandUtilityModel = 'https://patents.google.com/patent/DE202023107669U1/en';
const eudicRepo = 'https://github.com/JamesWeng0428/eudic-reverse-lookup';
const releaseImpactRepo = 'https://github.com/JamesWeng0428/release-impact-analyzer';

export function homeHref(lang: Lang): string {
	return lang === 'zh' ? '/zh/' : '/';
}

export function sectionHref(lang: Lang, section: string): string {
	return `${homeHref(lang)}#${section}`;
}

// The resume stays English-only in both language roots, matching the supplied document.
const resume = {
	name: 'ZHIHENG(JAmes) WENG',
	phone: '312-536-6979',
	email: 'zweng7@illinois.edu',
	website: 'wengzhiheng.com',
	download: 'Download PDF',
	sections: [
		{
			title: 'EDUCATION',
			items: [
				{
					title: 'University of Illinois at Urbana-Champaign (U Illinois)',
					right: 'Aug 2024 - Dec 2026',
					subtitle: 'Bachelor of Science in Computer Science + Education (Learning Science)',
					subtitleRight: 'GPA: 3.76/4.00',
					notes: [
						{
							text: 'Grainger College of James Scholar Honor · Dean List',
							right: 'Fall 2025 - Present',
						},
					],
					bullets: [],
				},
				{
					title: 'Massachusetts Institute of Technology (MIT)',
					right: 'Summer 2023',
					subtitle: 'Game Lab Summer School',
					subtitleRight: '',
					notes: [
						{
							text: 'Courses: Introduction to Time Series Modeling with Applications in Economics and Public Health',
							right: '',
						},
					],
					bullets: [],
				},
				{
					title: 'Stanford University, Scholar AI4ALL',
					right: 'Summer 2020',
					subtitle: '',
					subtitleRight: '',
					notes: [],
					bullets: [
						{
							text: 'Immersed in AI through lectures, hands-on research projects, and mentoring activities',
							right: '',
						},
						{
							text: 'Engaged in small-group research projects led by graduate students and post-docs in Computer Science and AI',
							right: '',
						},
					],
				},
			],
		},
		{
			title: 'EXPERIENCE',
			items: [
				{
					title: 'Siebel School of computing and Data Science (SSCDS), U Illinois',
					right: 'Champaign, IL',
					subtitle: 'Course Assistant (CS124)',
					subtitleRight: 'Aug 2025 – Aug 2026',
					notes: [],
					bullets: [
						{
							text: 'Guide 300 students through problem decomposition on assignments spanning data structures, algorithms, and programming',
							right: '',
						},
						{
							text: 'Identify and address conceptual gaps through weekly office hours; translate complex technical concepts for diverse learning backgrounds',
							right: '',
						},
					],
				},
				{
					title: 'Shenzhen Smart City Technology Development Group',
					right: 'Shenzhen, China',
					subtitle: 'Software Engineering Intern',
					subtitleRight: 'Summer 2026 – Present',
					notes: [],
					bullets: [
						{
							text: 'Built a patent-pending stress/fatigue crowd model and debug dashboard in C++ on Unreal Engine 5.',
							right: '',
						},
						{
							text: 'Extended the C++ crowd-navigation plugin with doorway flow limits, queue-aware exit costs, and an SFM/FIFO mode switch.',
							right: '',
						},
						{
							text: 'Built headless regression testing for the simulator: fixed-timestep runs, command-line test flags, and a SHA-256 check that proved runs byte-identical (57,754 trajectory rows); cut each round from ~40 to ~5.5 min.',
							right: '',
						},
						{
							text: 'Found latent defects by code audit, e.g. two subsystems writing one speed channel so the model could never change agent speed; shipped the fix behind a flag and verified it with bit-exact regression.',
							right: '',
						},
					],
				},
				{
					title: 'Undergraduate Research Scientific Advancement (URSA)',
					right: 'Champaign, IL',
					subtitle: 'Webmaster/Secretary',
					subtitleRight: 'Fall 2026 - Present',
					notes: [],
					bullets: [
						{
							text: 'Maintain and update the website, and reply emails for questions',
							right: '',
						},
					],
				},
			],
		},
		{
			title: 'RESEARCH',
			items: [
				{
					title: 'Department of Educational Psychology',
					right: 'Champaign, IL',
					subtitle:
						'Undergraduate Researcher -- Effect of College education on Social-Emotional Development',
					subtitleRight: 'Spring 2026',
					notes: [],
					bullets: [
						{
							text: 'Contributing to a study examining the causal effect of college education on Social, Emotional, and Behavioral (SEB) skill development across a 30,000-person longitudinal dataset',
							right: '',
						},
						{
							text: 'Supporting research design, data organization, and pipeline setup for Causal Forest modeling (AIPW framework) targeting peer-reviewed publication',
							right: '',
						},
					],
				},
				{
					title: 'Undergraduate Research Scientific Advancement (URSA)',
					right: 'Champaign, IL',
					subtitle:
						'Undergraduate Researcher -- LLM-Based Mathematical Equation Relation Extraction',
					subtitleRight: 'Spring 2026',
					notes: [],
					bullets: [
						{
							text: 'Completed 100+ annotations for a mathematical derivation graph dataset; contributions support model training for LLM-based equation relation extraction',
							right: '',
						},
						{
							text: 'Contributed to annotation methodology and dataset quality assurance',
							right: '',
						},
						{
							text: 'Developed the MIDGARD Voting Ensemble to combine repeated LLM runs and predictions from different extractors, with configurable voting thresholds and per-article vote counts for partial coverage',
							right: '',
						},
					],
				},
			],
		},
		{
			title: 'PUBLICATIONS',
			items: [
				{
					title: 'Mathematical Derivation Graphs: A Relation Extraction Task in STEM Manuscripts',
					right: '',
					subtitle:
						'Vishesh Prasad, Brian Kim, Petr Myagkov, Taarush Goswami, Daniel Thaisz, James Weng, Nickvash Kani',
					subtitleRight: '',
					notes: [
						{ text: 'Submitted to ACL Rolling Review (ACL ARR), May 2026. Long paper.', right: '' },
						{ text: derivationPaper, right: '', href: derivationPaper },
					],
					bullets: [],
				},
			],
		},
		{
			title: 'PROJECTS',
			items: [
				{
					title: 'EuDic Reverse Lookup (Python)',
					right: 'Dec 2026',
					subtitle: 'Independent Developer',
					subtitleRight: '',
					notes: [{ text: 'GitHub', right: '', href: eudicRepo }],
					bullets: [
						{
							text: 'Released an offline app for macOS and Windows that detects bilingual MDX formats and builds a Chinese-to-English index for EuDic from a user’s dictionary folder.',
							right: '',
						},
						{
							text: 'Indexed 154,508 Chinese entries across five dictionaries, verified all 276,459 links to English entries, and passed 106 lookup tests.',
							right: '',
						},
					],
				},
				{
					title: 'OhMyTSS (SWIFT)',
					right: 'Nov 2025 - Present',
					subtitle: 'Co-Founder | Developer',
					subtitleRight: '',
					notes: [],
					bullets: [
						{
							text: 'Integrated Apple HealthKit API to ingest and process wearable workout data in real time, transforming raw sensor streams into readiness and training-load insights with on-device, privacy-first architecture',
							right: '',
						},
						{
							text: 'Diagnose user-reported issues, implement data parsing and validation fixes, and ship stability improvements to active user base',
							right: '',
						},
					],
				},
				{
					title: 'Meeting Minion — AI Meeting Summarizer (Python)',
					right: 'Aug 2025 – Jan 2026',
					subtitle: 'Team Lead & Developer, SSCDS, U Illinois',
					subtitleRight: '',
					notes: [],
					bullets: [
						{
							text: 'Led full lifecycle development of a production backend system with real users: designed architecture, coordinated cross-functional team, and deployed end-to-end transcription and summarization pipeline',
							right: '',
						},
						{
							text: 'Integrated third-party LLM (Ollama) and WhisperX transcription model with SQLite persistence layer; enforced engineering standards via CI/CD, PR reviews, and pytest suite (64+ tests, 100% pass rate)',
							right: '',
						},
					],
				},
				{
					title: 'Seizure Prediction Wristband — Patented Device (C/C++)',
					right: '2022 – 2024',
					subtitle: 'Initiator & Team Lead',
					subtitleRight: '',
					notes: [],
					bullets: [
						{
							text: 'Built end-to-end ML pipeline for real-world medical application: collected and processed heart rate and humidity sensor data, engineered time-series features, and trained a classification model validated via cross-validation to detect pre-seizure patterns on-device',
							right: '',
						},
						{
							text: 'Managed full project lifecycle from hardware prototyping to algorithm deployment; resulted in registered German utility patent (DE 20 2023 107 669) and peer-reviewed publication in Highlights in Science, Engineering & Technology (2023)',
							right: '',
						},
					],
				},
			],
		},
		{
			title: 'ACTIVITIES & AWARDS',
			items: [
				{
					title: 'Contests and Competitions',
					right: '',
					subtitle: '',
					subtitleRight: '',
					notes: [],
					bullets: [
						{
							text: 'American Invitational Mathematics Examination (AIME) — 11/15',
							right: '2023',
						},
						{
							text: 'American Mathematics Competition 12 (AMC 12) — Top 1% (135/150)',
							right: '2022',
						},
						{
							text: 'USA Computing Olympiad (USACO) — Gold Division',
							right: '2021-2022',
						},
					],
				},
			],
		},
	],
} as const;

const favoriteQuotes = [
	"Show up is important.\nWhat's more important is to\nshow up consistently",
	'If there are two paths in front of you, choose the harder one.',
	'Being ready is not a feeling, is a decision.',
	'Be grateful of what you have and be contributing to the others',
];

export const t = {
	en: {
		resume,
		nav: {
			about: 'About',
			work: 'Experience&Project',
			projects: 'Projects',
			writing: 'Journal',
			contact: 'Contact',
			resume: 'Resume',
			openToRoles: 'Open to roles',
			langToggleLabel: '中文',
			skip: 'Skip to content',
			toggleTheme: 'Toggle dark mode',
			openMenu: 'Open menu',
			closeMenu: 'Close menu',
			switchLanguage: 'Switch language',
			langToggleHref: '/zh/',
		},
		hero: {
			quotes: favoriteQuotes,
			quotesTitle: 'My favorite quotes',
			interestLabel: 'My dream',
			portraits: {
				label: 'Photos of James',
				badge: 'Pointing at my name badge in a suit',
				poster: 'A group photo by a poster board',
				friends: 'Five people standing together in front of a counter',
			},
			eyebrow: 'James Weng · CS + Education @ UIUC',
			titleLine1: 'Engineer by craft,',
			titleLine2Em: 'writer by habit.',
			lede: 'I build backend systems and ship reliable software. I also write short essays about growth, responsibility, and the strange business of becoming an adult. Currently open to new roles.',
			researchQuestion:
				'I want to help my family live healthier. Then families around the world, especially those less familiar with digital tools.',
			researchCV: 'Research CV (PDF)',
			ctaPrimary: 'Get in touch',
			ctaSecondary: 'See my work',
			metaBasedInK: 'Based in',
			metaBasedInV: 'Urbana, IL · Shenzhen, CN',
			metaFocusK: 'Focus',
			metaFocusV: 'Backend · Software · Writing',
			metaStatusK: 'Status',
			metaStatusV: 'Open to new roles',
		},
		about: {
			sectionNum: '§ 01 / About',
			sectionTitle: 'A few',
			sectionTitleEm: 'things about me.',
			sideNowK: 'Now',
			sideNowV1: 'See ',
			sideNowLink: 'Work',
			sideNowV2: ' for current research & roles.',
			sideHobbiesK: 'Hobbies',
			sideHobbies: ['Bouldering', 'Cycling', 'Writing'],
			sideLanguagesK: 'Languages',
			sideLanguages: ['English', 'Mandarin'],
			body1Pre: 'A incoming new graduate from UIUC studying ',
			body1Strong: 'Computer Science + Education',
			body1Post: '. I graduate in two and a half years.',
			body2Pre:
				'I am not a nerd. Away from my study session, I love bouldering and I love doing cycling. And my new goal for the next six months is preparing for my ',
			body2Strong: 'first half Ironman in Rockford',
			body2Post: '.',
		},
		hobbies: {
			sectionNum: '§ 03 / Hobbies',
			sectionTitle: 'Off the',
			sectionTitleEm: 'keyboard.',
			boulderTitle: 'Bouldering',
			boulderDescPre: 'These are two videos of me in bouldering. I am an active climber at ',
			boulderGymsLink: 'Urbana Boulders and Boneyard Boulders',
			boulderDescMid: '. If you are interested in Climbing, find me on ',
			boulderIgLink: 'Instagram',
			boulderDescEnd: '!',
			cyclingTitle: 'Cycling',
			previousPhoto: 'Previous cycling photo',
			nextPhoto: 'Next cycling photo',
			cyclingLabel: 'On the road',
			cyclingDescPre: 'I have a GIANT Propel ADV SL. If you love ride too, find me on ',
			cyclingStravaLink: 'Strava',
			cyclingDescEnd: '!',
		},
		experience: {
			sectionNum: '§ 02 / Work',
			sectionTitle: 'Experience',
			more: '{count} more roles',
			benchmark: {
				unit: 'min',
				label: 'Regression testing',
				description:
					'The time for each round of regression tests went from about 40 minutes to 5.5 minutes.',
			},
			items: [
				{
					years: 'Summer 2026 – Present',
					id: 'internship',
					role: 'Software Engineering Intern',
					co: 'Shenzhen Smart City Technology Development Group',
					coNote: '',
					loc: 'Shenzhen, China',
					detail:
						'Built regression tests for a crowd simulator and cut each round from about 40 minutes to 5.5. Used SHA-256 to verify that all 57,754 trajectory rows matched byte for byte across runs.',
					stack: ['C++', 'Unreal Engine 5', 'Regression Testing'],
				},
				{
					years: 'Fall 2026 – Present',
					id: 'ursa-webmaster',
					role: 'URSA Webmaster and Secretary',
					figureCaption: 'Site & inbox',
					co: 'Undergraduate Research Scientific Advancement',
					coNote: 'UIUC',
					loc: 'Champaign, IL',
					detail: 'Maintain the website and respond to inquiries.',
					stack: [],
				},
				{
					years: 'Aug 2025 – Aug 2026',
					id: 'cs124',
					role: 'CS 124 Course Assistant',
					figureCaption: 'Students guided',
					co: 'Siebel School of Computing and Data Science',
					coNote: 'UIUC',
					loc: 'Champaign, IL',
					detail:
						'Guide 300 students through problem decomposition on assignments spanning data structures, algorithms, and programming.',
					stack: [],
				},
				{
					years: 'Spring 2026',
					id: 'ursa-mentee',
					role: 'URSA Research Mentee',
					figureCaption: 'Ensemble voting',
					co: 'University of Illinois Urbana-Champaign',
					coNote: 'Mentor: Vishesh Vidya Prasad',
					loc: 'Urbana, IL',
					detail:
						'Contributed annotations to the Mathematical Derivation Graphs Dataset and developed the MIDGARD Voting Ensemble, combining repeated LLM runs and predictions from different extractors with configurable voting thresholds. Paper submitted to ACL ARR (May 2026).',
					stack: ['Python', 'arXiv', 'Graph Annotation', 'Research'],
				},
				{
					years: 'Spring 2026',
					id: 'seb-research',
					role: 'Research Assistant',
					figureCaption: 'Longitudinal data',
					co: "Prof. Chris Napolitano's Lab",
					coNote: 'UIUC · SEB',
					loc: 'Urbana, IL',
					detail:
						"Working on Social-Emotional-Behavioral (SEB) skills research. Contributing software tooling and data infrastructure that supports the group's studies.",
					stack: ['Python', 'Data', 'Education Research'],
				},
				{
					years: '2024 — Now',
					id: 'cs-education',
					role: 'B.S. Computer Science + Education',
					figureCaption: 'CS + learning science',
					co: 'University of Illinois Urbana-Champaign',
					coNote: 'Undergraduate',
					loc: 'Urbana, IL',
					detail:
						'Coursework across systems (CS 225, CS 340, CS 374) and learning science. Interested in the seam between software engineering and how people actually learn.',
					stack: ['C++', 'Python', 'Algorithms', 'Learning Science'],
				},
			],
		},
		projects: {
			sectionNum: '§ 04 / Projects',
			sectionTitle: 'Projects',
			more: '{count} more projects',
			datasetLabel: 'Dataset excerpt',
			graphDescription: 'Annotated equations 1, 2, 4, 5 and 7 from dataset article 0903.0173.',
			fieldDescription:
				'Power Ruler showing live power, average and maximum power and the power zone.',
			github: 'GitHub',
			connectIQ: 'Garmin Connect IQ',
			items: [
				{
					id: 'eudic-reverse-lookup',
					title: 'EuDic Reverse Lookup',
					figureCaption: 'One search, three English words',
					year: 'Dec 2026',
					url: eudicRepo,
					desc: 'When I look up 被子, how do I choose between quilt, duvet, and comforter? I built a reverse index for EuDic so I can compare the options and click a word to open it in my English dictionaries.',
					tags: ['Python', 'Information retrieval', 'MDX format detection'],
					resources: [
						{ label: 'Download for macOS and Windows', href: eudicRepo + '/releases/latest' },
						{
							label: 'v1.1 test results · 154,508 Chinese entries',
							href: eudicRepo + '#coverage-and-tests',
						},
					],
				},
				{
					id: 'release-impact',
					title: 'Release Impact Analyzer',
					figureCaption: 'Reviews by version',
					year: 'Fall 2026',
					url: releaseImpactRepo,
					desc: 'I built a tool to search Garmin Connect App Store reviews and compare connectivity complaints across app versions.',
					tags: ['CS 410', 'C++', 'Python', 'BM25'],
				},
				{
					id: 'power-ruler',
					title: 'Power Ruler',
					figureCaption: 'Position within Z2',
					year: '2026',
					url: 'https://apps.garmin.com/apps/784bc8be-3076-4d78-8fe9-d5f7f9b8cafc',
					desc: 'A power data field for Garmin Edge 1050. Current, average and maximum power sit alongside the power zone, with LOW / HIGH showing which half of the zone you’re in.',
					tags: ['Garmin Connect IQ', 'Monkey C', 'Cycling'],
				},
				{
					id: 'heart-rate-ruler',
					title: 'Heart Rate Ruler',
					figureCaption: 'Heart rate zones',
					year: '2026',
					url: 'https://apps.garmin.com/apps/89d38d53-09d5-4c4c-a5b1-54ca7344c5ff',
					desc: 'A heart rate data field for Garmin Edge 1050. Current, average and maximum heart rate sit alongside the heart rate zone, with a marker showing your position within it.',
					tags: ['Garmin Connect IQ', 'Monkey C', 'Cycling'],
				},
				{
					id: 'spray',
					title: 'Spray',
					figureCaption: 'Climbing beta',
					year: '2026 — Now',
					url: 'https://spray.cruxbeta.dev/',
					desc: 'Maintainer of a bouldering web platform providing comprehensive climbing beta, route information, and community-driven content for climbers.',
					tags: ['Web', 'Climbing'],
				},
				{
					id: 'question-everything',
					title: 'Question Everything',
					figureCaption: 'Lessons in two tracks',
					year: '2026 — Now',
					url: 'https://huitiwen.cn/',
					desc: 'A bilingual (English / 中文) curriculum that teaches children critical thinking — motivated by the rise of AI. When answers are cheap and instant, the valuable skill is no longer getting an answer but judging answers and reasoning independently. Two tracks, 24 lessons, plus an assessment, a facilitator hub, and a self-paced course site.',
					tags: ['Education', 'Bilingual', 'Curriculum', 'Web'],
				},
				{
					id: 'photo-nutrition',
					title: 'Photo → Nutrition',
					figureCaption: 'Nutrients per 100 g',
					year: '2026',
					url: null as string | null,
					desc: "Qwen-VL estimates what's on the plate and how much it weighs; USDA FoodData Central supplies the per-100g macros. Multiply, sum, report. Every provider speaks the OpenAI chat-completions format, so switching is a config change, not a code change.",
					tags: ['Python', 'Qwen-VL', 'Vision', 'Swift'],
				},
				{
					id: 'shenxiang',
					title: '深巷 (shenxiang)',
					figureCaption: '5 clusters · 17 adapters',
					year: '2026 — Now',
					url: null as string | null,
					desc: 'A local MCP server that gives Claude access to sources public search indexes cover badly: Chinese-language platforms, vertical forums, and community discussion. Seventeen adapters across five clusters, with the verification workflow measured rather than assumed — and the tool descriptions themselves put under measurement by running real models against them.',
					tags: ['Python', 'MCP', 'FastMCP', 'Search'],
				},
				{
					id: 'health-knowledge',
					title: '我独自升级',
					figureCaption: 'PMID / DOI',
					year: '2026 — Now',
					url: null as string | null,
					desc: 'A personal health knowledge base. Not intuition, not influencers, not "I heard that" — a decision system traceable back to the primary literature. Every conclusion carries an evidence grade and a source (PMID / DOI); every line of every protocol links back to the evidence file it rests on. A claim with no source does not go in.',
					tags: ['Health', 'Evidence-based', 'Knowledge Base'],
				},
				{
					id: 'ohmytss',
					title: 'OhMyTSS',
					figureCaption: 'On-device training load',
					year: '2025 — Now',
					url: 'https://github.com/GodisinHisHeaven/ohMyTss/tree/main',
					desc: 'iOS app built in Swift that integrates HealthKit to transform wearable workout data into readiness and training-load insights, using an on-device, privacy-first architecture.',
					tags: ['Swift', 'iOS', 'HealthKit'],
				},
				{
					id: 'meeting-minion',
					title: 'Meeting Minion',
					figureCaption: 'Audio to notes',
					year: '2025 — 2026',
					url: 'https://github.com/JamesWeng0428/Meeting-Minion',
					desc: 'End-to-end AI web app for automated meeting transcription and summarization. Led a cross-functional team; integrated WhisperX, Ollama LLM, Streamlit UI, and SQLite. 64+ pytest tests at 100% pass rate.',
					tags: ['Python', 'WhisperX', 'LLM', 'Streamlit'],
				},
				{
					id: 'ai-news-reporter',
					title: 'AI News Reporter',
					figureCaption: 'Telegram digest',
					year: '2025 — Now',
					url: 'https://github.com/JamesWeng0428/AI-news-reporter',
					desc: 'Personal AI agent that fetches news and YouTube video summaries and delivers them via Telegram on a cron schedule. Runs a local Ollama LLM for privacy; supports natural-language config through the bot.',
					tags: ['Python', 'Ollama', 'Telegram', 'Automation'],
				},
				{
					id: 'seizure-bracelet',
					title: 'Seizure Prediction Bracelet',
					figureCaption: 'Wearable sensor alert',
					year: '2022 — 2024',
					url: null as string | null,
					desc: 'Wearable seizure-prediction device built for my brother, combining advanced sensors and ML to analyze real-time biometric data and deliver timely alerts.',
					tags: ['C++', 'Machine Learning', 'Embedded Systems'],
					resources: [
						{ label: 'Related paper', href: seizurePaper },
						{ label: 'German utility model', href: wristbandUtilityModel },
					],
				},
				{
					id: 'derivation-graph-builder',
					title: 'Derivation Graph Builder',
					year: 'My contribution · Spring 2026',
					url: 'https://github.com/MLPgroup/Derivation-Tree',
					desc: 'Contributed annotations to the Mathematical Derivation Graphs Dataset and developed the MIDGARD Voting Ensemble, combining repeated LLM runs and predictions from different extractors with configurable voting thresholds. Paper submitted to ACL ARR (May 2026).',
					tags: ['Python', 'NLP', 'Research'],
					resources: [{ label: 'Paper · Submitted to ACL ARR (May 2026)', href: derivationPaper }],
				},
			],
		},
		writing: {
			sectionNum: '§ 05 / Writing',
			sectionTitle: 'Journal',
			minSuffix: 'min',
		},
		contact: {
			sectionNum: '§ 06 / Contact',
			sectionTitle: "Let's",
			sectionTitleEm: 'talk.',
			items: [
				{ k: 'Email', v: 'Wengzhiheng1@outlook.com', href: 'mailto:Wengzhiheng1@outlook.com' },
				{ k: 'GitHub', v: 'JamesWeng0428', href: 'https://github.com/JamesWeng0428' },
				{ k: 'LinkedIn', v: 'in/JamesWeng0428', href: 'https://www.linkedin.com/in/JamesWeng0428' },
				{ k: 'Instagram', v: '@jamesweng0428', href: 'https://www.instagram.com/jamesweng0428/' },
				{ k: 'Strava', v: 'James Weng', href: 'https://www.strava.com/athletes/124960807' },
				{ k: 'Resume', v: 'Download PDF', href: '/resume.pdf' },
			],
			footerLoc: 'Urbana, IL',
		},
		footer: {
			tagline: 'I build useful things, write what I learn, and stay human in the process.',
			pagesHeading: 'Pages',
			home: 'Home',
			projects: 'Projects',
			journals: 'Journal',
			resume: 'Resume',
			connectHeading: 'Connect',
			rights: 'All rights reserved.',
		},
		site: {
			title: 'James Weng',
			description: 'Personal website and blog.',
		},
	},
	zh: {
		resume,
		nav: {
			about: '关于',
			work: '经历与项目',
			projects: '项目',
			writing: '随笔',
			contact: '联系',
			resume: '简历',
			openToRoles: '在找新机会',
			langToggleLabel: 'EN',
			skip: '跳到正文',
			toggleTheme: '切换深色模式',
			openMenu: '打开菜单',
			closeMenu: '关闭菜单',
			switchLanguage: '切换语言',
			langToggleHref: '/',
		},
		hero: {
			quotes: favoriteQuotes,
			quotesTitle: '我喜欢的句子',
			interestLabel: '我的愿望',
			portraits: {
				label: 'James 的照片',
				badge: '穿着西装，指着自己的胸牌',
				poster: '在海报旁的合照',
				friends: '五人在柜台前的合照',
			},
			eyebrow: 'James Weng · 伊利诺伊大学香槟分校 · 计算机科学 + 教育',
			titleLine1: '工程是手艺,',
			titleLine2Em: '写作是习惯。',
			lede: '我写后端,做能跑得住的软件;也写点短文,聊聊成长、责任,还有"长大成人"这件有点奇怪的事。目前在找新机会。',
			researchQuestion:
				'我想先帮自己的家人把身体照顾好。以后，我也想帮世界各地的家庭做到这一点，尤其是那些不太熟悉数字工具的家庭。',
			researchCV: '研究简历（英文 PDF）',
			ctaPrimary: '联系我',
			ctaSecondary: '看看我做过什么',
			metaBasedInK: '所在地',
			metaBasedInV: '美国伊利诺伊州 厄巴纳 · 中国深圳',
			metaFocusK: '关注方向',
			metaFocusV: '后端 · 软件 · 写作',
			metaStatusK: '状态',
			metaStatusV: '在找新机会',
		},
		about: {
			sectionNum: '§ 01 / 关于',
			sectionTitle: '关于我的',
			sectionTitleEm: '几件事。',
			sideNowK: '近况',
			sideNowV1: '去 ',
			sideNowLink: '经历',
			sideNowV2: ' 看我现在在做的研究和工作。',
			sideHobbiesK: '爱好',
			sideHobbies: ['抱石', '骑行', '写作'],
			sideLanguagesK: '语言',
			sideLanguages: ['英语', '中文'],
			body1Pre: '我在 UIUC 读',
			body1Strong: '计算机科学 + 教育',
			body1Post: '，马上就要毕业了。本科一共读了两年半。',
			body2Pre:
				'我可不是书呆子。不学习的时候，我喜欢抱石，也喜欢骑车。接下来半年的新目标是准备我的',
			body2Strong: '第一场半程铁人三项',
			body2Post: '，比赛在 Rockford。',
		},
		hobbies: {
			sectionNum: '§ 03 / 爱好',
			sectionTitle: '下了键盘',
			sectionTitleEm: '之后。',
			boulderTitle: '抱石',
			boulderDescPre: '这是我抱石的两段视频。平时主要在 ',
			boulderGymsLink: 'Urbana Boulders 和 Boneyard Boulders',
			boulderDescMid: ' 爬。要是你也玩攀岩,可以在 ',
			boulderIgLink: 'Instagram',
			boulderDescEnd: ' 上找到我!',
			cyclingTitle: '骑行',
			previousPhoto: '上一张骑行照片',
			nextPhoto: '下一张骑行照片',
			cyclingLabel: '上路',
			cyclingDescPre: '我有一辆 GIANT Propel ADV SL。你要是也骑,欢迎来 ',
			cyclingStravaLink: 'Strava',
			cyclingDescEnd: ' 上找我!',
		},
		experience: {
			sectionNum: '§ 02 / 经历',
			sectionTitle: '经历',
			more: '另外 {count} 段经历',
			benchmark: {
				unit: '分钟',
				label: '回归测试',
				description: '每轮回归测试从约 40 分钟缩短到 5.5 分钟。',
			},
			items: [
				{
					years: '2026 年夏 – 至今',
					id: 'internship',
					role: '软件工程实习生',
					co: '深圳市智慧城市科技发展集团有限公司',
					coNote: '',
					loc: '中国深圳',
					detail:
						'给人群模拟器写了回归测试，每轮从约 40 分钟缩短到 5.5 分钟。用 SHA-256 核对重复运行的结果，确认 57,754 行轨迹数据逐字节一致。',
					stack: ['C++', 'Unreal Engine 5', '回归测试'],
				},
				{
					years: '2026 年秋 – 至今',
					id: 'ursa-webmaster',
					role: 'URSA 网站管理员兼秘书',
					figureCaption: '网站与来信',
					co: 'Undergraduate Research Scientific Advancement',
					coNote: 'UIUC',
					loc: '美国伊利诺伊州 香槟',
					detail: '维护网站，回复大家发来的咨询邮件。',
					stack: [],
				},
				{
					years: '2025 年 8 月 – 2026 年 8 月',
					id: 'cs124',
					role: 'CS 124 课程助教',
					figureCaption: '辅导过的学生',
					co: 'Siebel 计算与数据科学学院',
					coNote: 'UIUC',
					loc: '美国伊利诺伊州 香槟',
					detail: '帮助 300 名学生把作业里的问题拆成小步骤，内容涵盖数据结构、算法和编程。',
					stack: [],
				},
				{
					years: '2026 年春',
					id: 'ursa-mentee',
					role: 'URSA 科研学员',
					figureCaption: '集成投票',
					co: '伊利诺伊大学香槟分校',
					coNote: '导师:Vishesh Vidya Prasad',
					loc: '美国伊利诺伊州 厄巴纳',
					detail:
						'参与 Mathematical Derivation Graphs Dataset 的标注，负责 MIDGARD Voting Ensemble：用可调的投票阈值，整合同一模型多次运行和不同抽取算法的预测。论文已投稿 ACL ARR（2026 年 5 月）。',
					stack: ['Python', 'arXiv', '图标注', '科研'],
				},
				{
					years: '2026 年春',
					id: 'seb-research',
					role: '科研助理',
					figureCaption: '纵向研究数据',
					co: 'Chris Napolitano 教授课题组',
					coNote: 'UIUC · SEB',
					loc: '美国伊利诺伊州 厄巴纳',
					detail: '做社会—情感—行为(SEB)能力方向的研究,给课题组搭软件工具和数据基础设施。',
					stack: ['Python', '数据', '教育研究'],
				},
				{
					years: '2024 — 至今',
					id: 'cs-education',
					role: '计算机科学 + 教育 本科在读',
					figureCaption: '计算机与学习科学',
					co: '伊利诺伊大学香槟分校',
					coNote: '本科',
					loc: '美国伊利诺伊州 厄巴纳',
					detail:
						'修过系统方向的课(CS 225、CS 340、CS 374),也修学习科学。我比较关心软件工程和"人到底是怎么学的"这两件事的接缝。',
					stack: ['C++', 'Python', '算法', '学习科学'],
				},
			],
		},
		projects: {
			sectionNum: '§ 04 / 项目',
			sectionTitle: '项目',
			more: '另外 {count} 个项目',
			datasetLabel: '数据集节选',
			graphDescription: '来自数据集中文章 0903.0173 的方程 1、2、4、5 和 7 的标注关系。',
			fieldDescription: 'Power Ruler 显示当前功率、平均和最大功率以及功率区间。',
			github: 'GitHub',
			connectIQ: 'Garmin Connect IQ',
			items: [
				{
					id: 'eudic-reverse-lookup',
					title: '欧路词典 · 中文反查',
					figureCaption: '从「被子」查到三个英文词',
					year: '2026 年 12 月',
					url: eudicRepo,
					desc: '我想查「被子」用英语怎么说，也想知道什么时候用 quilt、duvet 或 comforter。我给欧路做了个小工具，搜中文就能看到几种说法，点哪个就进哪个英文词条。',
					tags: ['Python', '信息检索', 'MDX 词库格式识别'],
					resources: [
						{ label: '下载 macOS 和 Windows 版', href: eudicRepo + '/releases/latest' },
						{ label: 'v1.1 实测 · 154,508 个中文入口', href: eudicRepo + '#coverage-and-tests' },
					],
				},
				{
					id: 'release-impact',
					title: 'Release Impact Analyzer',
					figureCaption: '按版本比较评论',
					year: '2026 年秋',
					url: releaseImpactRepo,
					desc: '我做了一个工具，可以搜索 Garmin Connect 在 App Store 上的评论，比较不同版本里用户反馈的连接问题。',
					tags: ['CS 410', 'C++', 'Python', 'BM25'],
				},
				{
					id: 'power-ruler',
					title: 'Power Ruler',
					figureCaption: '功率在 Z2 中的位置',
					year: '2026',
					url: 'https://apps.garmin.com/apps/784bc8be-3076-4d78-8fe9-d5f7f9b8cafc',
					desc: '给 Garmin Edge 1050 做的功率数据栏。当前功率、平均值、最大值和功率区间放在一起，用 LOW / HIGH 标出在区间里的位置。',
					tags: ['Garmin Connect IQ', 'Monkey C', '骑行'],
				},
				{
					id: 'heart-rate-ruler',
					title: 'Heart Rate Ruler',
					figureCaption: '心率区间',
					year: '2026',
					url: 'https://apps.garmin.com/apps/89d38d53-09d5-4c4c-a5b1-54ca7344c5ff',
					desc: '给 Garmin Edge 1050 做的心率数据栏。当前心率、平均值、最大值和心率区间放在一起，用标记显示在区间里的位置。',
					tags: ['Garmin Connect IQ', 'Monkey C', '骑行'],
				},
				{
					id: 'spray',
					title: 'Spray',
					figureCaption: '抱石走法',
					year: '2026 — 至今',
					url: 'https://spray.cruxbeta.dev/',
					desc: '我在维护一个抱石社区网站,汇集攀岩 beta、线路信息和大家共建的内容。',
					tags: ['Web', '攀岩'],
				},
				{
					id: 'question-everything',
					title: '会提问的人',
					figureCaption: '两条路线的总课数',
					year: '2026 — 至今',
					url: 'https://huitiwen.cn/',
					desc: '一套中英双语的儿童批判性思维课程,起因是 AI 的崛起。当答案变得又便宜又即时,值钱的能力就不再是拿到答案,而是判断答案、自己把道理想明白。两条线、24 节课,外加测评、教师端和一个自学课程站。',
					tags: ['教育', '双语', '课程', 'Web'],
				},
				{
					id: 'photo-nutrition',
					title: 'Photo → Nutrition',
					figureCaption: '每 100 克营养成分',
					year: '2026',
					url: null as string | null,
					desc: 'Qwen-VL 估计盘子里是什么、有多重,USDA FoodData Central 提供每 100 克的营养成分。相乘、求和、给结果。所有 provider 都说 OpenAI chat-completions 那套格式,所以换模型是改配置,不是改代码。',
					tags: ['Python', 'Qwen-VL', '视觉', 'Swift'],
				},
				{
					id: 'shenxiang',
					title: '深巷 (shenxiang)',
					figureCaption: '5 个集群 · 17 个适配器',
					year: '2026 — 至今',
					url: null as string | null,
					desc: '一个本地 MCP server,让 Claude 能读到公开搜索引擎覆盖很差的东西:中文平台、垂直论坛、社区讨论。五个 cluster 下十七个 adapter,验证流程是量出来的而不是拍脑袋的 —— 连工具描述本身也拿真实模型跑过测量。',
					tags: ['Python', 'MCP', 'FastMCP', '搜索'],
				},
				{
					id: 'health-knowledge',
					title: '我独自升级',
					figureCaption: 'PMID / DOI',
					year: '2026 — 至今',
					url: null as string | null,
					desc: '个人健康知识库。不靠直觉、不靠自媒体、不靠"听说",而是建立一个可追溯到原始文献的决策系统。每一条结论都标注证据等级和原始出处(PMID / DOI),每一份方案的每一行都必须链接回它依据的证据文件。没有出处的说法,不进这个库。',
					tags: ['健康', '循证', '知识库'],
				},
				{
					id: 'ohmytss',
					title: 'OhMyTSS',
					figureCaption: '本机计算训练负荷',
					year: '2025 — 至今',
					url: 'https://github.com/GodisinHisHeaven/ohMyTss/tree/main',
					desc: '用 Swift 写的 iOS 应用,接 HealthKit,把手表上的运动数据算成当天的身体状态和训练负荷;数据全在本地,不上云。',
					tags: ['Swift', 'iOS', 'HealthKit'],
				},
				{
					id: 'meeting-minion',
					title: 'Meeting Minion',
					figureCaption: '录音转纪要',
					year: '2025 — 2026',
					url: 'https://github.com/JamesWeng0428/Meeting-Minion',
					desc: '一个端到端的 AI 网页应用,自动转写会议、生成纪要。我带了个跨职能小团队,把 WhisperX、Ollama LLM、Streamlit、SQLite 拼到一起。写了 64+ 个 pytest,全过。',
					tags: ['Python', 'WhisperX', 'LLM', 'Streamlit'],
				},
				{
					id: 'ai-news-reporter',
					title: 'AI News Reporter',
					figureCaption: 'Telegram 摘要',
					year: '2025 — 至今',
					url: 'https://github.com/JamesWeng0428/AI-news-reporter',
					desc: '自己用的 AI 小助手:定时抓新闻和 YouTube 视频摘要,从 Telegram 推给我。本地跑 Ollama LLM,顺便把隐私照顾了;在 Bot 里说人话就能改配置。',
					tags: ['Python', 'Ollama', 'Telegram', '自动化'],
				},
				{
					id: 'seizure-bracelet',
					title: '癫痫预测手环',
					figureCaption: '手环传感预警',
					year: '2022 — 2024',
					url: null as string | null,
					desc: '给我哥做的一个可穿戴癫痫预测设备。综合多种传感器和机器学习,实时读生理信号,在发作之前提个醒。',
					tags: ['C++', '机器学习', '嵌入式系统'],
					resources: [
						{ label: '相关论文', href: seizurePaper },
						{ label: '德国实用新型', href: wristbandUtilityModel },
					],
				},
				{
					id: 'derivation-graph-builder',
					title: 'Derivation Graph Builder',
					year: '我参与的时间 · 2026 年春',
					url: 'https://github.com/MLPgroup/Derivation-Tree',
					desc: '参与 Mathematical Derivation Graphs Dataset 的标注，负责 MIDGARD Voting Ensemble：用可调的投票阈值，整合同一模型多次运行和不同抽取算法的预测。论文已投稿 ACL ARR（2026 年 5 月）。',
					tags: ['Python', 'NLP', '科研'],
					resources: [{ label: '论文 · 已投稿 ACL ARR（2026 年 5 月）', href: derivationPaper }],
				},
			],
		},
		writing: {
			sectionNum: '§ 05 / 随笔',
			sectionTitle: '随笔',
			minSuffix: '分钟',
		},
		contact: {
			sectionNum: '§ 06 / 联系',
			sectionTitle: '来',
			sectionTitleEm: '聊聊。',
			items: [
				{ k: '邮箱', v: 'Wengzhiheng1@outlook.com', href: 'mailto:Wengzhiheng1@outlook.com' },
				{ k: 'GitHub', v: 'JamesWeng0428', href: 'https://github.com/JamesWeng0428' },
				{ k: '领英', v: 'in/JamesWeng0428', href: 'https://www.linkedin.com/in/JamesWeng0428' },
				{ k: 'Instagram', v: '@jamesweng0428', href: 'https://www.instagram.com/jamesweng0428/' },
				{ k: 'Strava', v: 'James Weng', href: 'https://www.strava.com/athletes/124960807' },
				{ k: '简历', v: '下载 PDF', href: '/resume.pdf' },
			],
			footerLoc: '美国伊利诺伊州 厄巴纳',
		},
		footer: {
			tagline: '做点有用的东西,把学到的写下来,过程中别忘了自己也是个人。',
			pagesHeading: '页面',
			home: '首页',
			projects: '项目',
			journals: '随笔',
			resume: '简历',
			connectHeading: '联系',
			rights: '版权所有。',
		},
		site: {
			title: 'James Weng',
			description: '个人网站与博客。',
		},
	},
} as const;

/* Every character that renders in --font-display on /zh/.
   BaseHead feeds this to the Google Fonts `text=` parameter so the Chinese
   routes fetch one small subset of Noto Serif SC instead of the ~390KB of
   frequency-bucket subsets the API ships by default. Derived from the
   dictionary rather than hand-copied, so editing existing copy keeps it in
   sync — but putting a NEW zh string into a display-face slot (hero headline,
   section heading, hobby/role/project title) means adding it to this list too,
   or those glyphs quietly fall back to the system serif mid-heading. */
export const ZH_DISPLAY_TEXT: string = (() => {
	const z = t.zh;
	const sections = [z.about, z.hobbies, z.experience, z.projects, z.writing, z.contact];
	const parts: string[] = [
		z.hero.titleLine1,
		z.hero.titleLine2Em,
		...sections.flatMap((s) => [s.sectionTitle, 'sectionTitleEm' in s ? s.sectionTitleEm : '']),
		z.hobbies.boulderTitle,
		z.hobbies.cyclingTitle,
		...z.experience.items.map((i) => i.role),
		...z.projects.items.map((p) => p.title),
		// About's drop cap is the first character of the first paragraph, and it
		// renders in the display face too. It happens to also appear in a heading
		// today; don't rely on that.
		z.about.body1Pre.charAt(0),
	];
	// Han only — Instrument Serif sits ahead of Noto in --font-display, so the
	// Latin in these same strings never reaches the CJK face.
	// Sorted so the request URL is stable across builds and stays cacheable.
	const han = [...parts.join('')].filter((ch) => /\p{Script=Han}/u.test(ch));
	return [...new Set(han)].sort().join('');
})();
