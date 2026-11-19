<script lang="ts">
	import { getCds } from '#lib/context/api.js';
	import { getCampsiteContext } from '../../context.svelte.ts';
	import MemberSidebar from './Members/MemberSidebar.svelte';
	import TextTent from './Text/TextTent.svelte';
	import CategoryTent from './Category/CategoryTent.svelte';

	const { tentId }: { tentId: string } = $props();
	const campsiteContext = getCampsiteContext();
	const appview = getCds();

	const tent = $derived(await appview.tents.get(tentId));

	$effect(() => {
		if (campsiteContext.campsiteReference && !campsiteContext.openBonfire)
			campsiteContext.setActiveBonfire(tent.bonfireId);
	});
</script>

{#if tent?.type === 'chat.campground.tent.text'}
	<TextTent {tent} />
{:else}
	<CategoryTent {tent} />
{/if}

<MemberSidebar {tent} />
