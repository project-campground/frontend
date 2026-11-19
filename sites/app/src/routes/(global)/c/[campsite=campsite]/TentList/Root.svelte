<script lang="ts">
	import { Stack } from '@campground/ui';
	import TentListTent from './Tent.svelte';
	import type { TentViewApp } from './types.ts';
	import { ContentMover } from '#lib/components/index.js';

	const {
		parentId,
		descendantTents,
		tents,
		domain,
	}: {
		parentId?: string | null;
		descendantTents: TentViewApp[];
		tents: TentViewApp[];
		domain: string;
	} = $props();

	const bottomTents = $derived([...descendantTents.slice(-1)]);
	const disallowedTents = $derived([
		...bottomTents.map((x) => x.id),
		...(parentId ? [parentId] : []),
	]);
</script>

<Stack gap={0.25}>
	{#each descendantTents as tent (tent.id)}
		<TentListTent
			{tent}
			{tents}
			{domain}
		/>
	{/each}
	<ContentMover.Placeholder
		id=""
		payload={{ parentId }}
		disallow={disallowedTents}
	>
		{' '}
	</ContentMover.Placeholder>
</Stack>
