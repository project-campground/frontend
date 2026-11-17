import PdsObjectManager from './base-pds.ts';
import { TID } from '@atproto/common-web';

export default class ProfilePostRecordManager extends PdsObjectManager {
	public static RecordType: string = 'chat.campground.profile.post';

	create(record: {
		parentUri?: string | undefined;
		content: string;
		createdAt: string;
		updatedAt: string;
	}) {
		if (!this.client.actorDid) throw new Error('Operation not allowed while unauthenticated');

		return this.client.putRecord({
			repo: this.client.actorDid,
			collection: ProfilePostRecordManager.RecordType,
			rkey: TID.next().toString(),
			record: { ...record, $type: ProfilePostRecordManager.RecordType },
		});
	}

	update(uri: string, record: { content?: string }) {
		if (!this.client.actorDid) throw new Error('Operation not allowed while unauthenticated');

		return this.client.putRecord({
			repo: this.client.actorDid,
			collection: ProfilePostRecordManager.RecordType,
			rkey: uri.split('/')[4],
			record: {
				...record,
				updatedAt: new Date().toISOString(),
				$type: ProfilePostRecordManager.RecordType,
			},
		});
	}

	async delete(uri: string) {
		const a = await this.client.deleteRecord({
			repo: this.client.actorDid!,
			collection: ProfilePostRecordManager.RecordType,
			// at://did:.../chat.campground.profile.post/...
			rkey: uri.split('/')[4],
		});
		return a;
	}
}
