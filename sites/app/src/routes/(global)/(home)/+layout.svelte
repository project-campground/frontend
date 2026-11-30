<script
	lang="ts"
	module
>
	const messages = defineMessages({
		whatsNew: {
			id: 'app.home.whatsNew',
			defaultMessage: "What''s new?",
			description: 'What is new page on home',
		},
		myCampsites: {
			id: 'app.home.campsites',
			defaultMessage: 'My Campsites',
			description: 'The home page for campsite list',
		},
		socials: {
			id: 'app.home.socials',
			defaultMessage: 'Socials',
			description: 'The home page category for socials',
		},
	});
</script>

<script lang="ts">
	import { Stack, Card, Accordion } from '@campground/ui';
	import type { LayoutProps } from './$types.js';
	import HomeNavbarButton from './HomeNavbarButton.svelte';
	import { LocaleMessage, siteLocale } from '@campground/locale';
	import {
		IconCampfireFilled,
		IconCirclePlusFilled,
		IconCompassFilled,
		IconFlameFilled,
	} from '@tabler/icons-svelte';
	import { defineMessages } from '@formatjs/svelte-intl';
	import { localeStrings } from '#lib/locale/index.js';

	const { children }: LayoutProps = $props();
</script>

<div class="container">
	<Card.Root
		size="xl"
		level="subtle"
		scrollSnap="start"
	>
		<Card.Overflow>
			<div class="side">
				<Stack
					gap={1}
					align="stretch"
				>
					<Accordion
						expanded={true}
						noBackground
					>
						{#snippet header()}
							<LocaleMessage {...messages.socials} />
						{/snippet}
						<HomeNavbarButton
							color="primary"
							href="/"
						>
							<IconFlameFilled />
							<LocaleMessage {...messages.whatsNew} />
						</HomeNavbarButton>
						<HomeNavbarButton href="/discover">
							<IconCompassFilled />
							<LocaleMessage {...siteLocale.discovery} />
						</HomeNavbarButton>
					</Accordion>
					<Accordion
						noBackground
						expanded={true}
					>
						{#snippet header()}
							<LocaleMessage {...siteLocale.campsites} />
						{/snippet}
						<HomeNavbarButton href="/campsites/create">
							<IconCirclePlusFilled />
							<LocaleMessage {...localeStrings.campsites.create} />
						</HomeNavbarButton>
						<HomeNavbarButton href="/campsites">
							<IconCampfireFilled />
							<LocaleMessage {...messages.myCampsites} />
						</HomeNavbarButton>
					</Accordion>
				</Stack>
			</div>
		</Card.Overflow>
	</Card.Root>
	{@render children()}
</div>

<style lang="scss">
	@use '@campground/ui' as *;

	.container {
		display: grid;
		grid-template-rows: 1fr;
		box-sizing: border-box;
		@include mobile-only {
			width: 200vw;
			grid-template-columns: 1fr 1fr;
		}
		@include tablet-only {
			width: 150vw;
			grid-template-columns: 50vw 100vw;
		}
		@include desktop-sm-up {
			padding: 0.5rem;
			gap: 0.5rem;
			grid-template-columns: 20rem 1fr 20rem;
		}
	}
	.side {
		padding: 0.5rem 0.5rem;
	}
</style>
