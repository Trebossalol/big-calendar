"use client";

import { useDragLayer } from "react-dnd";

export function CustomDragLayer() {
	const { isDragging } = useDragLayer(monitor => ({
		isDragging: monitor.isDragging(),
	}));

	if (!isDragging) return null;
	return null;
}