import type { ReactElement } from "react";

export function HelloWorldBanner(): ReactElement {
	return (
		<section className="border-b border-border bg-surface-1 px-4 py-3 text-center">
			<p className="text-sm font-semibold tracking-wide text-text-primary">Hello World</p>
		</section>
	);
}
