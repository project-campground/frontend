export default class DropValue<T> {
	constructor(
		public droppedOn: string,
		public draggedGroup: string,
		public draggedId: string | null,
		public payload: T | null,
	) {}
}
