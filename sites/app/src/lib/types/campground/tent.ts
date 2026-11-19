import type { HasPosition } from './interfaces.ts';
import type { HasPermissionsEmbedded } from './permissions.ts';

export interface TentView extends HasPosition {
	id: string;
	parentId: string | null | undefined;

	name: string;
	description: string;
	type: TentType;
}
export type TentType = 'chat.campground.tent.category' | 'chat.campground.tent.text' | string;
export interface TentViewBasic extends TentView {
	campsiteId: string;
	bonfireId: string;
}
export interface TentViewInList extends TentView, HasPermissionsEmbedded {}
export interface TentViewDetailed extends TentViewBasic {
	createdBy: string;
	createdAt: string;
	updatedBy: string;
	updatedAt: string;
}
