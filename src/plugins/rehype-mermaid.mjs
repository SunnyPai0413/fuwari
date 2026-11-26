import { visit } from "unist-util-visit";

// Run before Expressive Code so Mermaid definitions remain plain text.
export function rehypeMermaid() {
	return (tree) => {
		visit(tree, "element", (node) => {
			if (node.tagName !== "pre" || node.children.length !== 1) return;

			const code = node.children[0];
			if (
				code.type !== "element" ||
				code.tagName !== "code" ||
				!code.properties.className?.includes("language-mermaid")
			) return;

			node.properties.className = ["mermaid"];
			node.children = code.children;
		});
	};
}
