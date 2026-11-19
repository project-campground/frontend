<script lang="ts">
	import { getDragAndDrop, PlaceholderArea } from '@campground/ui';
	import type { PlaceholderProps } from './props.ts';

	const dragAndDrop = getDragAndDrop();
	const { id, disallow, payload, children, ...attributes }: PlaceholderProps = $props();
</script>

{#if dragAndDrop.dragging && !disallow?.includes(dragAndDrop.dragging)}
	<PlaceholderArea
		{@attach dragAndDrop.droppable({ id, disallow, payload })}
		{...attributes}
	>
		{@render children()}
	</PlaceholderArea>
{/if}
