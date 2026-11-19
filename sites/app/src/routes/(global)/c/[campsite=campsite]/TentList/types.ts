import type { PseudoTentType } from '#lib/components/tents/pseudoTents.js';
import type { TentViewInList } from '#lib/types/campground/tent.js';

export interface TentViewApp extends Omit<TentViewInList, 'type'> {
	descendants: TentViewInList[];
	type: TentViewInList['type'] | PseudoTentType;
}
