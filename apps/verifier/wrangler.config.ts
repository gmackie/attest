import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	alias: {
		snarkjs: "../issuer/src/groth16-worker.ts",
		fastfile: "../issuer/src/verification-keys.ts",
	},
});
