import type { CampsiteContext } from '../context.svelte.ts';
import type { TentViewBasic, TentViewInList } from '#lib/types/campground/tent.js';
import type { WebSocketMessageHandlers } from './types.ts';
import { makeRoomForItems } from './util.svelte.ts';

export const tentMessageHandlers: Partial<WebSocketMessageHandlers> = {
	TentCreated(payload: TentViewBasic, context: CampsiteContext) {
		// To not wrongfully populate bonfire
		if (payload.bonfireId !== context.openBonfire?.id) return;

		context.openBonfire?.tents.push({ ...payload, permissions: [] } as TentViewInList);
	},
	TentUpdated(payload: TentViewBasic, context: CampsiteContext) {
		const updatedTent = context.openBonfire?.tents.find((x) => x.id === payload.id);

		if (!updatedTent) return;

		Object.assign(updatedTent, payload);
	},
	TentDeleted(payload: TentViewBasic, context: CampsiteContext) {
		if (!context.openBonfire) return;

		const tentPos = context.openBonfire.tents.findIndex((x) => x.id === payload.id);

		if (tentPos < 0) return;

		context.openBonfire.tents.splice(tentPos, 1);
	},
	TentMoved(payload, context) {
		const tentIndex = context.openBonfire?.tents.findIndex((tent) => tent.id === payload.id) ?? -1;
		const existingTent = tentIndex < 0 ? null : context.openBonfire!.tents[tentIndex]!;

		// Got moved into the tent
		if (!existingTent && payload.bonfireId === context.openBonfire?.id)
			return context.openBonfire?.tents.push({ ...payload, permissions: [] });
		// In different bonfire
		else if (!existingTent) return;
		// Moved out of bonfire
		else if (payload.bonfireId !== context.openBonfire?.id)
			return context.openBonfire!.tents.splice(tentIndex, 1);

		Object.assign(existingTent, { parentId: null }, payload);

		return (context.openBonfire.tents = makeRoomForItems(
			{ ...payload, permissions: [] },
			context.openBonfire!.tents,
		));
	},
};
