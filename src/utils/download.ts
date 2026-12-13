/** Triggers the download of a URL (data or object URL) with the given file name. */
export function downloadUrl(url: string, fileName: string): void {
	const link = document.createElement('a');
	link.href = url;
	link.download = fileName;
	link.rel = 'noopener';
	document.body.append(link);
	link.click();
	link.remove();
}

/** Downloads text content as a file. */
export function downloadText(content: string, fileName: string, mimeType: string): void {
	const url = URL.createObjectURL(new Blob([content], { type: `${mimeType};charset=utf-8` }));
	downloadUrl(url, fileName);
	setTimeout(() => URL.revokeObjectURL(url), 0);
}

/** Opens the browser file picker and resolves with the text of the chosen file (or null). */
export function pickTextFile(accept: string): Promise<string | null> {
	return new Promise((resolve) => {
		const input = document.createElement('input');
		input.type = 'file';
		input.accept = accept;
		input.addEventListener('change', () => {
			const file = input.files?.[0];
			if (!file) return resolve(null);
			file.text().then(resolve, () => resolve(null));
		});
		input.addEventListener('cancel', () => resolve(null));
		input.click();
	});
}
