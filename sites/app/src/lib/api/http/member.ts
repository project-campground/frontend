import type {
	MemberViewDetailed,
	GetMembersDetailedOutput,
	GetMembersOutput,
} from '#lib/types/campground/membership.js';
import HTTPBackendObjectManager from './base-backend.js';

export default class HTTPMemberManager extends HTTPBackendObjectManager {
	getMany(campsite_id: string, offsetOrIds: string[] | number) {
		return this.client.get<GetMembersOutput>({
			route: 'chat.campground.member.getMembers',
			queries: {
				campsite_id,
				offset: typeof offsetOrIds === 'number' ? offsetOrIds.toString() : null,
				actors: Array.isArray(offsetOrIds) ? offsetOrIds : null,
			},
		});
	}

	getManyDetailed(campsite_id: string, total: number, offset?: number) {
		return this.client.get<GetMembersDetailedOutput>({
			route: 'chat.campground.member.getMembersDetailed',
			queries: { campsite_id, total, offset },
		});
	}

	get(campsite_id: string, actor: string) {
		return this.client.get<MemberViewDetailed>({
			route: 'chat.campground.member.getMember',
			queries: { campsite_id, actor },
		});
	}

	update(campsite_id: string, actor: string, body: { nickname: string | undefined }) {
		return this.client.post<MemberViewDetailed>({
			route: 'chat.campground.member.updateMember',
			queries: { campsite_id, actor },
			body,
		});
	}

	remove(campsite_id: string, actor: string) {
		return this.client.post<null>({
			route: 'chat.campground.member.removeMember',
			queries: { campsite_id, actor },
		});
	}

	addRole(campsite_id: string, role_id: string, body: { memberIds: string[] }) {
		return this.client.post<number>({
			route: 'chat.campground.role.addMemberRoles',
			queries: { campsite_id, role_id },
			body,
		});
	}

	removeRole(campsite_id: string, role_id: string, body: { memberIds: string[] }) {
		return this.client.post<number>({
			route: 'chat.campground.role.removeMemberRoles',
			queries: { campsite_id, role_id },
			body,
		});
	}
}
