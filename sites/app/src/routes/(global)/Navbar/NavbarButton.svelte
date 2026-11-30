<script lang="ts">
	import { page } from '$app/state';
	import { Card } from '@campground/ui';
	import type { Snippet } from 'svelte';

	const {
		activeExcept,
		href,
		children,
		label,
	}: { href?: string; children: Snippet; activeExcept?: string[]; label?: string } = $props();

	const isActive = $derived(
		href
			&& !activeExcept?.some((x) => page.url.pathname.startsWith(x))
			&& page.url.pathname.startsWith(href),
	);
</script>

<div class={['container', { active: isActive }]}>
	<Card.Root
		size="md"
		class={['navbarButton']}
		level={isActive ? 'default' : 'subtle'}
	>
		<Card.Overflow>
			<div class="content">
				{@render children()}
			</div>
		</Card.Overflow>
		{#if href}
			<Card.Click
				{href}
				aria-label={label}
			/>
		{/if}
	</Card.Root>
</div>

<style lang="scss">
	@use '@campground/ui' as *;

	.container {
		opacity: 100%;
		@include button-transform();
	}

	.content {
		display: flex;
		flex-direction: row-reverse;
		color: var(--foreground-body);
		transition: color $transition-time-md;
		gap: 1ch;
		// - 2px for border and - 1rem for padding
		height: calc(var(--GlobalLayout-navHeight) - 0.5rem - 2px);
		min-width: calc(var(--GlobalLayout-navHeight) - 0.5rem - 1rem - 2px);
		padding: 0 1rem;

		align-items: center;
		justify-content: start;

		@include desktop-sm-up {
			padding: 0 0.5rem;
			justify-content: center;
		}

		.container:hover & {
			color: var(--foreground-heading);
		}
	}
</style>
