import type { Snippet } from 'svelte';
import type { ComponentSize, JustifyContent } from '../../types/attributes.ts';
import type { HTMLAttributes } from 'svelte/elements';
import type { StackedProps } from '#lib/hierarchy/layout.js';
import type { BaseTextProps } from '#lib/info/props.js';

export default interface PlaceholderAreaProps
	extends StackedProps, HTMLAttributes<HTMLSpanElement>, Pick<BaseTextProps, 'textAlign'> {
	children: Snippet;

	hide?: boolean;

	size?: ComponentSize;
	justify?: JustifyContent;

	padding?: 'default' | 'equal' | 'double';
}
