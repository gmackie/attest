import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
	accountId: "c07a7e704db1808e1fff91bed2b1cd49",
	worker: {
		name: "attest-verifier",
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
		domains: [
			"verify.attest.gmac.io",
		],
		env: {
			VERIFIER_ID: bindings.text("https://verify.attest.gmac.io"),
			SEPOLIA_RPC_URL: bindings.text("https://ethereum-sepolia-rpc.publicnode.com"),
			SEPOLIA_RPC_URL_SECONDARY: bindings.text("https://sepolia.gateway.tenderly.co"),
			CHAIN_FINALITY: bindings.text("confirmations:3"),
			TRUSTED_PEPS: bindings.text("[{\"issuer\":\"https://attest.gmac.io/api/demo-pep\",\"keys\":[{\"kid\":\"demo-pep-request-2026-11-22-221d3da8\",\"publicKey\":{\"kty\":\"EC\",\"crv\":\"P-256\",\"x\":\"UXXfYoggNT11exzmSRTBZuJj0n4ejL-BFsx55vew1cw\",\"y\":\"sb9ioOiFtrryTQrncSzZ9kS0oltgh--oNZONkweuicM\"}}]},{\"issuer\":\"https://gatekeeper.gmac.io/tenants/attest-demo\",\"keys\":[{\"kid\":\"attest-demo-2026-11-22-59dd6263\",\"publicKey\":{\"kty\":\"EC\",\"crv\":\"P-256\",\"x\":\"l8XdRu99I9WxJynueg5u9GjiGGLROiT12lRFpXDPRMk\",\"y\":\"4UWkEu7tROGx1hpiG20Kd-jxRkOg6uWXJKeb-NEXlKE\"}}]}]"),
			IDENTITY_PROVIDERS: bindings.text("[{\"issuer\":\"https://attest.gmac.io/api/demo-pep/identity\",\"jwksUri\":\"https://attest.gmac.io/api/demo-pep/identity/jwks\",\"audience\":\"https://verify.attest.gmac.io\",\"clientId\":\"attest-vendor-portal-demo\",\"bindingTtlMs\":86400000},{\"issuer\":\"https://gatekeeper.gmac.io/demo-idp\",\"jwksUri\":\"https://gatekeeper.gmac.io/demo-idp/jwks.json\",\"audience\":\"https://gatekeeper.gmac.io/api\",\"clientId\":\"gatekeeper-demo\",\"bindingTtlMs\":86400000}]"),
			CORS_ORIGINS: bindings.text("[\"https://attest.gmac.io\"]"),
			REPLAY: bindings.durableObject({
				worker: "attest-verifier",
				exportName: "ReplayStore",
			}),
			ENROLLMENTS: bindings.durableObject({
				worker: "attest-verifier",
				exportName: "EnrollmentStore",
			}),
			CF_VERSION_METADATA: bindings.versionMetadata(),
			ENROLLMENT_RATE_LIMITER: bindings.rateLimit({
				namespace: "2101",
				simple: {
					limit: 10,
					period: 60,
				},
			}),
		},
		exports: {
			ReplayStore: exports.durableObject({
				storage: "sqlite",
			}),
			EnrollmentStore: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
