import type { DroppableProps, PlaceholderAreaProps } from '@campground/ui';
import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';

export interface WrapperProps<T extends keyof HTMLElementTagNameMap>
	extends
		Partial<Omit<HTMLAttributes<HTMLElementTagNameMap[T]>, 'id' | 'children'>>,
		Pick<HTMLAnchorAttributes, 'href'>,
		DroppableProps<any> {
	type?: 'default' | 'add';
	element: T;
	children: Snippet;
}
export interface PlaceholderProps
	extends Omit<WrapperProps<'span'>, 'element'>, Pick<PlaceholderAreaProps, 'size' | 'justify'> {}
