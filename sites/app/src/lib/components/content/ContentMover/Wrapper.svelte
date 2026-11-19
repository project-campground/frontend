<script
	lang="ts"
	generics="T extends keyof HTMLElementTagNameMap"
>
	import type { HTMLAttributes } from 'svelte/elements';

	import type { WrapperProps } from './props.ts';
	import { getDragAndDrop } from '@campground/ui';

	const dragAndDrop = getDragAndDrop();
	const {
		id,
		element,
		class: className,
		type,
		children,
		payload,
		disallow,
		...attributes
	}: WrapperProps<T> = $props();
</script>

<svelte:element
	this={element}
	data-type={type ?? 'primary'}
	data-droppable-over="none"
	class={['container', className]}
	{@attach dragAndDrop.droppable({ id, payload, disallow })}
	{...attributes as string extends T ? HTMLAttributes<any> : Record<string, unknown>}
>
	{@render children?.()}
</svelte:element>

<style lang="scss">
	@use './style.scss' as *;

	.container {
		@extend %Mover;
	}
</style>
