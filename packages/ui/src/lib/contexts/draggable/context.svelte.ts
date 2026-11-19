import type { Attachment } from 'svelte/attachments';
import type { DraggableProps, DroppableProps } from './props.js';
import { getContext, setContext } from 'svelte';
import DropValue from './value.js';

export class DragAndDropContext<T> {
	public static contextKey = {};

	public dragging: string | null = $state(null);
	public over: string | null = $state(null);

	constructor(
		public groupId: string,
		private _onDrop: (drop: DropValue<T>) => unknown,
		public acceptGroups: string[] = [],
	) {}

	private _onDragStop() {
		this.dragging = null;
		this.over = null;
	}
	private _handleOnDrop(
		droppableId: string,
		group: string,
		draggableId: string | null,
		draggablePayload: string | null,
		droppablePayload: T | null,
	) {
		this._onDragStop();

		const drop = new DropValue(
			droppableId,
			group,
			draggableId ?? null,
			draggablePayload ? JSON.parse(draggablePayload) : droppablePayload,
		);
		return this._onDrop(drop);
	}
	private _acceptsGroup(group: string) {
		return this.groupId === group || this.acceptGroups.includes(group);
	}

	public draggable<TElement extends HTMLElement>({
		id,
		payload,
	}: DraggableProps<T>): Attachment<TElement> {
		return (element) => {
			element.setAttribute('draggable', 'true');

			const onDragStart = (ev: DragEvent) => {
				ev.dataTransfer?.setData(
					'text/plain',
					`${this.groupId}:${id}${payload ? `:${JSON.stringify(payload)}` : ''}`,
				);
				element.setAttribute('data-draggable-dragging', 'true');
				this.dragging = id;
			};
			const onDragEnd = () => {
				element.setAttribute('data-draggable-dragging', 'false');
				return this._onDragStop();
			};

			element.addEventListener('dragstart', onDragStart);
			element.addEventListener('dragend', onDragEnd);

			return () => {
				element.removeEventListener('dragstart', onDragStart);
				element.removeEventListener('dragend', onDragEnd);
			};
		};
	}
	public droppable<TElement extends HTMLElement>({
		id,
		disallow,
		payload: droppablePayload,
	}: DroppableProps<T>): Attachment<TElement> {
		return (element) => {
			let enterTimes = 0;

			const onDragEnter = (ev: DragEvent) => {
				const data = DragAndDropContext.getDraggableData(ev.dataTransfer);

				if (!data) return;

				const [group, draggableId] = data;
				enterTimes++;

				if (!this._acceptsGroup(group!) || (draggableId && disallow?.includes(draggableId))) return;

				element.setAttribute('data-droppable-over', 'true');

				this.over = id;
			};
			const onDragLeave = () => {
				enterTimes--;

				if (enterTimes) return;

				element.removeAttribute('data-droppable-over');
				return (this.over = null);
			};
			const onDragOver = (ev: DragEvent) => {
				ev.preventDefault();
			};
			const onDropEvent = (ev: DragEvent) => {
				const data = DragAndDropContext.getDraggableData(ev.dataTransfer);

				if (!data) return;

				ev.preventDefault();

				const [group, draggableId, draggablePayload] = data;

				enterTimes = 0;
				element.removeAttribute('data-droppable-over');

				if (!this._acceptsGroup(group!) || (draggableId && disallow?.includes(draggableId))) return;

				return this._handleOnDrop(
					id,
					group!,
					draggableId ?? null,
					draggablePayload ?? null,
					droppablePayload ?? null,
				);
			};

			element.addEventListener('dragleave', onDragLeave);
			element.addEventListener('dragenter', onDragEnter);
			element.addEventListener('dragover', onDragOver);
			element.addEventListener('drop', onDropEvent);

			return () => {
				element.removeEventListener('dragenter', onDragEnter);
				element.removeEventListener('dragleave', onDragLeave);
				element.removeEventListener('dragover', onDragOver);
				element.removeEventListener('drop', onDropEvent);
			};
		};
	}

	private static getDraggableData(dataTransfer: DataTransfer | null): string[] | null {
		const data = dataTransfer?.getData('text/plain');

		if (!data) return null;

		return data.split(':', 3);
	}
}

export function getDragAndDrop<T>() {
	return getContext<DragAndDropContext<T>>(DragAndDropContext.contextKey);
}
export function setDragAndDrop<T>(value: DragAndDropContext<T>) {
	return setContext<DragAndDropContext<T>>(DragAndDropContext.contextKey, value);
}
