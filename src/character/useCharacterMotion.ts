import { useEffect, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group } from "three";
import type { Gaze } from "../data/types";

type Options = {
  gaze: Gaze;
  discover: boolean;
  reducedMotion: boolean;
};

export function useCharacterMotion(body: RefObject<Group>, head: RefObject<Group | null>, options: Options) {
  const discoverStart = useRef<number | null>(null);
  const invalidate = useThree((state) => state.invalidate);
  const gaze = useRef(options.gaze);
  gaze.current = options.gaze;

  useEffect(() => {
    if (options.discover) discoverStart.current = performance.now();
    invalidate();
  }, [options.discover, options.gaze, invalidate]);

  useFrame((state, delta) => {
    const bodyGroup = body.current;
    if (!bodyGroup) return;

    const pointer = state.pointer;
    const target = gaze.current;
    let notice = 0;

    if (!options.reducedMotion && discoverStart.current != null) {
      const elapsed = (performance.now() - discoverStart.current) / 1000;
      if (elapsed < 1.45) notice = Math.sin((elapsed / 1.45) * Math.PI);
    }

    const yaw = (options.reducedMotion ? 0 : pointer.x * 0.16) + target.yaw;
    const pitch = (options.reducedMotion ? 0 : -pointer.y * 0.08) + target.pitch - notice * 0.42;
    const ease = options.reducedMotion ? 1 : 1 - Math.pow(0.001, delta);

    bodyGroup.rotation.y += (yaw * 0.22 - bodyGroup.rotation.y) * ease;
    const breath = options.reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.5) * 0.012;
    bodyGroup.position.y = -0.95 + breath + notice * 0.045;

    const headGroup = head.current;
    if (headGroup) {
      headGroup.rotation.y += (yaw - headGroup.rotation.y) * ease;
      headGroup.rotation.x += (pitch - headGroup.rotation.x) * ease;
    }

  });
}
