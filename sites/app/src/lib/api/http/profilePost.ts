import type {
	ProfilePostViewBasic,
	ProfilePostViewDetailed,
	ProfilePostViewParented,
} from '#lib/types/campground/user.js';
import HTTPBackendObjectManager from './base-backend.js';

export default class HTTPProfilePostManager extends HTTPBackendObjectManager {
	getMany(actor: string, replies: boolean = false, offset: number = 0, limit: number = 50) {
		return this.client.get<{ posts: ProfilePostViewParented[] }>({
			route: `chat.campground.profile.getPosts`,
			queries: { actor: actor, limit, offset, replies },
		});
	}

	getReplies(actor: string, post_tid: string, offset: number = 0) {
		return this.client.get<{ posts: ProfilePostViewBasic[] }>({
			route: `chat.campground.profile.getReplies`,
			queries: {
				uri: `at://${actor}/chat.campground.profile.post/${post_tid}`,
				limit: '50',
				offset: offset.toString(),
			},
		});
	}

	get(actor: string, post_tid: string) {
		return this.client.get<ProfilePostViewDetailed>({
			route: `chat.campground.profile.getPost`,
			queries: { uri: `at://${actor}/chat.campground.profile.post/${post_tid}` },
		});
	}

	unindex(uri: string) {
		return this.client.post<ProfilePostViewDetailed>({
			route: `chat.campground.profile.unindexPost`,
			queries: { uri },
		});
	}
}
