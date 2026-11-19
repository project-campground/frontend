<script lang="ts">
	import type { TentViewBasic } from '#lib/types/campground/tent.js';
	import { IconHash, IconLayout2Filled, IconListTree, IconUserFilled } from '@tabler/icons-svelte';
	import type { PseudoTentType } from './pseudoTents.ts';

	const { type }: { type: TentViewBasic['type'] | PseudoTentType } = $props();
</script>

{#if type === 'chat.campground.tent.text'}
	<IconHash size="1.25rem" />
{:else if type === 'chat.campground.tent.category'}
	<IconListTree size="1.25rem" />
{:else if type === 'chat.campground.tent.bulletin'}
	<IconLayout2Filled size="1.25rem" />
{:else if type === 'chat.campground.tent.members'}
	<IconUserFilled size="1.25rem" />
{/if}
