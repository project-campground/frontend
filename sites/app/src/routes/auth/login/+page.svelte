<script
	lang="ts"
	module
>
	import { defineMessages } from '@formatjs/svelte-intl';

	const messages = defineMessages({
		title: {
			id: `app.auth.login.title`,
			defaultMessage: `Sign in`,
			description: `The title for the login page`,
		},
		summary: {
			id: `app.auth.login.summary`,
			defaultMessage: `Sign into your Campground account`,
			description: `The description for the login page`,
		},
		rememberAccount: {
			id: `app.auth.remember`,
			defaultMessage: `Remember your account locally?`,
			description: `Checkbox to remember account of the user in their local account list.`,
		},
		expectedIdentifier: {
			id: `info.handleOrEmail.error`,
			defaultMessage: `Expected an email or a user handle`,
			description: `Error when the submitted identifier is neither an email or a user handle`,
		},
		passwordPlaceholder: {
			id: `info.password.placeholder.login`,
			defaultMessage: `Password here`,
			description: `The placeholder for the password`,
		},
	});
</script>

<script lang="ts">
	import {
		Form,
		CheckField,
		FieldControl,
		FieldError,
		FieldLabel,
		SubmitButton,
		TextField,
		type FormProps,
	} from '@campground/form';
	import { LocaleMessage, getLocale } from '@campground/locale';
	import { Group, Section, Accordion, Alert } from '@campground/ui';
	import { defaultPds } from '#lib/api/api.config.js';
	import { IconWorldFilled, IconXFilled } from '@tabler/icons-svelte';
	import { getAuth } from '#lib/context/auth/context.svelte.js';
	import KnownPdsOptions from '../KnownPdsOptions.svelte';
	import { authMessages } from '../messages.ts';
	import { localeStrings } from '#lib/locale/index.js';

	const locale = getLocale();

	const session = getAuth();

	let error: Error | null = $state(null);

	const onSubmit: FormProps['onSubmit'] = async (fields: Record<string, any>) => {
		const { pds, save, ...details } = fields as {
			identifier: string;
			password: string;
			pds: string;
			save: Array<'confirm'>;
		};
		const saveDetails = save.length > 0;

		return await session
			.login(details, saveDetails, pds)
			.then(() => navigation.navigate('/'))
			.catch((err) => (error = err as Error));
	};

	const queryValues = $derived(new URLSearchParams(window.location.search));
</script>

<svelte:head>
	<title>
		{locale.formatMessage(localeStrings.common.title, {
			title: locale.formatMessage(messages.title),
		})}
	</title>
	<meta
		name="description"
		content={locale.formatMessage(messages.summary)}
	/>
</svelte:head>

<Form {onSubmit}>
	<Section>
		<FieldControl
			key="identifier"
			defaultValue={queryValues.get('identifier') ?? ''}
			required
		>
			<FieldLabel>
				<LocaleMessage {...localeStrings.users.handleOrEmail} />
			</FieldLabel>
			<TextField
				type="email"
				placeholder={`example_user@example.com`}
				format={{
					regex:
						/^([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|([A-Za-z0-9_+-]{3,}[.])+([A-Za-z0-9_+-]{2,}))$/,
					errorMessage: locale.formatMessage(messages.expectedIdentifier) as string,
				}}
			/>
			<FieldError></FieldError>
		</FieldControl>
		<FieldControl
			key="password"
			required
		>
			<FieldLabel>
				<LocaleMessage {...localeStrings.password.password} />
			</FieldLabel>
			<TextField
				type="password"
				placeholder={locale.formatMessage(localeStrings.password.placeholder) as string}
			/>
			<FieldError></FieldError>
		</FieldControl>
		<FieldControl key="save">
			<CheckField.List>
				<CheckField.Item value="confirm">
					{#snippet header()}
						<LocaleMessage {...messages.rememberAccount} />
					{/snippet}
				</CheckField.Item>
			</CheckField.List>
		</FieldControl>
	</Section>
	<Accordion>
		{#snippet header()}
			<LocaleMessage {...localeStrings.users.pds} />
		{/snippet}
		<FieldControl
			key="pds"
			defaultValue={queryValues.get('server') ?? defaultPds.url}
			required
		>
			<TextField
				placeholder={defaultPds.url}
				format={{
					regex: /^(https?[:]\/\/)(localhost[:][0-9]{2,}|([A-Za-z0-9_+-]+[.])+([A-Za-z0-9_+-]{2,}))$/,
					errorMessage: locale.formatMessage(authMessages.expectedPds) as string,
				}}
			>
				{#snippet left()}
					<IconWorldFilled />
				{/snippet}
				{#snippet known()}
					<KnownPdsOptions />
				{/snippet}
			</TextField>
			<FieldError></FieldError>
		</FieldControl>
	</Accordion>
	<Section>
		<Group
			direction="row-reverse"
			directionMobile="column"
		>
			<SubmitButton />
		</Group>
		{#if error}
			<Alert color="danger">
				{#snippet icon()}
					<IconXFilled />
				{/snippet}
				{error}
			</Alert>
		{/if}
	</Section>
</Form>
