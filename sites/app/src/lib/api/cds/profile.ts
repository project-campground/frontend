import type { ProfileViewDetailed } from '#lib/types/campground/user.js';
import CdsObjectManager from './base-backend.js';

export default class HTTPProfileManager extends CdsObjectManager {
	public get(actor: string) {
		return this.client.get<ProfileViewDetailed>({
			route: `chat.campground.actor.getProfile`,
			queries: { actor },
		});
	}
}
