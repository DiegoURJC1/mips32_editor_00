/** Message catalog of the interface, such as `src/i18n/locales/en-US.ts`. */
export type Catalog = { readonly [key: string]: string | Catalog };

export function escapeHtml(text: string): string {
	return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Message of a catalog by its dot-separated path; unknown paths are an error, not a blank. */
export function lookup(catalog: Catalog, path: string): string {
	const value = path
		.split('.')
		.reduce<string | Catalog | undefined>(
			(node, key) => (typeof node === 'object' ? node[key] : undefined),
			catalog,
		);
	if (typeof value !== 'string') throw new Error(`Unknown interface message "${path}"`);
	return value;
}

interface MarkupOptions {
	/** HTML of the keycap of a key id. */
	keycap: (key: string) => string;
	/** Interface messages for `{app:…}`. */
	messages: Catalog;
	/** Values for `{{name}}`. */
	values: Readonly<Record<string, string>>;
}

/**
 * Turns a text of the guide into HTML: it is escaped, then `{{name}}`, `{app:key}`, `**bold**`,
 * `` `code` `` and `[[key]]` are replaced (see `content/en-US.ts`).
 */
export function createMarkup({ keycap, messages, values }: MarkupOptions) {
	return (text: string): string =>
		escapeHtml(text)
			.replace(/\{\{(\w+)\}\}/g, (_, name: string) => {
				const value = values[name];
				if (value === undefined) throw new Error(`Unknown value "{{${name}}}" in "${text}"`);
				return escapeHtml(value);
			})
			.replace(/\{app:([\w.]+)\}/g, (_, path: string) => escapeHtml(lookup(messages, path)))
			.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
			.replace(/`(.+?)`/g, '<code>$1</code>')
			.replace(/\[\[(\w+)\]\]/g, (_, key: string) => keycap(key));
}
