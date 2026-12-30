/** All the main text on the page lives here, so it can be changed without touching the components. */

export const links = {
	linkedin: 'https://www.linkedin.com/in/ryan-kayro-6338ab209/',
	github: 'https://github.com/ryanktt',
};

export const landing = {
	role: 'Software Engineer',
	intro:
		"I like hard problems, and learning whatever it takes to solve them. For the last five years I've been helping build an education platform with more than 720,000 students.",
};

export const experience = {
	title: 'Head of Backend',
	company: 'EngagED S.A.',
	period: 'April 2021 - Present',
	place: 'Remote, Brazil',
	intro:
		"EngagED is a platform that hundreds of organizations use to sell and run their own online courses. I joined when the team was small, helped build the API from scratch, and was the only backend developer for a good while. I've worked on most of it by now, but payments are what I know best.",
	stories: [
		{
			title: 'Paid orders that went missing',
			problem:
				'Every now and then, the payment gateway would create an order but answer with an error. The customer had paid, and we had no idea.',
			action:
				'I built a recovery flow that finds those orders, matches them to our records and finishes each one exactly once.',
			result: 'Those orders now recover on their own.',
			tags: ['Node.js', 'MongoDB', 'Payments'],
		},
		{
			title: 'Jobs stepping on each other',
			problem:
				'Two background jobs could work on the same payment or enrollment at the same time and leave duplicates behind.',
			action:
				'I moved them to ordered queues, so each record is handled one step at a time, and added unique indexes so the database refuses duplicates too.',
			result: 'The race conditions and duplicates are gone.',
			tags: ['AWS SQS', 'MongoDB', 'Concurrency'],
		},
		{
			title: 'Subscriptions from scratch',
			problem: 'Organizations wanted to charge for their courses every month, not just once.',
			action:
				'I built the recurring billing: free trials, late payments, vouchers, and changing or canceling a plan halfway through.',
			result: 'Access to a course now follows the payment automatically.',
			tags: ['TypeScript', 'GraphQL', 'Billing'],
		},
		{
			title: 'Reviewing the AI reviewer',
			problem: "We use AI to review our pull requests, and some of what it says sounds right but isn't.",
			action: 'I made a tool that checks each finding against the code and a running copy of the system.',
			result: 'We fix the real problems and skip the false alarms.',
			tags: ['AI', 'Automation', 'Code review'],
		},
	],
	alsoTitle: "Other things I've built there",
	also: [
		'Checkout with card, Pix and bank slip, protected by CAPTCHA and 3D Secure',
		'Split payouts and affiliate sales across organizations',
		'Moving live payments to a new version of the gateway API',
		'An enrollment pipeline on AWS SQS that keeps access and progress up to date',
		'Certificates with custom templates, hundreds of thousands issued so far',
		'Access policies that let each organization decide what its admins can do',
		'Push notifications for chosen groups of app users',
		'Course management, including fast copies of whole courses',
		'Integrations with tax invoicing and marketing tools',
		'Parts of the admin panel in Vue',
	],
};

export const about = {
	lead: "I'm a software engineer from Piraquara, in the south of Brazil, and I've been working remotely for five years.",
	paragraphs: [
		"My first language was Python, which I learned on YouTube, and I haven't stopped learning since. At EngagED I started out picking up everything I could from more experienced colleagues, and later became the only backend developer. Getting through the hard problems showed me I could do a lot more than I thought.",
		"I'm still just as curious. When a language or tool catches my eye, I build something with it. That's how I got into NestJS, Next.js and Java. I also care about writing code that's easy for other people to read, and I'm always happy to get honest feedback on mine.",
	],
	hobbies:
		"I love being out in nature. It's where I feel most free and calm, so on weekends I'm usually hiking or riding my bike with my camera along. I'm only an amateur photographer, but these are some of my favorite shots. The rest of the time it's music, series, anime and games.",
};
