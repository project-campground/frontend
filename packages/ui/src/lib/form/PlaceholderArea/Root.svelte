<script lang="ts">
	import { stackedProps } from '#lib/hierarchy/layout.js';
	import type PlaceholderAreaProps from './props.ts';

	const {
		children,
		size,
		padding,
		hide,
		textAlign,
		class: className,
		...attributes
	}: PlaceholderAreaProps = $props();
</script>

<span
	class={['container', className]}
	data-hide={hide}
>
	<span
		class="content"
		data-size={size ?? 'md'}
		data-padding={padding}
		data-text-align={textAlign}
		{...stackedProps(attributes)}
	>
		{@render children()}
	</span>
</span>

<style lang="scss">
	@use 'sass:list';
	@use '../../common.scss' as *;
	@use '../Button/Button.scss' as *;
	@use '../../hierarchy/Layout.scss' as *;
	@use '../../info/Text.scss' as *;

	.container {
		position: relative;

		font-weight: bold;
		font-family: var(--font-body);
		overflow: hidden;

		transition-property: height, opacity;
		transition-duration: $transition-time-md;
		transition-behavior: allow-discrete;
		interpolate-size: allow-keywords;

		&[data-hide='true'] {
			height: 0;
			opacity: 0;
		}
	}
	.content {
		display: flex;
		box-sizing: border-box;

		gap: 0.5rem;
		border-radius: var(--Button-radius);

		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;

		@extend %Stacked;

		@extend %Button-sizing;
		@extend %Button-sizingWithTypes;

		transition-property: color, border-color;
		transition-duration: $transition-time-md;

		@each $align in $text-aligns {
			&[data-text-align='#{$align}'] {
				text-align: $align;
			}
		}

		color: var(--neutral-plainFore);
		border: dashed 0.125rem var(--neutral-solidBack);
	}
	.container:hover .content {
		color: var(--neutral-plainForeHover);
		border-color: var(--neutral-solidBackHover);
	}
</style>
