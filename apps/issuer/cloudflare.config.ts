import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
	accountId: "c07a7e704db1808e1fff91bed2b1cd49",
	worker: {
		name: "attest-demo",
		compatibilityDate: "2026-11-17",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "src/index.ts",
		workersDev: false,
		previewUrls: false,
		limits: {
			cpuMs: 30000,
		},
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: [
				"/api/*",
			],
		},
		domains: [
			"attest.gmac.io",
		],
		env: {
			SEPOLIA_RPC_URL: bindings.text("https://ethereum-sepolia-rpc.publicnode.com"),
			SEPOLIA_RPC_URL_SECONDARY: bindings.text("https://sepolia.gateway.tenderly.co"),
			DEMO_PEP_ISSUER: bindings.text("https://attest.gmac.io/api/demo-pep"),
			DEMO_PEP_VERIFIER: bindings.text("{\"issuer\":\"https://verify.attest.gmac.io\",\"endpoint\":\"https://verify.attest.gmac.io/v1/presentations\",\"keys\":[{\"kid\":\"verifier-2026-11-22-42cfda23\",\"publicKey\":{\"kty\":\"EC\",\"crv\":\"P-256\",\"x\":\"0ZxfLD-kG38b8hniAgnQr4QQWQXkToXQkaidV3ZlYM0\",\"y\":\"EptB6i8fEPRAExJdUkygLeXJmZlb_SNILngLU40r-PI\"}}],\"requirements\":[{\"id\":\"demo.insurance.cgl.min-2m\",\"digest\":\"2251414534a86a6cbe9b53d6a030b6fbe4437f8d1e7341ec0bc91246846b3d20\"}]}"),
			DEMO_PEP_IDENTITY_PROVIDERS: bindings.text("[]"),
			DEMO_PEP_ANCHOR: bindings.text("{\"chainId\":11155111,\"address\":\"0x7020EE914B517Da8F7F8D42Dc436763898FaA8Ad\",\"logId\":\"0x6b0b609dfc1698b1d74ce391632963f26f2e8e658f85b133594967a3145a054c\"}"),
			INSTITUTIONS: bindings.durableObject({
				worker: "attest-demo",
				exportName: "InstitutionService",
			}),
			DEMO_PEP: bindings.durableObject({
				worker: "attest-demo",
				exportName: "DemoPepService",
			}),
			DEMO_PEP_TOKEN_LIMITER: bindings.rateLimit({
				namespace: "2001",
				simple: {
					limit: 10,
					period: 60,
				},
			}),
			DEMO_PEP_API_LIMITER: bindings.rateLimit({
				namespace: "2002",
				simple: {
					limit: 60,
					period: 60,
				},
			}),
			ASSETS: bindings.assets(),
		},
		exports: {
			InstitutionService: exports.durableObject({
				storage: "sqlite",
			}),
			DemoPepService: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
