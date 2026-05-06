import { X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function HelloWorldBanner() {
	const [isVisible, setIsVisible] = useState(true);

	if (!isVisible) {
		return null;
	}

	return (
		<div className="flex items-center justify-between bg-accent px-4 py-2 text-accent-fg shadow-sm kb-status-banner">
			<div className="flex items-center gap-2 text-[13px] font-medium">
				<span>Hello World! Welcome to Kanban.</span>
			</div>
			<Button
				variant="ghost"
				size="sm"
				onClick={() => setIsVisible(false)}
				className="h-6 w-6 p-0 text-accent-fg hover:bg-white/20 hover:text-accent-fg active:bg-white/30"
				aria-label="Close banner"
			>
				<X size={14} />
			</Button>
		</div>
	);
}
