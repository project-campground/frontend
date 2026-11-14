import type { GetTentsOutput, TentViewDetailed } from '#lib/types/campground/tent.js';
import type { MessageViewBasic } from '#lib/types/campground/content.js';
import HTTPBackendObjectManager from './base-backend.js';

export default class HTTPTentManager extends HTTPBackendObjectManager {
	getMany(campsite_id: string, bonfire_id: string) {
		return this.client.get<GetTentsOutput>({
			route: 'chat.campground.tent.getTents',
			queries: { campsite_id, bonfire_id },
		});
	}

	get(tent_id: string) {
		return this.client.get<TentViewDetailed>({
			route: 'chat.campground.tent.getTent',
			queries: { tent_id },
		});
	}

	create(
		campsite_id: string,
		bonfire_id: string,
		body: { type: number; name: string; description: string; position: number },
	) {
		return this.client.post<TentViewDetailed>({
			route: 'chat.campground.tent.createTent',
			queries: { campsite_id, bonfire_id },
			body: { viewType: 0, ...body },
		});
	}

	update(tent_id: string, body: { name?: string; description?: string; viewType?: number }) {
		return this.client.post<TentViewDetailed>({
			route: 'chat.campground.tent.updateTent',
			queries: { tent_id },
			body,
		});
	}

	move(
		tent_id: string,
		body:
			| { bonfireId: string; position: number }
			| { categoryId: string | undefined | null; position: number }
			| { position: number },
	) {
		return this.client.post<TentViewDetailed>({
			route: 'chat.campground.tent.moveTent',
			queries: { tent_id },
			body,
		});
	}

	delete(tent_id: string) {
		return this.client.post<MessageViewBasic>({
			route: 'chat.campground.tent.deleteTent',
			queries: { tent_id },
		});
	}
}
