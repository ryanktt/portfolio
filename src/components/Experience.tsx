import { Box, Container, SimpleGrid, Text, Title } from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';
import engaged from '../../assets/experience/engaged-logo.png';
import { experience } from '../content';
import Reveal from './UI/Reveal';
import SectionTitle from './UI/SectionTitle';

export default function Experience() {
	const { also, alsoTitle, company, intro, period, place, stories, title } = experience;

	return (
		<Box id="experience" component="section" className="experience section">
			<Container>
				<SectionTitle title="Experience" color="white" />

				<Reveal className="panel job">
					<div className="job-head">
						<div>
							<Title order={3} size="xl">
								{title}
							</Title>
							<Text className="muted" size="sm">
								{company} · {period} · {place}
							</Text>
						</div>
						<span className="logo">
							<img src={engaged} alt="EngagED" width={120} />
						</span>
					</div>
					<Text mt="md">{intro}</Text>
				</Reveal>

				<SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mt="lg">
					{stories.map((story, i) => (
						<Reveal key={story.title} delay={(i % 2) * 100} className="panel story">
							<Title order={4} size="lg">
								{story.title}
							</Title>
							<Text className="muted" size="sm">
								{story.problem}
							</Text>
							<Text size="sm">{story.action}</Text>
							<Text size="sm" fw={700} className="result">
								{story.result}
							</Text>
							<ul className="tags">
								{story.tags.map((tag) => (
									<li key={tag}>{tag}</li>
								))}
							</ul>
						</Reveal>
					))}
				</SimpleGrid>

				<Reveal className="panel also">
					<Title order={4} size="lg" mb="md">
						{alsoTitle}
					</Title>
					<ul>
						{also.map((item) => (
							<li key={item}>
								<IconCheck size={18} stroke={2.5} aria-hidden />
								<Text span size="sm">
									{item}
								</Text>
							</li>
						))}
					</ul>
				</Reveal>
			</Container>
		</Box>
	);
}
