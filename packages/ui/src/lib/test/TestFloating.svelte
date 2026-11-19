<script lang="ts">
	import {
		Button,
		getMenuPortal,
		Menu,
		MenuPortalInstance,
		Section,
		Stack,
		Group,
		Dialog,
		Svg,
		Tooltip,
		Modal,
		rightClickAction,
		Para,
		Chip,
		Card,
		Toast,
		getToastPortal,
		DragAndDropContext,
		setDragAndDrop,
	} from '#lib/index.js';
	import {
		hoverAction,
		rightClickMenu,
		rightClickMenuProps,
		tooltip,
		tooltipFromSnippet,
	} from '#lib/floating/attachments.js';
	import type { Snippet } from 'svelte';
	import type { Placement } from '@floating-ui/dom';
	import { colors } from './values.ts';
	import type DropValue from '#lib/contexts/draggable/value.ts';

	const menuPortal = getMenuPortal();
	const toastPortal = getToastPortal();

	let menuInstance: MenuPortalInstance | null = $state(null);

	// Auto-update
	$effect(() => {
		if (!menuPortal.items.includes(menuInstance!)) menuInstance = null;
	});

	function toggleMenu(
		ev: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement },
		menu: Snippet<[MenuPortalInstance]>,
	) {
		if (menuInstance) return menuInstance.destroy();

		menuInstance = menuPortal.add(menu, ev.currentTarget);
	}

	let drop: DropValue<any> | null = $state(null);

	const dragAndDrop = new DragAndDropContext('example', (value) => (console.log('Drop', drop), drop = value));

	setDragAndDrop(dragAndDrop);
</script>

{#snippet regularTooltip(instance: MenuPortalInstance)}
	{const randomPlacements: Placement[] = ['top', 'right', 'left', 'bottom']}
	{const placement = randomPlacements[Math.floor(Math.random() * randomPlacements.length)]}
	<Tooltip
		{instance}
		{placement}>Example tooltip {placement}</Tooltip
	>
{/snippet}
{#snippet regularMenu(instance: MenuPortalInstance<PointerEvent>)}
	<Menu.Root {...rightClickMenuProps(instance)}>
		<Menu.List>
			<Menu.Group direction="horizontal">
				<Menu.Button>1</Menu.Button>
				<Menu.Button>2</Menu.Button>
				<Menu.Button>3</Menu.Button>
			</Menu.Group>
			<Menu.Group>
				<Menu.Button>
					<Svg.Logo size={2} />
					Example button
				</Menu.Button>
				<Menu.Button color="primary">
					<Svg.Logo size={2} />
					Example button
				</Menu.Button>
				<Menu.Button color="primary" variant="selected">
					<Svg.Logo size={2} />
					Example button
				</Menu.Button>
				<Menu.Button color="info">
					<Svg.Logo size={2} />
					Example button
				</Menu.Button>
			</Menu.Group>
		</Menu.List>
	</Menu.Root>
{/snippet}
{#snippet regularModal(instance: MenuPortalInstance)}
	<Modal {instance}>
		<Dialog.Root
			size={instance.invoker.attributes.getNamedItem('data-modal-size')?.value as
				| 'auto'
				| 'max'
				| 'full'
				| null}
		>
			<Dialog.Header>Example title</Dialog.Header>
			<Dialog.Content>Aaaaaa</Dialog.Content>
			<Dialog.Footer>
				<Button color="primary">Okay</Button>
				<Button
					color="neutral"
					variant="plain">Not okay</Button
				>
			</Dialog.Footer>
		</Dialog.Root>
	</Modal>
{/snippet}

<Section headerLevel={1}>
	{#snippet header()}
		Toast
	{/snippet}
	<Stack>
		{#each colors as color}
			<Toast.Root {color}>
				Example toast
			</Toast.Root>
		{/each}
	</Stack>
</Section>

<Section headerLevel={1}>
	{#snippet header()}
		Toast Portal
	{/snippet}
	<Stack>
		{#each colors as color}
			<Button {color} onclick={() => toastPortal.notify(color, 'Example toast')}>
				{color} toast
			</Button>
		{/each}
	</Stack>
</Section>

<Section headerLevel={1}>
	{#snippet header()}
		Dragging
	{/snippet}
	<Stack gap={2}>
		{const dragState = $derived({ dragging: dragAndDrop.dragging, over: dragAndDrop.over })}
		<Para>Dragging state: {JSON.stringify(dragState, undefined, 4)}</Para>
		<Para>Dropped state: {JSON.stringify(drop, undefined, 4)}</Para>
		<Stack>
			<Group>
				<Card.Root {@attach dragAndDrop.droppable({ id: 'drop1' })}>
					<Card.Content>
						Drop here (drop1)
						<span class="over">
							<Chip color="primary">Draggable over</Chip>
						</span>
					</Card.Content>
				</Card.Root>
				<Card.Root {@attach dragAndDrop.droppable({ id: 'drop2', disallow: ['drag3', 'drag4'] })}>
					<Card.Content>
						Or drop here (drop2, disallows drag3 and drag4)
						<span class="over">
							<Chip color="primary">Draggable over</Chip>
						</span>
					</Card.Content>
				</Card.Root>
			</Group>
			<Group>
				<Card.Root {@attach dragAndDrop.draggable({ id: 'drag1' })}>
					<Card.Content>
						Drag 1
					</Card.Content>
				</Card.Root>
				<Card.Root {@attach dragAndDrop.draggable({ id: 'drag2' })}>
					<Card.Content>
						Drag 2
					</Card.Content>
				</Card.Root>
				<Card.Root {@attach dragAndDrop.draggable({ id: 'drag3' })}>
					<Card.Content>
						Drag 3
					</Card.Content>
				</Card.Root>
				<Card.Root {@attach dragAndDrop.draggable({ id: 'drag4' })}>
					<Card.Content>
						Drag 4, which is also clickable
					</Card.Content>
					<Card.Click onclick={() => console.log('Clicked drag 4')}>

					</Card.Click>
				</Card.Root>
			</Group>
		</Stack>
	</Stack>
</Section>
<Section headerLevel={1}>
	{#snippet header()}
		Menu
	{/snippet}
	<Stack>
		<Group>
			<Button onclick={(ev) => toggleMenu(ev, regularMenu as Snippet<[MenuPortalInstance]>)}>Open menu</Button>
		</Group>
		<Group>
			<Button {@attach rightClickAction((ev) => console.log('Right clicked', ev.currentTarget))}
				>Right click and check console</Button
			>
			<Button {@attach rightClickMenu(menuPortal, regularMenu)}>Right click to open menu</Button>
		</Group>
		<Group>
			<Button {@attach hoverAction((ev) => console.log('Hovered', ev.currentTarget))}
				>Hover and see console</Button
			>
			<Button {@attach tooltip(menuPortal, 'Example')}>Hover to open string tooltip</Button>
			<Button {@attach tooltipFromSnippet(menuPortal, regularTooltip)}>Hover to open tooltip</Button>
		</Group>
	</Stack>
</Section>
<Section headerLevel={1}>
	{#snippet header()}
		Modal
	{/snippet}
	<Stack>
		<Group>
			<Button onclick={(ev) => toggleMenu(ev, regularModal)}>Open modal</Button>
			<Button
				onclick={(ev) => toggleMenu(ev, regularModal)}
				data-modal-size="auto">Open modal (size: auto)</Button
			>
			<Button
				onclick={(ev) => toggleMenu(ev, regularModal)}
				data-modal-size="max">Open modal (size: max)</Button
			>
			<Button
				onclick={(ev) => toggleMenu(ev, regularModal)}
				data-modal-size="full">Open modal (size: full)</Button
			>
		</Group>
	</Stack>
</Section>

<style lang="scss">
	@use '../common.scss' as *;

	.over {
		opacity: 0;
		transition: opacity $transition-time-md;
	}
	:global([data-droppable-over='true']) .over {
		opacity: 100%;
	}
</style>
