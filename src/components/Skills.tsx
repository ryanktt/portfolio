import { Box, Container, SimpleGrid, Text, Title } from '@mantine/core';

import apollo from '../../assets/icons/apollo.svg';
import aws from '../../assets/icons/aws.png';
import bugsnag from '../../assets/icons/bugsnag.svg';
import cucumber from '../../assets/icons/cucumber.svg';
import docker from '../../assets/icons/docker.svg';
import elastic from '../../assets/icons/elastic.svg';
import express from '../../assets/icons/expressjs.svg';
import fastify from '../../assets/icons/fastify.svg';
import graphql from '../../assets/icons/graphql.svg';
import java from '../../assets/icons/java.svg';
import javascript from '../../assets/icons/javascript.svg';
import langchain from '../../assets/icons/langchain.svg';
import mcp from '../../assets/icons/modelcontextprotocol.svg';
import mocha from '../../assets/icons/mocha.svg';
import mongodb from '../../assets/icons/mongodb.svg';
import nestjs from '../../assets/icons/nestjs.svg';
import nextjs from '../../assets/icons/nextjs.svg';
import nodejs from '../../assets/icons/nodejs.svg';
import postgresql from '../../assets/icons/postgresql.svg';
import python from '../../assets/icons/python.svg';
import react from '../../assets/icons/react.svg';
import serverless from '../../assets/icons/serverless.svg';
import spring from '../../assets/icons/spring-boot.svg';
import supabase from '../../assets/icons/supabase.svg';
import tailwind from '../../assets/icons/tailwindcss.svg';
import typescript from '../../assets/icons/typescript.svg';
import vue from '../../assets/icons/vue.svg';

import Reveal from './UI/Reveal';
import SectionTitle from './UI/SectionTitle';

interface ISkill {
	label: string;
	icon?: string;
	/** Single-color dark icon that has to turn light in dark mode. */
	mono?: boolean;
}

const groups: { title: string; skills: ISkill[] }[] = [
	{
		title: 'Backend',
		skills: [
			{ label: 'TypeScript', icon: typescript },
			{ label: 'JavaScript', icon: javascript },
			{ label: 'Node.js', icon: nodejs },
			{ label: 'Express', icon: express, mono: true },
			{ label: 'NestJS', icon: nestjs },
			{ label: 'Fastify', icon: fastify, mono: true },
			{ label: 'GraphQL', icon: graphql },
			{ label: 'Apollo Server', icon: apollo, mono: true },
			{ label: 'REST APIs' },
		],
	},
	{
		title: 'Payments',
		skills: [
			{ label: 'Checkout' },
			{ label: 'Subscriptions' },
			{ label: 'Webhooks' },
			{ label: 'Split payouts' },
			{ label: 'Refunds' },
			{ label: '3D Secure' },
			{ label: 'Failure recovery' },
		],
	},
	{
		title: 'Data and cloud',
		skills: [
			{ label: 'MongoDB', icon: mongodb },
			{ label: 'PostgreSQL', icon: postgresql },
			{ label: 'Supabase', icon: supabase },
			{ label: 'AWS SQS, Lambda, S3', icon: aws },
			{ label: 'Serverless', icon: serverless },
			{ label: 'Docker', icon: docker },
		],
	},
	{
		title: 'Frontend',
		skills: [
			{ label: 'Vue', icon: vue },
			{ label: 'React', icon: react },
			{ label: 'Next.js', icon: nextjs, mono: true },
			{ label: 'Tailwind CSS', icon: tailwind },
		],
	},
	{
		title: 'Testing and monitoring',
		skills: [
			{ label: 'Mocha', icon: mocha },
			{ label: 'Cucumber', icon: cucumber },
			{ label: 'Sinon' },
			{ label: 'Bugsnag', icon: bugsnag, mono: true },
			{ label: 'Elastic APM', icon: elastic, mono: true },
		],
	},
	{
		title: 'AI and other languages',
		skills: [
			{ label: 'AI-assisted development' },
			{ label: 'LangChain', icon: langchain, mono: true },
			{ label: 'MCP basics', icon: mcp, mono: true },
			{ label: 'Python', icon: python },
			{ label: 'Java', icon: java },
			{ label: 'Spring Boot', icon: spring },
		],
	},
];

export default function Skills() {
	return (
		<Box id="skills" component="section" className="skills section">
			<Container>
				<SectionTitle title="Skills" description="What I use at work and in my own projects" />
				<SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing="xl" verticalSpacing={40}>
					{groups.map(({ title, skills }, i) => (
						<Reveal key={title} delay={(i % 3) * 80} className="skill-group">
							<Title order={3} size="md" mb="sm">
								{title}
							</Title>
							<ul>
								{skills.map(({ label, icon, mono }) => (
									<li key={label}>
										{icon ? <img src={icon} alt="" className={mono ? 'mono' : undefined} /> : null}
										<Text span size="sm">
											{label}
										</Text>
									</li>
								))}
							</ul>
						</Reveal>
					))}
				</SimpleGrid>
			</Container>
		</Box>
	);
}
