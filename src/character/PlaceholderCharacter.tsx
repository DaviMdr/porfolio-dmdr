import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import type { Gaze } from "../data/types";
import { useCharacterMotion } from "./useCharacterMotion";

type Props = {
  gaze: Gaze;
  discover: boolean;
  reducedMotion: boolean;
};

const skin = "#f3c4a6";
const hair = "#1b1418";
const shirt = "#17161c";
const frame = "#1c1e26";
const pupil = "#1a1420";

const hairTufts: Array<[number, number, number, number]> = [
  [0, 0.34, -0.02, 0.18],
  [-0.16, 0.3, 0.02, 0.15],
  [0.17, 0.28, 0.0, 0.16],
  [-0.08, 0.36, -0.1, 0.13],
  [0.1, 0.34, -0.12, 0.14],
  [0, 0.3, 0.12, 0.11],
  [-0.14, 0.22, 0.16, 0.09],
  [0.15, 0.2, 0.15, 0.1],
  [-0.28, 0.16, 0.0, 0.13],
  [0.29, 0.14, -0.02, 0.14],
  [-0.3, 0.02, -0.04, 0.11],
  [0.31, 0.0, -0.06, 0.12],
  [-0.22, 0.26, -0.1, 0.12],
  [0.22, 0.24, -0.12, 0.13],
  [0.02, 0.38, 0.04, 0.12],
  [-0.24, 0.08, 0.08, 0.1],
  [0.24, 0.06, 0.06, 0.1],
];

export function PlaceholderCharacter({ gaze, discover, reducedMotion }: Props) {
  const body = useRef<Group>(null);
  const head = useRef<Group>(null);
  const lids = useRef<Group>(null);
  const blink = useRef({ time: 0, next: 1.8 });

  useCharacterMotion(body, head, { gaze, discover, reducedMotion });

  useFrame((_, delta) => {
    const lid = lids.current;
    if (!lid) return;
    if (reducedMotion) {
      lid.scale.y = 0.55;
      return;
    }
    blink.current.time += delta;
    let closed = 0.55;
    const local = blink.current.time - blink.current.next;
    if (local > 0 && local < 0.14) {
      const half = local < 0.07 ? local / 0.07 : 1 - (local - 0.07) / 0.07;
      closed = 0.55 + half * 0.45;
    } else if (local >= 0.14) {
      blink.current.next = blink.current.time + 2.4 + Math.random() * 2.6;
    }
    lid.scale.y = closed;
  });

  return (
    <group ref={body} position={[0.04, -0.95, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.05, 0.02, 0.35]}>
        <circleGeometry args={[1.05, 40]} />
        <meshStandardMaterial color="#100e16" roughness={1} />
      </mesh>

      <mesh position={[0, 0.72, 0]} scale={[1.05, 1, 0.86]}>
        <capsuleGeometry args={[0.34, 0.46, 8, 18]} />
        <meshStandardMaterial color={shirt} roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.05, 0.02]}>
        <cylinderGeometry args={[0.09, 0.11, 0.14, 16]} />
        <meshStandardMaterial color={skin} roughness={0.55} />
      </mesh>

      <mesh position={[-0.4, 0.86, 0.04]} rotation={[0.35, 0, 0.55]}>
        <capsuleGeometry args={[0.07, 0.22, 6, 10]} />
        <meshStandardMaterial color={shirt} roughness={0.78} />
      </mesh>
      <mesh position={[0.4, 0.84, 0.08]} rotation={[0.7, 0, -0.4]}>
        <capsuleGeometry args={[0.07, 0.2, 6, 10]} />
        <meshStandardMaterial color={shirt} roughness={0.78} />
      </mesh>

      <group position={[-0.05, 1.05, 0.5]}>
        <mesh position={[-0.16, -0.16, -0.08]} rotation={[0.4, 0.2, 0.9]}>
          <capsuleGeometry args={[0.05, 0.22, 6, 10]} />
          <meshStandardMaterial color={shirt} roughness={0.78} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial color={skin} roughness={0.5} />
        </mesh>
        <mesh position={[-0.07, 0.02, 0.05]} scale={[0.65, 0.8, 0.65]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color={skin} roughness={0.5} />
        </mesh>
      </group>

      <group ref={head} position={[0.02, 1.4, 0.05]}>
        <mesh scale={[1, 1.04, 0.94]}>
          <sphereGeometry args={[0.34, 40, 40]} />
          <meshStandardMaterial color={skin} roughness={0.52} />
        </mesh>

        {hairTufts.map(([x, y, z, radius], index) => (
          <mesh key={index} position={[x, y, z]}>
            <sphereGeometry args={[radius, 16, 16]} />
            <meshStandardMaterial color={hair} roughness={0.9} />
          </mesh>
        ))}

        <mesh position={[-0.3, -0.02, 0.02]} scale={[0.45, 0.7, 0.35]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={skin} roughness={0.55} />
        </mesh>
        <mesh position={[0.3, -0.02, 0.02]} scale={[0.45, 0.7, 0.35]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={skin} roughness={0.55} />
        </mesh>

        <mesh position={[-0.1, 0.13, 0.3]} rotation={[0, 0, 0.45]} scale={[1.15, 0.34, 0.4]}>
          <boxGeometry args={[0.12, 0.04, 0.02]} />
          <meshStandardMaterial color={hair} roughness={0.8} />
        </mesh>
        <mesh position={[0.11, 0.13, 0.3]} rotation={[0, 0, -0.4]} scale={[1.15, 0.34, 0.4]}>
          <boxGeometry args={[0.12, 0.04, 0.02]} />
          <meshStandardMaterial color={hair} roughness={0.8} />
        </mesh>

        <mesh position={[-0.1, 0.01, 0.29]} scale={[1.15, 0.82, 0.42]}>
          <sphereGeometry args={[0.062, 18, 18]} />
          <meshStandardMaterial color="#f7f4ef" roughness={0.28} />
        </mesh>
        <mesh position={[0.11, 0.01, 0.29]} scale={[1.15, 0.82, 0.42]}>
          <sphereGeometry args={[0.062, 18, 18]} />
          <meshStandardMaterial color="#f7f4ef" roughness={0.28} />
        </mesh>
        <mesh position={[-0.09, 0.0, 0.315]}>
          <sphereGeometry args={[0.032, 14, 14]} />
          <meshStandardMaterial color={pupil} roughness={0.35} />
        </mesh>
        <mesh position={[0.12, 0.0, 0.315]}>
          <sphereGeometry args={[0.032, 14, 14]} />
          <meshStandardMaterial color={pupil} roughness={0.35} />
        </mesh>

        <group ref={lids} position={[0, 0.04, 0.33]} scale={[1, 0.55, 1]}>
          <mesh position={[-0.11, 0, 0]}>
            <boxGeometry args={[0.13, 0.1, 0.02]} />
            <meshStandardMaterial color={skin} />
          </mesh>
          <mesh position={[0.11, 0, 0]}>
            <boxGeometry args={[0.13, 0.1, 0.02]} />
            <meshStandardMaterial color={skin} />
          </mesh>
        </group>

        <mesh position={[-0.11, 0.02, 0.345]} rotation={[0.12, 0, 0]}>
          <torusGeometry args={[0.09, 0.012, 10, 28]} />
          <meshStandardMaterial color={frame} metalness={0.25} roughness={0.4} />
        </mesh>
        <mesh position={[0.11, 0.02, 0.345]} rotation={[0.12, 0, 0]}>
          <torusGeometry args={[0.09, 0.012, 10, 28]} />
          <meshStandardMaterial color={frame} metalness={0.25} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.02, 0.35]}>
          <boxGeometry args={[0.045, 0.012, 0.012]} />
          <meshStandardMaterial color={frame} metalness={0.25} roughness={0.4} />
        </mesh>
        <mesh position={[-0.2, 0.03, 0.22]} rotation={[0, 0.5, 0.1]}>
          <boxGeometry args={[0.08, 0.012, 0.012]} />
          <meshStandardMaterial color={frame} />
        </mesh>
        <mesh position={[0.2, 0.03, 0.22]} rotation={[0, -0.5, -0.1]}>
          <boxGeometry args={[0.08, 0.012, 0.012]} />
          <meshStandardMaterial color={frame} />
        </mesh>

        <mesh position={[0, -0.155, 0.33]} rotation={[0.15, 0, 0.08]}>
          <boxGeometry args={[0.07, 0.012, 0.012]} />
          <meshStandardMaterial color="#6a4038" roughness={0.6} />
        </mesh>
      </group>

      <group position={[0.22, 0.46, 0.78]} rotation={[-0.78, -0.18, 0.04]}>
        <mesh position={[0, -0.01, 0.02]}>
          <boxGeometry args={[0.7, 0.03, 0.44]} />
          <meshStandardMaterial color="#23232e" roughness={0.45} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.18, -0.18]}>
          <boxGeometry args={[0.66, 0.4, 0.025]} />
          <meshStandardMaterial color="#14151f" emissive="#6d5cff" emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
        <mesh position={[-0.1, 0.18, -0.16]} rotation={[0, 0, 0.55]}>
          <boxGeometry args={[0.12, 0.022, 0.006]} />
          <meshBasicMaterial color="#d4c8ff" />
        </mesh>
        <mesh position={[-0.1, 0.18, -0.16]} rotation={[0, 0, -0.55]}>
          <boxGeometry args={[0.12, 0.022, 0.006]} />
          <meshBasicMaterial color="#d4c8ff" />
        </mesh>
        <mesh position={[0.02, 0.18, -0.16]} rotation={[0, 0, 0.5]}>
          <boxGeometry args={[0.14, 0.022, 0.006]} />
          <meshBasicMaterial color="#d4c8ff" />
        </mesh>
        <mesh position={[0.13, 0.18, -0.16]} rotation={[0, 0, 0.55]}>
          <boxGeometry args={[0.12, 0.022, 0.006]} />
          <meshBasicMaterial color="#d4c8ff" />
        </mesh>
        <mesh position={[0.13, 0.18, -0.16]} rotation={[0, 0, -0.55]}>
          <boxGeometry args={[0.12, 0.022, 0.006]} />
          <meshBasicMaterial color="#d4c8ff" />
        </mesh>
      </group>
    </group>
  );
}
