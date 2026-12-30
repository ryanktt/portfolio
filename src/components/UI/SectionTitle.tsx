import { Text, Title } from '@mantine/core';

export default function SectionTitle({
	title,
	description,
	color,
}: {
	title: string;
	description?: string;
	color?: string;
}) {
	return (
		<div className="section-title">
			<Title order={2} size={30} c={color}>
				{title}
			</Title>
			{description ? (
				<Text size="lg" c={color} className={color ? undefined : 'muted'}>
					{description}
				</Text>
			) : null}
		</div>
	);
}
