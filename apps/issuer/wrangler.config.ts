import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	alias: {
		snarkjs: "./src/groth16-worker.ts",
		fastfile: "./src/verification-keys.ts",
	},
	assetsDirectory: "../web/dist",
});
