import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import type { Gaze } from "../data/types";
import { GlbCharacter } from "./GlbCharacter";
import { PlaceholderCharacter } from "./PlaceholderCharacter";
import { StageBoundary } from "./StageBoundary";

const MODEL_URL = `${import.meta.env.BASE_URL}models/character.glb`;

type Props = {
  gaze: Gaze;
  discover: boolean;
  reducedMotion: boolean;
};

export function CharacterStage({ gaze, discover, reducedMotion }: Props) {
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 980px)");
    const apply = () => setCompact(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(MODEL_URL, { signal: controller.signal })
      .then((response) => {
        const type = response.headers.get("content-type") || "";
        if (response.ok && !type.includes("text/html")) setModelUrl(MODEL_URL);
      })
      .catch(() => {
        setModelUrl(null);
      });
    return () => controller.abort();
  }, []);

  return (
    <StageBoundary fallback={<CssCharacter />}>
      <Canvas
        className="stage-canvas"
        dpr={compact ? 1 : [1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
        camera={{ position: [0.08, 0.28, 3.15], fov: 30 }}
        gl={{ antialias: !compact, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl, camera }) => {
          gl.setClearColor(0x000000, 0);
          camera.lookAt(0.05, 0.18, 0);
        }}
      >
        <ambientLight intensity={0.62} />
        <directionalLight position={[2.4, 3.1, 3.2]} intensity={1.45} color="#f6f3ff" />
        <directionalLight position={[-2.2, 1.4, -1.2]} intensity={0.38} color="#7f8cff" />
        <pointLight position={[0.15, 0.55, 1.3]} intensity={1.1} color="#8b6cff" distance={4.5} />
        <Suspense fallback={null}>
          {modelUrl ? (
            <GlbCharacter url={modelUrl} gaze={gaze} discover={discover} reducedMotion={reducedMotion} />
          ) : (
            <PlaceholderCharacter gaze={gaze} discover={discover} reducedMotion={reducedMotion} />
          )}
        </Suspense>
      </Canvas>
    </StageBoundary>
  );
}

function CssCharacter() {
  return (
    <div className="css-character" aria-hidden="true">
      <span className="css-head" />
      <span className="css-body" />
    </div>
  );
}
