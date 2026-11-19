import type { TentViewBasic } from '#lib/types/campground/tent.js';
import { PermissionFlag } from '#lib/util/constants.js';

export type Prefix = 'chat.campground.tent.' | 'chat.campground.tent.';
export type PseudoTentType = 'bulletin' | 'members';

export interface PseudoTentViewBasic extends Omit<
	TentViewBasic,
	'id' | 'campsiteId' | 'bonfireId' | 'parentId' | 'name' | 'type' | 'position'
> {
	id: PseudoTentType;
	requiresAnyPermission?: bigint;
	type: `${Prefix}${PseudoTentType}`;
}
export const pseudoTentList: PseudoTentViewBasic[] = [
	{ id: 'bulletin', type: 'chat.campground.tent.bulletin', description: '' },
	{
		id: 'members',
		type: 'chat.campground.tent.members',
		description: '',
		requiresAnyPermission:
			PermissionFlag.BanMembers
			| PermissionFlag.KickMembers
			| PermissionFlag.GiveRoles
			| PermissionFlag.MuteMembers,
	},
];
