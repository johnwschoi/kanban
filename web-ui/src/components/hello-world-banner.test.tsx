import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { HelloWorldBanner } from "./hello-world-banner";

describe("HelloWorldBanner", () => {
	let container: HTMLDivElement | null = null;
	let root: Root | null = null;

	beforeEach(() => {
		container = document.createElement("div");
		document.body.appendChild(container);
		root = createRoot(container);
	});

	afterEach(() => {
		if (root) {
			act(() => {
				root?.unmount();
			});
		}
		if (container) {
			document.body.removeChild(container);
		}
		container = null;
		root = null;
	});

	it("renders the welcome message", () => {
		act(() => {
			root?.render(<HelloWorldBanner />);
		});
		expect(document.body.textContent).toContain("Hello World! Welcome to Kanban");
	});

	it("dismisses the banner when the close button is clicked", () => {
		act(() => {
			root?.render(<HelloWorldBanner />);
		});
		expect(document.body.textContent).toContain("Hello World! Welcome to Kanban");

		const closeButton = document.querySelector('button[aria-label="Close banner"]');
		expect(closeButton).toBeDefined();

		act(() => {
			closeButton?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
		});

		expect(document.body.textContent).not.toContain("Hello World! Welcome to Kanban");
	});
});
