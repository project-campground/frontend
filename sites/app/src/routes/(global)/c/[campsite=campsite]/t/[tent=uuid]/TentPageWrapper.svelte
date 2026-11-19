<script lang="ts">
	import TentWrapper from '../TentWrapper.svelte';
	import type { TentViewBasic } from '#lib/types/campground/tent.js';
	import TentIcon from '#lib/components/tents/TentIcon.svelte';
	import type { Snippet } from 'svelte';

	const { tent, children }: { tent: TentViewBasic; children: Snippet } = $props();
</script>

<TentWrapper>
	{#snippet icon()}
		<TentIcon type={tent.type ?? 'chat.campground.tent.text'} />
	{/snippet}
	{#snippet title()}
		{tent?.name}
	{/snippet}
	{@render children()}
</TentWrapper>
