import { Box, Container, Text } from '@mantine/core';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import meMobile from '../../assets/gallery/me-mobile.webp';
import me from '../../assets/gallery/me.webp';
import { about } from '../content';
import Reveal from './UI/Reveal';
import SectionTitle from './UI/SectionTitle';

const photos = import.meta.glob<string>('../../assets/gallery/*.webp', { eager: true, import: 'default' });
const gallery = [
	{ name: 'lookahead', alt: 'A stream running through dense forest' },
	{ name: 'bigfly', alt: 'A black and red moth on a green leaf' },
	{ name: 'lake', alt: 'A marsh reflecting the sky between trees' },
	{ name: 'joana', alt: 'A ladybug climbing a hairy stem' },
	{ name: 'mountain', alt: 'A green mountain under a low cloud' },
	{ name: 'tree', alt: 'A tall tree with pale branches against the sky' },
	{ name: 'lookup', alt: 'Looking up through the treetops' },
	{ name: 'eye', alt: 'Close-up of an eye in warm light' },
].map(({ name, alt }) => ({
	alt,
	full: photos[`../../assets/gallery/${name}.webp`],
	thumb: photos[`../../assets/gallery/${name}-thumb.webp`],
}));

export default function About() {
	return (
		<Box id="about" component="section" className="about section">
			<Container>
				<SectionTitle title="About me" />
				<div className="about-grid">
					<Reveal className="portrait">
						<picture>
							<source media="(max-width: 48em)" srcSet={meMobile} />
							<img src={me} alt="Ryan on a hilltop, with forest and mountains behind" loading="lazy" />
						</picture>
					</Reveal>
					<Reveal delay={100} className="about-text">
						<Text size="xl">{about.lead}</Text>
						{about.paragraphs.map((text) => (
							<Text key={text}>{text}</Text>
						))}
					</Reveal>
				</div>
				<Reveal className="hobbies">
					{about.hobbies.map((text) => (
						<Text key={text}>{text}</Text>
					))}
				</Reveal>
				<PhotoProvider speed={() => 300} maskOpacity={0.95}>
					<div className="gallery">
						{gallery.map(({ alt, full, thumb }) => (
							<PhotoView key={thumb} src={full}>
								<button type="button" aria-label={`Open photo: ${alt}`}>
									<img src={thumb} alt={alt} loading="lazy" width={560} height={560} />
								</button>
							</PhotoView>
						))}
					</div>
				</PhotoProvider>
			</Container>
		</Box>
	);
}
