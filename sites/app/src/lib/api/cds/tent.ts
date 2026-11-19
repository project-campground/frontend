import type {
	TentViewBasic,
	TentViewDetailed,
	TentViewInList,
} from '#lib/types/campground/tent.js';
import CdsObjectManager from './base-backend.js';

export default class HTTPTentManager extends CdsObjectManager {
	getMany(campsite_id: string, bonfire_id: string) {
		return this.client.get<TentViewInList[]>({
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
		body: { type: string; name: string; description: string; position: number },
	) {
		return this.client.post<TentViewDetailed>({
			route: 'chat.campground.tent.createTent',
			queries: { campsite_id, bonfire_id },
			body,
		});
	}

	update(tent_id: string, body: { name?: string; description?: string }) {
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
			| { parentId: string | undefined | null; position: number }
			| { position: number },
	) {
		return this.client.post<TentViewDetailed>({
			route: 'chat.campground.tent.moveTent',
			queries: { tent_id },
			body,
		});
	}

	delete(tent_id: string) {
		return this.client.post<TentViewBasic>({
			route: 'chat.campground.tent.deleteTent',
			queries: { tent_id },
		});
	}
}
