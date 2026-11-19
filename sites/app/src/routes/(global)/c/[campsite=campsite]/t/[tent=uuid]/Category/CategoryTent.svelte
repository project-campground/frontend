<script lang="ts">
	import type { TentViewBasic } from '#lib/types/campground/tent.js';
	import TentPageWrapper from '../TentPageWrapper.svelte';

	const { tent }: { tent: TentViewBasic } = $props();
</script>

<TentPageWrapper {tent}>...</TentPageWrapper>
