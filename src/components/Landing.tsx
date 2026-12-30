import { Box, Button, Container, Text, Title } from '@mantine/core';
import { IconBrandGithubFilled, IconBrandLinkedinFilled, IconFileText } from '@tabler/icons-react';
import resume from '../../assets/CV.pdf';
import { landing, links } from '../content';

export default function Landing() {
	return (
		<Box id="home" component="section" className="landing">
			<Container className="landing-container">
				<Title className="title one">
					Hello, I'm <span className="name">Ryan Kayro</span>
				</Title>
				<Title order={2} className="title two">
					{landing.role}
				</Title>
				<Text className="intro">{landing.intro}</Text>
				<div className="actions">
					<Button component="a" href="#experience" className="button" size="md" radius="md">
						See my work
					</Button>
					<a className="link" href={resume} target="_blank" rel="noopener noreferrer">
						<IconFileText size={22} aria-hidden /> Resume
					</a>
					<a className="link" href={links.github} target="_blank" rel="noopener noreferrer">
						<IconBrandGithubFilled size={22} aria-hidden /> GitHub
					</a>
					<a className="link" href={links.linkedin} target="_blank" rel="noopener noreferrer">
						<IconBrandLinkedinFilled size={22} aria-hidden /> LinkedIn
					</a>
				</div>
			</Container>
		</Box>
	);
}
