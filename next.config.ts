import path from "node:path";
import type { NextConfig } from "next";

// @splinetool/runtime ships broken relative asset references for its
// optional Draco decoder and CSG (boolean) wasm modules — the files either
// don't exist in the published package or were renamed at build time. Our
// hero scene doesn't use Draco-compressed meshes, so the decoder can safely
// be stubbed out; the boolean/CSG wasm is redirected to the real file that
// does ship, just under a different name.
const splineAssetAliasesRelative: Record<string, string> = {
  "../libs/draco/draco_decoder.js": "./src/spline-stubs/empty.js",
  "../libs/draco/draco_wasm_wrapper.js": "./src/spline-stubs/empty.js",
  "../libs/draco/gltf/draco_wasm_wrapper.js": "./src/spline-stubs/empty.js",
  "../libs/draco/draco_decoder.wasm": "./src/spline-stubs/empty.wasm",
  "../libs/draco/gltf/draco_decoder.wasm": "./src/spline-stubs/empty.wasm",
  "boolean_wasm_bg.wasm": "./node_modules/@splinetool/runtime/build/boolean.wasm",
};

const splineAssetAliasesAbsolute: Record<string, string> = Object.fromEntries(
  Object.entries(splineAssetAliasesRelative).map(([key, value]) => [
    key,
    path.resolve(value),
  ])
);

const nextConfig: NextConfig = {
  // Next.js dev server blocks cross-origin requests to dev-only resources
  // (HMR websocket, on-demand chunks) by default. Without this, opening the
  // "Network" dev URL from another device (phone, other browser) silently
  // fails to load anything fetched after the initial page — e.g. the Spline
  // 3D chunk never loads. Add any other LAN IP you test from to this list.
  allowedDevOrigins: ["192.168.1.109", "10.30.1.176", "192.168.1.20", "172.20.10.11"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  turbopack: {
    resolveAlias: splineAssetAliasesRelative,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      ...splineAssetAliasesAbsolute,
    };
    return config;
  },
};

export default nextConfig;
