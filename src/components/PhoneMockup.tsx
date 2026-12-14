import Image from "next/image";
import { cn } from "@/lib/utils";

/** A simple phone frame around a real app screenshot (720×1559, iPhone ratio). */
export function PhoneMockup({
	src,
	alt,
	className,
	priority = false,
}: {
	src: string;
	alt: string;
	className?: string;
	priority?: boolean;
}) {
	return (
		<div
			className={cn(
				"relative rounded-[2.4rem] bg-[#0b0f10] p-[7px] shadow-2xl shadow-black/40 ring-1 ring-white/10",
				className,
			)}
		>
			<div className="relative overflow-hidden rounded-[2rem] bg-ink">
				<Image
					src={src}
					alt={alt}
					width={720}
					height={1559}
					priority={priority}
					sizes="(max-width: 768px) 60vw, 300px"
					className="h-auto w-full"
				/>
				<span
					aria-hidden
					className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0b0f10]"
				/>
			</div>
		</div>
	);
}
