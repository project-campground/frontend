<script lang="ts">
	import { page } from '$app/state';
	import TentIcon from '#lib/components/tents/TentIcon.svelte';
	import TentListItem from './Item.svelte';
	import { ContentMover } from '#lib/components/index.js';
	import { getCampsiteContext } from '../context.svelte.ts';
	import { tentUrl } from '#lib/util/url.js';
	import type { TentViewApp } from './types.ts';

	const campsiteContext = getCampsiteContext();
	const {
		tent,
		domain,
		...attrs
	}: { tent: TentViewApp; domain: string } & Omit<
		ContentMover.WrapperProps<'a'>,
		'element' | 'id' | 'children'
	> = $props();
	const ContentMoverWrapper = ContentMover.Wrapper<'a'>;

	const isActive = $derived(tent.id === page.url.pathname.split('/t/')[1]?.split('/')[0]);
</script>

<ContentMoverWrapper
	element="a"
	id={tent.id}
	href={tentUrl(domain, campsiteContext.campsite!.id, tent.id)}
	payload={{ parentId: tent.parentId }}
	disallow={[tent.id, tent.parentId!]}
	{...attrs}
>
	<TentListItem active={isActive}>
		<TentIcon type={tent.type} />
		{tent.name}
	</TentListItem>
</ContentMoverWrapper>
