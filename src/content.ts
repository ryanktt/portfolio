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
		"EngagED is a SaaS platform that hundreds of organizations use to sell and run their own online courses. I joined when the team was small and helped build the API from scratch, including the core of it: courses, classes and lessons. I was the only backend developer for a good while and have worked on most of it by now, but payments are what I know best.",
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
		'Course management, from classes, chapters and lessons to copying whole courses in one go',
		'Checkout with card, Pix and bank slip, protected by CAPTCHA and 3D Secure',
		'Split payouts and affiliate sales across organizations',
		'Moving live payments to a new version of the gateway API',
		'An enrollment pipeline on AWS SQS that keeps access and progress up to date',
		'Certificates with custom templates, hundreds of thousands issued so far',
		'Access policies that let each organization decide what its admins can do',
		'Push notifications for chosen groups of app users',
		'Integrations with tax invoicing and marketing tools',
		'Parts of the admin panel in Vue',
	],
};

export const about = {
	lead: "I'm a software engineer from Piraquara, Brazil. I believe that by working together we can bring our ideas to life.",
	paragraphs: [
		"One thing I can say confidently about myself is that I'm resilient and good at overcoming challenges. And this is not just me saying it, it's my past experiences. Getting through so many complex problems since I became a programmer made me realize I'm capable of way more than I previously thought, and it helped me become the person and professional I am today.",
		"I'm passionate about learning and creating new things, and about writing clean, readable code that's easy to maintain and still fast. My first language was Python, which I learned on YouTube, and I haven't stopped learning since. Sharing knowledge means a lot to me, and I appreciate feedback and constructive criticism from fellow programmers.",
	],
	hobbies: [
		"When I'm not coding, I enjoy music, watching series and anime, and gaming. On weekends, my main hobbies are hiking and biking, while taking pictures of everything along the way. I really enjoy being out in nature. To me, it feels freeing and calming.",
		"I'm just an amateur, but I'm a big fan of photography. There's something about capturing a good time in high definition that feels good. Perhaps it's because I like the nostalgia of looking at the pictures later. Here are some I've taken:",
	],
};
