import { Hand } from "lucide-react";
import type { ReactElement } from "react";

export function HelloWorldBanner(): ReactElement {
	return (
		<div className="flex items-center justify-center gap-2 bg-accent px-4 py-2 text-sm font-medium text-white">
			<Hand size={16} />
			<span>Hello World</span>
		</div>
	);
}
