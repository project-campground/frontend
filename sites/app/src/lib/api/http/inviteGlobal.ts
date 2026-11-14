import type { CampsiteInviteViewDetailed } from '#lib/types/campground/invites.js';
import HTTPAtprotoObjectManager from './base-atproto.js';

export default class HTTPInviteGlobalManager extends HTTPAtprotoObjectManager {
	get(domain: string, invite_id: string) {
		return this.client.fetchProxied<CampsiteInviteViewDetailed>(domain, {
			method: 'GET',
			route: 'chat.campground.invite.getInvite',
			queries: { invite_id },
		});
	}

	use(domain: string, invite_id: string) {
		return this.client.fetchProxied<null>(domain, {
			method: 'POST',
			route: 'chat.campground.invite.useInvite',
			queries: { invite_id },
		});
	}
}
