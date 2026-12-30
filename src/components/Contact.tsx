import { Box, Button, Container, Textarea, TextInput } from '@mantine/core';
import { ChangeEvent, FormEvent, useState } from 'react';
import Alert, { IAlert } from './UI/Alert';
import Reveal from './UI/Reveal';
import SectionTitle from './UI/SectionTitle';

const emptyForm = { name: '', email: '', message: '' };

export default function Contact() {
	const [form, setForm] = useState(emptyForm);
	const [sending, setSending] = useState(false);
	const [alert, setAlert] = useState<IAlert | null>(null);

	const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSending(true);
		setAlert(null);
		try {
			const res = await fetch('https://formspree.io/f/xvoveebe', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify(form),
			});
			if (!res.ok) throw new Error(`Form service answered ${res.status}`);
			setForm(emptyForm);
			setAlert({ type: 'SUCCESS', title: 'Message sent', message: "Thanks for writing. I'll get back to you soon." });
		} catch {
			// The form keeps its text, so nothing has to be typed again
			setAlert({
				type: 'ERROR',
				title: 'Message not sent',
				message: 'Something went wrong. Please try again, or write to me on LinkedIn.',
			});
		} finally {
			setSending(false);
		}
	};

	return (
		<Box id="contact" component="section" className="contact section">
			<Container size="sm">
				<SectionTitle title="Get in touch" description="Got a question or an idea, or just want to say hi? Write to me" />
				<Reveal className="panel">
					<form onSubmit={onSubmit}>
						<TextInput
							size="md"
							required
							label="Name"
							name="name"
							autoComplete="name"
							value={form.name}
							onChange={onChange}
						/>
						<TextInput
							size="md"
							required
							label="Email"
							type="email"
							name="email"
							autoComplete="email"
							value={form.email}
							onChange={onChange}
						/>
						<Textarea
							size="md"
							required
							label="Message"
							name="message"
							autosize
							minRows={4}
							value={form.message}
							onChange={onChange}
						/>
						<Button type="submit" className="button" size="md" radius="md" loading={sending}>
							Send message
						</Button>
						{alert ? <Alert alert={alert} onClose={() => setAlert(null)} /> : null}
					</form>
				</Reveal>
			</Container>
		</Box>
	);
}
