import { useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Vector3, type Group } from "three";
import type { Gaze } from "../data/types";
import { useCharacterMotion } from "./useCharacterMotion";

type Props = {
  url: string;
  gaze: Gaze;
  discover: boolean;
  reducedMotion: boolean;
};

export function GlbCharacter({ url, gaze, discover, reducedMotion }: Props) {
  const body = useRef<Group>(null);
  const head = useRef<Group>(null);
  const { scene } = useGLTF(url);
  const clone = useMemo(() => scene.clone(true), [scene]);

  useLayoutEffect(() => {
    const box = new Box3().setFromObject(clone);
    const size = new Vector3();
    const center = new Vector3();
    box.getSize(size);
    box.getCenter(center);
    const max = Math.max(size.x, size.y, size.z) || 1;
    const scale = 1.7 / max;
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
  }, [clone]);

  useCharacterMotion(body, head, { gaze, discover, reducedMotion });

  return (
    <group ref={body} position={[0.08, -0.95, 0]}>
      <group ref={head}>
        <primitive object={clone} />
      </group>
    </group>
  );
}
