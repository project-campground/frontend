import type PdsClient from './PdsClient.ts';

export default class PdsObjectManager {
	protected client: PdsClient;
	constructor(client: PdsClient) {
		this.client = client;
	}
}
