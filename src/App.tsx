import { createTheme, MantineProvider, rem } from '@mantine/core';
import '@mantine/core/styles.css';
import 'react-photo-view/dist/react-photo-view.css';
import About from './components/About';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Landing from './components/Landing';
import Skills from './components/Skills';
import './scss/_index.scss';

const theme = createTheme({
	primaryColor: 'blue',
	fontFamily: 'Montserrat, sans-serif',
	fontSizes: {
		xs: rem(13),
		sm: rem(15),
		md: rem(16),
		lg: rem(18),
		xl: rem(21),
	},
});

export default function App() {
	return (
		<MantineProvider defaultColorScheme="auto" theme={theme}>
			<Header />
			<main>
				<Landing />
				<Experience />
				<Skills />
				<About />
				<Contact />
			</main>
			<Footer />
		</MantineProvider>
	);
}
