globalThis.addEventListener("DOMContentLoaded", () => {
	if (typeof globalThis.Rellax !== "function") {
		console.error("Rellax is not loaded. Check rallax.min.js include path.");
		return;
	}

	globalThis.rellaxInstance = new globalThis.Rellax(".rellax");
});