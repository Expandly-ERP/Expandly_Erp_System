import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig(({ command }) => ({
	base: command === "build" ? "/assets/expandly_erp/" : "/",
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: { "@": path.resolve(import.meta.dirname, "src") },
	},
	build: {
		outDir: path.resolve(import.meta.dirname, "../public"),
		emptyOutDir: false,
		rollupOptions: {
			output: {
				entryFileNames: "js/expandly_frontend.js",
				assetFileNames: (asset) =>
					(asset.names?.[0] ?? asset.name ?? "").endsWith(".css")
						? "css/expandly_frontend.css"
						: "assets/[name]-[hash][extname]",
			},
		},
	},
	test: {
		environment: "jsdom",
		setupFiles: ["./src/test/setup.ts"],
		include: ["src/**/*.test.{ts,tsx}"],
		css: false,
	},
}));
