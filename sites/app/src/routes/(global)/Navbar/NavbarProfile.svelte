<script
	lang="ts"
	module
>
	const localeMessages = defineMessages({
		openProfile: {
			id: `app.nav.you`,
			defaultMessage: `You`,
			description: `Text for screen readers for user's current avatar in the navbar`,
		},
	});
</script>

<script lang="ts">
	import { defaultAvatar } from '#lib/api/api.config.js';
	import { User } from '#lib/components/index.js';
	import { getSession } from '#lib/context/session/context.svelte.js';
	import { localeStrings } from '#lib/locale/index.js';
	import { getLocale, LocaleMessage } from '@campground/locale';
	import {
		getMenuPortal,
		getOutsideClickBoundary,
		Menu,
		MenuPortalInstance,
		TextBlock,
	} from '@campground/ui';
	import { defineMessages } from '@formatjs/svelte-intl';
	import { IconDotsFilled } from '@tabler/icons-svelte';

	let menuInstance: MenuPortalInstance | null = $state(null);

	const menuPortal = getMenuPortal();
	const clickAway = getOutsideClickBoundary();

	const account = getSession();
	const locale = getLocale();

	function toggleMenuInstance(ev: MouseEvent & { currentTarget: HTMLElement }) {
		$clickAway = ev;

		menuInstance = menuPortal.add(profileMenu, ev.currentTarget);
	}

	$effect(() => {
		if (menuInstance && !menuPortal.items.includes(menuInstance)) menuInstance = null;
	});
</script>

{#snippet profileMenu(instance: MenuPortalInstance)}
	<Menu.Root
		{instance}
		placement="bottom-end"
		offset={8}
		w={20}
	>
		<User.CardMenu
			user={{
				did: account.sessionInfo?.did ?? 'did:null',
				handle: account.sessionInfo?.handle ?? 'handle.invalid',
				...(account.profile ?? {}),
			}}
		/>
	</Menu.Root>
{/snippet}

{#if account.sessionInfo}
	<button
		data-open={!!menuInstance}
		onclick={(ev) => (ev.stopPropagation(), toggleMenuInstance(ev))}
		aria-label={locale.formatMessage(localeMessages.openProfile)}
	>
		<User.Avatar
			did={account.sessionInfo!.did}
			src={account.profile?.avatar ?? defaultAvatar}
			alt={locale.formatMessage(localeStrings.users.avatar)}
		/>
		<TextBlock
			breakpoint="mobile"
			flex={1}
			textAlign="left"
		>
			{account.profile?.displayName ?? account.sessionInfo?.did}
		</TextBlock>
		<TextBlock
			breakpoint="mobile"
			level="subtext"
		>
			<IconDotsFilled size="1rem" />
		</TextBlock>
	</button>
{/if}

<style lang="scss">
	@use '@campground/ui' as *;

	button {
		@include button-transform();

		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 2ch;

		font-size: 1rem;
		font-family: var(--font-body);
		outline: none;

		background-color: transparent;
		border: none;
		padding: 0;
		border-radius: 0;
		cursor: pointer;
		position: relative;
	}
</style>
