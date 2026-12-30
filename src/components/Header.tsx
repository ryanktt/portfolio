import { Box, Container } from '@mantine/core';
import { IconMenu2, IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import ModeSwitcher from './UI/ModeSwitcher';

const navLinks = [
	{ path: '#experience', label: 'Experience' },
	{ path: '#skills', label: 'Skills' },
	{ path: '#about', label: 'About' },
	{ path: '#contact', label: 'Contact' },
];

export default function Header() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [hidden, setHidden] = useState(false);

	// Hides the header when scrolling down and brings it back when scrolling up
	useEffect(() => {
		let last = window.scrollY;
		const onScroll = () => {
			const current = window.scrollY;
			setHidden(current > last && current > 80);
			if (current > last) setMenuOpen(false);
			last = current;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<Box component="header" className={`header ${hidden ? 'hidden' : ''}`}>
			<Container className="header-container">
				<a href="#home" className="brand">
					<img src="./logo.svg" alt="" width={30} height={30} />
					Ryan Kayro
				</a>
				<nav className={menuOpen ? 'open' : ''} onClick={() => setMenuOpen(false)}>
					{navLinks.map(({ label, path }) => (
						<a key={label} href={path}>
							{label}
						</a>
					))}
				</nav>
				<div className="header-buttons">
					<ModeSwitcher />
					<button
						type="button"
						className="burger"
						aria-label={menuOpen ? 'Close menu' : 'Open menu'}
						aria-expanded={menuOpen}
						onClick={() => setMenuOpen(!menuOpen)}
					>
						{menuOpen ? <IconX size={26} /> : <IconMenu2 size={26} />}
					</button>
				</div>
			</Container>
		</Box>
	);
}
