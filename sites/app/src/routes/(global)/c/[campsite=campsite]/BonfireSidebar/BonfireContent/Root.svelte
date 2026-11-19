<script lang="ts">
	import {
		Divider,
		Menu,
		rightClickMenuProps,
		MenuPortalInstance,
		Modal,
		getMenuPortal,
		rightClickMenu,
		DragAndDropContext,
		setDragAndDrop,
	} from '@campground/ui';
	import { getCampsiteContext } from '../../context.svelte.ts';
	import TentList from '../../TentList/Root.svelte';
	import Wrapper from './Wrapper.svelte';
	import Skeleton from './Skeleton.svelte';
	import PseudoTents from './PseudoTents.svelte';
	import { TentCreation } from '../../Modals/TentCreation/index.ts';
	import { localeStrings } from '#lib/locale/index.js';
	import { IconPlus } from '@tabler/icons-svelte';
	import { LocaleMessage } from '@campground/locale';
	import { getCds } from '#lib/context/api.js';

	const campsiteContext = getCampsiteContext();
	const bonfire = $derived(campsiteContext.openBonfire);
	const campsiteReference = $derived(campsiteContext.campsiteReference);
	const domain = $derived(campsiteReference!.domain);

	const tentList = $derived(
		(bonfire?.tents ?? []).map((tent) => ({
			...tent,
			descendants: bonfire?.tents.filter((sub) => sub.parentId === tent.id) ?? [],
		})),
	);
	const topTentList = $derived(tentList.filter((tent) => !tent.parentId));
	const isDefaultBonfire = $derived(bonfire?.bonfire.home ?? false);

	const cds = getCds();
	const menuPortal = getMenuPortal();

	async function onMove(draggedId: string, droppedOnId: string, parentId: string | undefined) {
		const droppedOn = draggedId ? tentList.find((x) => x.id === droppedOnId) : null;
		const lastInParent = tentList.filter((x) => x.parentId === parentId).slice(-1)[0]?.position ?? -1;
		const position = droppedOn?.position ?? (lastInParent + 1);

		return cds.tents.move(draggedId, {
			parentId: parentId ?? "",
			position,
		});
	}

	const dragAndDrop = new DragAndDropContext<{ parentId: string | undefined }>('tent', (drop) => onMove(drop.draggedId!, drop.droppedOn, drop.payload?.parentId));
	setDragAndDrop(dragAndDrop);
</script>

{#snippet channelCreationModal(instance: MenuPortalInstance)}
	<Modal {instance}>
		<TentCreation />
	</Modal>
{/snippet}
{#snippet emptyPlaceRightClick(instance: MenuPortalInstance<PointerEvent>)}
	<Menu.Root {...rightClickMenuProps(instance)}>
		<Menu.List>
			<Menu.Item onclick={(ev) => menuPortal.add(channelCreationModal, ev.currentTarget)}>
				<Menu.Button>
					<IconPlus />
					<LocaleMessage {...localeStrings.tents.create} />
				</Menu.Button>
			</Menu.Item>
		</Menu.List>
	</Menu.Root>
{/snippet}
{#if campsiteReference && bonfire}
	{let movingTent = $state(null as string | null)}
	<Wrapper
		data-moving-item={movingTent}
		{@attach rightClickMenu(menuPortal, emptyPlaceRightClick)}
		data-dragging={!!dragAndDrop.dragging}
	>
		{#if isDefaultBonfire}
			<PseudoTents />
			<Divider />
		{/if}
		<TentList
			parentId={null}
			tents={tentList}
			descendantTents={topTentList}
			{domain}
		/>
	</Wrapper>
{:else}
	<Skeleton />
{/if}
