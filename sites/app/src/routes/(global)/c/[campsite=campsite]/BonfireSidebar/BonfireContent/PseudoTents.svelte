<script lang="ts">
	import { getCampsiteContext } from '../../context.svelte.ts';
	import { pseudoTentList } from '#lib/components/tents/pseudoTents.js';
	import { Stack } from '@campground/ui';
	import { hasAnyPermission } from '#lib/util/permissions.js';
	import PseudoTent from '../../TentList/PseudoTent.svelte';

    const campsiteContext = getCampsiteContext();
</script>

{const pseudoTents = pseudoTentList.filter((tent) => !tent.requiresAnyPermission || campsiteContext.userIsOwner || hasAnyPermission(campsiteContext.permissions, tent.requiresAnyPermission))}
<Stack gap={0.25}>
    {#each pseudoTents as tent (tent.id)}
        <PseudoTent {tent} />
    {/each}
</Stack>
