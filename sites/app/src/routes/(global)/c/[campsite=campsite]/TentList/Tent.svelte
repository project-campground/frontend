<script lang="ts">
	import {
		getMenuPortal,
		rightClickMenu,
		MenuPortalInstance,
		Menu,
		rightClickMenuProps,
		Group,
		Stack,
		Button,
		TextBlock,
		getDragAndDrop,
	} from '@campground/ui';
	import TentListButton from './TentListButton.svelte';
	import {
	IconCaretDownFilled,
		IconCaretRightFilled,
		IconClipboardFilled,
		IconLinkFilled,
		IconSettingsFilled,
		IconTrashFilled,
	} from '@tabler/icons-svelte';
	import { LocaleMessage } from '@campground/locale';
	import { localeStrings } from '#lib/locale/index.js';
	import { TentSettings } from '#lib/components/settings/index.js';
	import { v4 } from 'uuid';
	import { getCampsiteContext } from '../context.svelte.ts';
	import { getPermissions, hasPermission } from '#lib/util/permissions.js';
	import { PermissionFlag, TentType } from '#lib/util/constants.js';
	import { tentUrl } from '#lib/util/url.js';
	import type { TentViewApp } from './types.ts';
	import TentList from './Root.svelte';
	import { ContentMover } from '#lib/components/index.js';

	const {
		tents,
		tent,
		domain,
		immovable,
	}: {
		tents: TentViewApp[];
		tent: TentViewApp;
		domain: string;
		immovable?: boolean;
	} = $props();

	const menuPortal = getMenuPortal();
	const campsiteContext = getCampsiteContext();
	const openBonfire = $derived(campsiteContext.openBonfire!);
	const tentPermissions = $derived(
		campsiteContext.ownerPermissions ?? getPermissions(openBonfire.permissions, tent),
	);
	const descendants = $derived(tents.filter((sub) => sub.parentId === tent.id));

	const isCategory = $derived(tent.type === TentType.Category);
	const canMove = $derived(!immovable && hasPermission(campsiteContext.openBonfire?.tentPermission(tent.id) ?? 0n, PermissionFlag.ManageTents));
	const dragAndDrop = getDragAndDrop();
</script>

{#snippet settings(instance: MenuPortalInstance<'delete'>)}
	<TentSettings
		defaultPage={instance.payload}
		{instance}
		{tent}
	/>
{/snippet}

{#snippet contextMenu(instance: MenuPortalInstance<PointerEvent>)}
	<Menu.Root {...rightClickMenuProps(instance)}>
		<Menu.List>
			<Menu.Group>
				<Menu.Button onclick={() => window.navigator.clipboard.writeText(tent.id)}>
					<IconClipboardFilled />
					<LocaleMessage {...localeStrings.content.copyId} />
				</Menu.Button>
				<Menu.Button
					onclick={() =>
						window.navigator.clipboard.writeText(
							`${window.location.origin}${tentUrl(domain, campsiteContext.campsite!.id, tent.id)}`,
						)}
				>
					<IconLinkFilled />
					<LocaleMessage {...localeStrings.content.copyLink} />
				</Menu.Button>
			</Menu.Group>
			{#if hasPermission(tentPermissions, PermissionFlag.ManageTents)}
				<Menu.Group>
					<Menu.Button onclick={(ev) => menuPortal.add(settings, ev.currentTarget)}>
						<IconSettingsFilled />
						<LocaleMessage {...localeStrings.tents.settings} />
					</Menu.Button>
					<Menu.Button
						color="danger"
						onclick={(ev) => menuPortal.add(settings, ev.currentTarget, v4(), 'delete')}
					>
						<IconTrashFilled />
						<LocaleMessage {...localeStrings.tents.delete} />
					</Menu.Button>
				</Menu.Group>
			{/if}
		</Menu.List>
	</Menu.Root>
{/snippet}

{#snippet tentDisplay()}
	<TentListButton
		{tent}
		{domain}
		{@attach canMove ? dragAndDrop.draggable({ id: tent.id }) : null}
		{@attach canMove ? dragAndDrop.droppable({ id: tent.id, disallow: [tent.id] }) : null}
		{@attach rightClickMenu(menuPortal, contextMenu)}
	/>
{/snippet}

{#if isCategory}
	{let open = $state(true)}
	<Stack gap={0}>
		<Group gap={0.5}>
			<TextBlock flex={1}>
				{@render tentDisplay()}
			</TextBlock>
			<Button
				color="neutral"
				variant="plain"
				padding="equal"
				size="md"
				onclick={() => open = !open}
			>
				{#if open}
					<IconCaretDownFilled size="1rem" />
				{:else}
					<IconCaretRightFilled size="1rem" />
				{/if}
			</Button>
		</Group>
		{#if open}
			<div class="descendants">
				<TentList parentId={tent.id} {tents} descendantTents={descendants} {domain} />
			</div>
		{/if}
	</Stack>
{:else}
	{@render tentDisplay()}
{/if}

<style lang="scss">
	.descendants {
		position: relative;
		padding-inline-start: 1rem;
	}
</style>