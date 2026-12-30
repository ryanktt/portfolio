import { Notification } from '@mantine/core';

export interface IAlert {
	type: 'ERROR' | 'SUCCESS';
	title: string;
	message: string;
}

export default function Alert({ alert, onClose }: { alert: IAlert; onClose: () => void }) {
	return (
		<Notification
			radius="md"
			color={alert.type === 'SUCCESS' ? 'green' : 'pink'}
			role="alert"
			withBorder
			title={alert.title}
			onClose={onClose}
			closeButtonProps={{ 'aria-label': 'Close message' }}
		>
			{alert.message}
		</Notification>
	);
}
