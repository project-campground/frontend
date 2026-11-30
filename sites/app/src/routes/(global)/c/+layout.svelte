<script lang="ts">
	import type { LayoutProps } from './$types.js';
	import ErrorPlaceholder from '#lib/components/ErrorPlaceholder.svelte';

	const { children }: LayoutProps = $props();
</script>

<div class="container">
	<svelte:boundary>
		{#snippet pending()}
			<div class="full">...</div>
		{/snippet}
		{#snippet failed(error)}
			<div class="full">
				<ErrorPlaceholder {error} />
				{console.error(error)}
			</div>
		{/snippet}
		{@render children()}
	</svelte:boundary>
</div>

<style lang="scss">
	@use '@campground/ui' as *;

	.container {
		display: grid;
		box-sizing: border-box;
		grid-template-rows: 100%;

		@include mobile-only {
			grid-template-columns: 100vw 100vw 100vw;
		}
		@include tablet-only {
			grid-template-columns: 50vw 100vw 50vw;
		}

		@include desktop-sm-up {
			padding: 0.5rem;
			grid-template-columns: 20rem 1fr 20rem;
			gap: 0.5rem;
			max-width: 100%;
			width: 100%;
			min-width: 100%;
		}
	}
	.full {
		grid-column: 1 / 4;
	}
</style>
