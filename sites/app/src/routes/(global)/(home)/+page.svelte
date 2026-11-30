<script
	lang="ts"
	module
>
	import { localeStrings } from '#lib/locale/index.js';

	import { defineMessages } from '@formatjs/svelte-intl';

	const localeMessages = defineMessages({
		title: { id: `app.home.title`, defaultMessage: `Home`, description: `The title of home page` },
		description: {
			id: `app.home.desc`,
			defaultMessage: `What do you want to do?`,
			description: `The description of home page`,
		},
	});
</script>

<script lang="ts">
	import { getLocale } from '@campground/locale';

	const locale = getLocale();
</script>

<svelte:head>
	<title>
		{locale.formatMessage(localeStrings.common.title, {
			title: locale.formatMessage(localeMessages.title),
		})}
	</title>
	<meta
		name="description"
		content={locale.formatMessage(localeMessages.description)}
	/>
</svelte:head>

<p>Example home</p>
