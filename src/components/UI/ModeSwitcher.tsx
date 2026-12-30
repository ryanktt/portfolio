import { useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import { IconMoon, IconSun } from '@tabler/icons-react';

export default function ModeSwitcher() {
	const { setColorScheme } = useMantineColorScheme();
	const dark = useComputedColorScheme('light') === 'dark';

	return (
		<button
			type="button"
			className="mode-switcher"
			aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
			onClick={() => setColorScheme(dark ? 'light' : 'dark')}
		>
			{dark ? <IconSun size={20} /> : <IconMoon size={20} />}
		</button>
	);
}
