<script lang="ts">
	import { Main } from '@campground/ui';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();
</script>

<svelte:head>
	<meta
		property="og:site_name"
		content="Campground"
	/>
	<meta
		name="theme-color"
		content="#ff5a26"
	/>
	<meta
		name="color-scheme"
		content="dark light"
	/>
</svelte:head>

<Main>
	{@render children()}
</Main>

<style lang="scss">
	:global(main#main) {
		width: 100%;
		min-height: 100%;
		height: 100%;
	}
</style>
