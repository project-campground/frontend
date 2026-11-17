import type { MemberBanView, GetBansOutput } from '#lib/types/campground/membership.js';
import CdsObjectManager from './base-backend.js';

export default class HTTPMemberBanManager extends CdsObjectManager {
	getMany(campsite_id: string, offset: number = 0, limit: number = 50) {
		return this.client.get<GetBansOutput>({
			route: 'chat.campground.member.getMemberBans',
			queries: { campsite_id, offset, limit },
		});
	}

	create(campsite_id: string, actor: string, body: { reason: string }) {
		console.log({ campsite_id, actor });
		return this.client.post<MemberBanView>({
			route: 'chat.campground.member.banMember',
			queries: { campsite_id, actor },
			body,
		});
	}

	delete(campsite_id: string, actor: string) {
		return this.client.post<MemberBanView>({
			route: 'chat.campground.member.deleteMemberBan',
			queries: { campsite_id, actor },
		});
	}
}
