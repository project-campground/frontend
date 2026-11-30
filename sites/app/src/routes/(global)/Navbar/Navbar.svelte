<script
	lang="ts"
	module
>
	const messages = defineMessages({
		home: {
			id: `app.nav.home`,
			defaultMessage: `Home`,
			description: `The home page button in the navbar`,
		},
		emptyCampsiteList: {
			id: 'app.nav.emptyList',
			defaultMessage: 'Join campsites to fill this list!',
			description: 'Link to discover campsites when the campsite list is empty',
		},
	});
</script>

<script lang="ts">
	import { Link, Svg, TextBlock } from '@campground/ui';
	import GlobalNavbarButton from './NavbarButton.svelte';
	import NavbarProfile from './NavbarProfile.svelte';
	import { getSession } from '#lib/context/session/context.svelte.js';
	import { defineMessages } from '@formatjs/svelte-intl';
	import { getLocale, LocaleMessage } from '@campground/locale';
	import NavbarItem from './NavbarItem.svelte';

	const locale = getLocale();
	const account = getSession();
</script>

<div class="container">
	<div class="stack">
		<GlobalNavbarButton
			href="/"
			activeExcept={['/c/', '/profile/']}
			label={locale.formatMessage(messages.home)}
		>
			<TextBlock breakpoint="mobile">
				<LocaleMessage {...messages.home} />
			</TextBlock>
			<Svg.Logo size={2} />
		</GlobalNavbarButton>
	</div>
	<div class="divider"></div>
	<div class="campsites stack">
		{#if !account.navbarItems.length}
			<Link
				color="neutral"
				href="/discover"
			>
				<LocaleMessage {...messages.emptyCampsiteList} />
			</Link>
		{/if}
		{#each account.navbarItems as item (item.id)}
			<NavbarItem {item} />
		{/each}
	</div>
	<div class="divider"></div>
	<div class="stack">
		<NavbarProfile />
	</div>
</div>

<style lang="scss">
	@use '@campground/ui' as *;

	.divider {
		width: calc(100% - 1rem);
		height: 2px;
		margin-inline: 0.5rem;
		background-color: var(--neutral-border);
		@include desktop-sm-up {
			width: 2px;
			height: calc(100% - 1rem);
			margin-block: 0.5rem;
		}
	}
	.container {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		scroll-snap-align: start;
		box-sizing: border-box;

		padding: 1rem;

		gap: 1rem;

		@include desktop-sm-up {
			padding: 0 0.5rem;
			flex-direction: row;
			align-items: center;
		}
	}
	.campsites {
		flex: 1;
		overflow-x: hidden;
		overflow-y: auto;
		@include tablet-up {
			overflow-y: hidden;
			overflow-x: auto;
			align-items: center;
			flex-direction: row;
		}
	}
	.stack {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0.5rem;
		@include desktop-sm-up {
			align-items: center;
			flex-direction: row;
		}
	}
</style>
