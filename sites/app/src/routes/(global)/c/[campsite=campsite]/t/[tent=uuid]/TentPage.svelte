<script lang="ts">
	import { getCds } from '#lib/context/api.js';
	import { getCampsiteContext } from '../../context.svelte.ts';
	import MemberSidebar from './Members/MemberSidebar.svelte';
	import TextTent from './Text/TextTent.svelte';
	import CategoryTent from './Category/CategoryTent.svelte';
	import { localeStrings } from '#lib/locale/index.js';
	import { getLocale, siteLocale } from '@campground/locale';

	const { tentId }: { tentId: string } = $props();
	const campsiteContext = getCampsiteContext();
	const appview = getCds();
	const locale = getLocale();

	const tent = $derived(await appview.tents.get(tentId));

	$effect(() => {
		if (campsiteContext.campsiteReference && !campsiteContext.openBonfire)
			campsiteContext.setActiveBonfire(tent.bonfireId);
	});
</script>

<svelte:head>
	{const title = $derived(locale.formatMessage(localeStrings.common.title, { title: tent.name }))}
	{const description = $derived(tent.description ?? locale.formatMessage(siteLocale.description))}
	<title>
		{title}
	</title>
	<meta
		name="description"
		content={description}
	/>
	<meta
		property="og:title"
		content={title}
	/>
	<meta
		property="og:description"
		content={description}
	/>
</svelte:head>

{#if tent?.type === 'chat.campground.tent.text'}
	<TextTent {tent} />
{:else}
	<CategoryTent {tent} />
{/if}

<MemberSidebar {tent} />
