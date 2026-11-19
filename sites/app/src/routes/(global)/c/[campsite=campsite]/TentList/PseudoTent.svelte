<script lang="ts">
	import type { PseudoTentViewBasic } from '#lib/components/tents/pseudoTents.js';
	import TentIcon from '#lib/components/tents/TentIcon.svelte';
	import { tentUrl } from '#lib/util/url.js';
	import { page } from '$app/state';
	import { LocaleMessage } from '@campground/locale';
	import { getCampsiteContext } from '../context.svelte.ts';
	import Item from './Item.svelte';
	import { localeStrings } from '#lib/locale/index.js';
	import { Link } from '@campground/ui';

	const campsiteContext = getCampsiteContext();
	const { tent }: { tent: PseudoTentViewBasic } = $props();

	const active = $derived(tent.id === page.url.pathname.split('/t/')[1]?.split('/')[0]);
</script>

<Link
	fullWidth
	underlined="never"
	href={tentUrl(campsiteContext.domain!, campsiteContext.campsite!.id, tent.id)}
>
	<Item {active}>
		<TentIcon type={tent.type} />
		<LocaleMessage {...localeStrings.tents[tent.id]} />
	</Item>
</Link>

<style lang="scss">
</style>
