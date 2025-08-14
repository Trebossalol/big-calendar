import { cn } from "@/lib/utils";

export function EventBullet({ color, className }: { color: string; className?: string }) {
	const colorClass =
		color === "blue"
			? "bg-blue-600"
			: color === "green"
			? "bg-green-600"
			: color === "red"
			? "bg-red-600"
			: color === "yellow"
			? "bg-yellow-600"
			: color === "purple"
			? "bg-purple-600"
			: color === "orange"
			? "bg-orange-600"
			: "bg-neutral-600";

	return <span className={cn("inline-block size-1.5 rounded-full", colorClass, className)} />;
}