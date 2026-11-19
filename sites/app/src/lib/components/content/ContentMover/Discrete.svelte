<script lang="ts">
	import Wrapper from './Wrapper.svelte';
	import type { WrapperProps } from './props.ts';

	const props: Omit<WrapperProps<'div'>, 'children' | 'element'> = $props();
</script>

<Wrapper
	element="div"
	{...props}
>
	<span></span>
</Wrapper>

<style lang="scss">
	span {
		height: 0.5rem;
	}
</style>
