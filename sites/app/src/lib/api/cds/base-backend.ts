import type CdsClient from './CdsClient.ts';

export default class CdsObjectManager {
	protected client: CdsClient;

	constructor(client: CdsClient) {
		this.client = client;
	}

	protected get atproto() {
		return this.client.atproto;
	}
}
