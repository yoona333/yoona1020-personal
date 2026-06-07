"use client";

import { Globe3D, type GlobeMarker } from "@/components/ui/3d-globe";

const marker = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="15" fill="${color}" fill-opacity="0.28"/>
      <circle cx="16" cy="16" r="8" fill="${color}"/>
      <circle cx="16" cy="16" r="4" fill="#ffffff" fill-opacity="0.72"/>
    </svg>
  `)}`;

const nodes: GlobeMarker[] = [
  {
    label: "Yoona · Jiangxi",
    lat: 29.7,
    lng: 115.99,
    src: marker("#e879f9"),
    size: 0.075,
  },
  {
    label: "ZAMA FHE",
    lat: 48.85,
    lng: 2.35,
    src: marker("#c4b5fd"),
    size: 0.075,
  },
  {
    label: "EIP-7702",
    lat: 37.77,
    lng: -122.42,
    src: marker("#5eead4"),
    size: 0.075,
  },
  {
    label: "Chainlink VRF",
    lat: 40.71,
    lng: -74.01,
    src: marker("#93c5fd"),
    size: 0.075,
  },
  {
    label: "Uniswap MVP",
    lat: 1.35,
    lng: 103.82,
    src: marker("#fda4af"),
    size: 0.075,
  },
  {
    label: "AI Agent",
    lat: 35.68,
    lng: 139.65,
    src: marker("#fcd34d"),
    size: 0.075,
  },
];

export function HeroGlobe() {
  return (
    <div className="relative min-h-[360px] w-full overflow-hidden lg:min-h-[440px]">
      <Globe3D
        markers={nodes}
        className="h-[360px] lg:h-[440px]"
        config={{
          radius: 2,
          textureUrl: "/globe/earth-blue-marble.jpg",
          bumpMapUrl: "/globe/earth-topology.png",
          showAtmosphere: true,
          atmosphereColor: "#8b5cf6",
          atmosphereIntensity: 0.42,
          atmosphereBlur: 3.1,
          bumpScale: 0.7,
          autoRotateSpeed: 0.42,
          enableZoom: false,
          enablePan: false,
          minDistance: 5,
          maxDistance: 10,
          markerSize: 0.055,
          showWireframe: false,
          wireframeColor: "#a78bfa",
          ambientIntensity: 0.74,
          pointLightIntensity: 2.1,
          backgroundColor: null,
        }}
      />
      <div className="pointer-events-none absolute left-4 top-6 rounded-lg border border-white/10 bg-black/24 px-3 py-2 text-xs font-medium text-white/78 backdrop-blur-md">
        AI × Web3 project network
      </div>
      <div className="pointer-events-none absolute bottom-6 left-4 right-4 grid gap-2 sm:left-auto sm:w-72">
        {nodes.slice(0, 4).map((node) => (
          <div
            key={node.label}
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/28 px-3 py-2 text-xs text-white/76 backdrop-blur-md"
          >
            <span className="h-2 w-2 shrink-0 rounded-sm bg-violet-200" />
            <span>{node.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
