import Image from "next/image";
import type { Dish } from "@/lib/dishes";
import { cn } from "@/lib/utils";

/** A cut-out dish with a soft shadow. Size it with className (width). */
export function DishImage({
	dish,
	className,
	sizes = "300px",
	priority = false,
	alt,
}: {
	dish: Dish;
	className?: string;
	sizes?: string;
	priority?: boolean;
	alt?: string;
}) {
	return (
		<Image
			src={dish.src}
			alt={alt ?? dish.alt}
			width={dish.w}
			height={dish.h}
			sizes={sizes}
			priority={priority}
			className={cn("dish-shadow h-auto select-none", className)}
			draggable={false}
		/>
	);
}
