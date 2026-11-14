import type {
	GetInvitesOutput,
	CampsiteInviteViewBasic,
	CampsiteInviteViewDetailed,
} from '#lib/types/campground/invites.js';
import HTTPBackendObjectManager from './base-backend.js';

export default class HTTPInviteManager extends HTTPBackendObjectManager {
	get(invite_id: string) {
		return this.client.get<CampsiteInviteViewDetailed>({
			route: 'chat.campground.invite.getInvite',
			queries: { invite_id },
		});
	}

	getMany(campsite_id: string, offset: number = 0, limit: number = 50) {
		return this.client.get<GetInvitesOutput>({
			route: 'chat.campground.invite.getInvites',
			queries: { campsite_id, offset, limit },
		});
	}

	use(invite_id: string) {
		return this.client.post<null>({
			route: 'chat.campground.invite.useInvite',
			queries: { invite_id },
		});
	}

	create(campsite_id: string, body: Pick<CampsiteInviteViewBasic, 'allowedAmount' | 'expiresAt'>) {
		return this.client.post<CampsiteInviteViewBasic>({
			route: 'chat.campground.invite.createInvite',
			queries: { campsite_id },
			body,
		});
	}

	delete(campsite_id: string, invite_id: string) {
		return this.client.post<CampsiteInviteViewBasic>({
			route: 'chat.campground.invite.deleteInvite',
			queries: { campsite_id, invite_id },
		});
	}
}
