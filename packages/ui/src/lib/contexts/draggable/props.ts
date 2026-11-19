export interface DragProps<T> {
	id: string;
	payload?: T;
}
export interface DraggableProps<T> extends DragProps<T> {}
export interface DroppableProps<T> extends DragProps<T> {
	disallow?: string[];
}
