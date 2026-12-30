import { Box, Container } from '@mantine/core';
import { IconBrandGithubFilled, IconBrandLinkedinFilled } from '@tabler/icons-react';
import { links } from '../content';

export default function Footer() {
	return (
		<Box component="footer" className="footer">
			<Container className="footer-container">
				<p>© {new Date().getFullYear()} Ryan Kayro</p>
				<div>
					<a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
						<IconBrandGithubFilled size={24} />
					</a>
					<a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
						<IconBrandLinkedinFilled size={24} />
					</a>
				</div>
			</Container>
		</Box>
	);
}
