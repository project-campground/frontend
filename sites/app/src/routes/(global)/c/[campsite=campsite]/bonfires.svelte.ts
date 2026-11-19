import type CdsClient from '#lib/api/cds/CdsClient.js';
import type { BonfireViewInList } from '#lib/types/campground/bonfires.js';
import type { TentViewInList } from '#lib/types/campground/tent.js';
import { sortPositioned } from '#lib/util/item.js';
import { aggregatePermissions, applyNestedPermissions } from '#lib/util/permissions.js';
import type { CampsiteContext } from './context.svelte.ts';

export class BonfireContext {
	public tents: TentViewInList[];
	/**
	 *
	 */
	public bonfire: BonfireViewInList;
	/**
	 * The bonfire permissions.
	 */
	public permissions: bigint;

	constructor(
		public id: string,
		public campsiteContext: CampsiteContext,
		private _output: TentViewInList[],
	) {
		sortPositioned(this._output);

		this.tents = $state(this._output);
		this.bonfire = $derived(this.campsiteContext.bonfires.find((x) => x.id === this.id)!);
		this.permissions = $derived(
			applyNestedPermissions(
				this.campsiteContext.permissions,
				aggregatePermissions(this.bonfire.permissions),
			),
		);
	}

	public tentPermission(id: string) {
		const tent = this.tents.find((x) => x.id === id);

		if (!tent) return 0n;

		return applyNestedPermissions(this.permissions, aggregatePermissions(tent.permissions));
	}

	public static async initialize(
		campsiteId: string,
		bonfireId: string,
		campsiteContext: CampsiteContext,
		appview: CdsClient,
	) {
		const tents = await appview.tents.getMany(campsiteId, bonfireId);
		return new BonfireContext(bonfireId, campsiteContext, tents);
	}
}
