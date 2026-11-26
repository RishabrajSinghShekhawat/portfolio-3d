import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { livePlayerState } from '../stores/gameStore';
import { sound } from '../systems/soundSystem';

interface CharacterProps {
  groupRef?: React.RefObject<THREE.Group>;
}

export default function Character({ groupRef }: CharacterProps) {
  const internalRef = useRef<THREE.Group>(null!);
  const ref = groupRef ?? internalRef;

  const spineRef = useRef<THREE.Group>(null!);
  const headRef = useRef<THREE.Group>(null!);
  const leftShoulderRef = useRef<THREE.Group>(null!);
  const rightShoulderRef = useRef<THREE.Group>(null!);
  const leftElbowRef = useRef<THREE.Group>(null!);
  const rightElbowRef = useRef<THREE.Group>(null!);
  const leftHipRef = useRef<THREE.Group>(null!);
  const rightHipRef = useRef<THREE.Group>(null!);
  const leftKneeRef = useRef<THREE.Group>(null!);
  const rightKneeRef = useRef<THREE.Group>(null!);

  const stepTimer = useRef(0);

  const jacketMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.65, metalness: 0.2 }),
    []
  );
  const hoodieMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.8, metalness: 0.1 }),
    []
  );
  const pantsMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.7, metalness: 0.2 }),
    []
  );
  const sneakerBaseMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3, metalness: 0.3 }),
    []
  );
  const sneakerSoleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#00d4ff',
        emissive: '#00d4ff',
        emissiveIntensity: 0.8,
        roughness: 0.2,
      }),
    []
  );
  const skinMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#d4a373', roughness: 0.5, metalness: 0.0 }),
    []
  );
  const hairMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#171717', roughness: 0.9 }),
    []
  );
  const neonCyanMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#00d4ff',
        emissive: '#00d4ff',
        emissiveIntensity: 1.8,
        roughness: 0.1,
      }),
    []
  );
  const backpackMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#090d16', roughness: 0.5, metalness: 0.5 }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const isMoving = livePlayerState.isMoving;
    const isRunning = livePlayerState.isRunning;
    const speed = isRunning ? 13 : 8;

    if (!isMoving) {
      const breath = Math.sin(t * 2.2);
      if (spineRef.current) {
        spineRef.current.position.y = 0.85 + breath * 0.02;
        spineRef.current.rotation.z = Math.sin(t * 1.1) * 0.015;
        spineRef.current.rotation.x = 0;
        spineRef.current.rotation.y = 0;
      }
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 0.7) * 0.06;
        headRef.current.rotation.x = breath * 0.01;
      }
      if (leftShoulderRef.current) {
        leftShoulderRef.current.rotation.x = Math.sin(t * 1.5) * 0.03;
        leftShoulderRef.current.rotation.z = 0.1;
      }
      if (rightShoulderRef.current) {
        rightShoulderRef.current.rotation.x = -Math.sin(t * 1.5) * 0.03;
        rightShoulderRef.current.rotation.z = -0.1;
      }
      if (leftElbowRef.current) leftElbowRef.current.rotation.x = 0.35;
      if (rightElbowRef.current) rightElbowRef.current.rotation.x = 0.35;
      if (leftHipRef.current) leftHipRef.current.rotation.x = 0;
      if (rightHipRef.current) rightHipRef.current.rotation.x = 0;
      if (leftKneeRef.current) leftKneeRef.current.rotation.x = 0.05;
      if (rightKneeRef.current) rightKneeRef.current.rotation.x = 0.05;
    } else {
      const cycle = t * speed;
      const armSwing = Math.sin(cycle) * (isRunning ? 0.75 : 0.5);
      const legSwing = Math.sin(cycle) * (isRunning ? 0.8 : 0.55);

      if (spineRef.current) {
        spineRef.current.position.y = 0.85 + Math.abs(Math.sin(cycle)) * (isRunning ? 0.07 : 0.04);
        spineRef.current.rotation.y = -Math.sin(cycle) * 0.08;
        spineRef.current.rotation.x = isRunning ? 0.15 : 0.07;
      }
      if (leftShoulderRef.current) {
        leftShoulderRef.current.rotation.x = armSwing;
        leftShoulderRef.current.rotation.z = 0.12;
      }
      if (rightShoulderRef.current) {
        rightShoulderRef.current.rotation.x = -armSwing;
        rightShoulderRef.current.rotation.z = -0.12;
      }
      if (leftElbowRef.current) {
        leftElbowRef.current.rotation.x = Math.max(0.2, 0.4 + armSwing * 0.4);
      }
      if (rightElbowRef.current) {
        rightElbowRef.current.rotation.x = Math.max(0.2, 0.4 - armSwing * 0.4);
      }
      if (leftHipRef.current) leftHipRef.current.rotation.x = -legSwing;
      if (rightHipRef.current) rightHipRef.current.rotation.x = legSwing;
      if (leftKneeRef.current) {
        leftKneeRef.current.rotation.x = legSwing > 0 ? legSwing * 0.9 : 0.05;
      }
      if (rightKneeRef.current) {
        rightKneeRef.current.rotation.x = -legSwing > 0 ? -legSwing * 0.9 : 0.05;
      }

      stepTimer.current += delta * speed;
      if (stepTimer.current > Math.PI) {
        stepTimer.current = 0;
        sound.playStep();
      }
    }
  });

  return (
    <group ref={ref as React.RefObject<THREE.Group>}>
      {/* LOWER BODY */}
      <group position={[0, 0.7, 0]}>
        <mesh material={pantsMat}>
          <boxGeometry args={[0.34, 0.15, 0.22]} />
        </mesh>
        <mesh position={[0, 0.06, 0.115]} material={neonCyanMat}>
          <boxGeometry args={[0.08, 0.03, 0.02]} />
        </mesh>

        <group ref={leftHipRef} position={[-0.11, -0.05, 0]}>
          <mesh position={[0, -0.18, 0]} material={pantsMat} castShadow>
            <cylinderGeometry args={[0.075, 0.065, 0.36, 8]} />
          </mesh>
          <mesh position={[-0.08, -0.18, 0]} material={pantsMat}>
            <boxGeometry args={[0.03, 0.12, 0.09]} />
          </mesh>
          <group ref={leftKneeRef} position={[0, -0.36, 0]}>
            <mesh position={[0, -0.18, 0]} material={pantsMat}>
              <cylinderGeometry args={[0.065, 0.055, 0.36, 8]} />
            </mesh>
            <group position={[0, -0.34, 0.04]}>
              <mesh position={[0, -0.02, 0]} material={sneakerBaseMat}>
                <boxGeometry args={[0.1, 0.08, 0.22]} />
              </mesh>
              <mesh position={[0, -0.06, 0]} material={sneakerSoleMat}>
                <boxGeometry args={[0.105, 0.025, 0.23]} />
              </mesh>
            </group>
          </group>
        </group>

        <group ref={rightHipRef} position={[0.11, -0.05, 0]}>
          <mesh position={[0, -0.18, 0]} material={pantsMat} castShadow>
            <cylinderGeometry args={[0.075, 0.065, 0.36, 8]} />
          </mesh>
          <mesh position={[0.08, -0.18, 0]} material={pantsMat}>
            <boxGeometry args={[0.03, 0.12, 0.09]} />
          </mesh>
          <group ref={rightKneeRef} position={[0, -0.36, 0]}>
            <mesh position={[0, -0.18, 0]} material={pantsMat}>
              <cylinderGeometry args={[0.065, 0.055, 0.36, 8]} />
            </mesh>
            <group position={[0, -0.34, 0.04]}>
              <mesh position={[0, -0.02, 0]} material={sneakerBaseMat}>
                <boxGeometry args={[0.1, 0.08, 0.22]} />
              </mesh>
              <mesh position={[0, -0.06, 0]} material={sneakerSoleMat}>
                <boxGeometry args={[0.105, 0.025, 0.23]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* UPPER BODY */}
      <group ref={spineRef} position={[0, 0.85, 0]}>
        <mesh position={[0, 0.15, 0]} material={hoodieMat}>
          <boxGeometry args={[0.32, 0.35, 0.21]} />
        </mesh>
        <mesh position={[0, 0.16, 0.01]} material={jacketMat} castShadow>
          <boxGeometry args={[0.36, 0.34, 0.23]} />
        </mesh>
        <mesh position={[0, 0.16, 0.13]} material={neonCyanMat}>
          <boxGeometry args={[0.015, 0.34, 0.01]} />
        </mesh>
        <mesh position={[0, 0.34, -0.02]} material={hoodieMat}>
          <torusGeometry args={[0.11, 0.045, 6, 12]} />
        </mesh>

        <group position={[0, 0.16, -0.15]}>
          <mesh material={backpackMat}>
            <boxGeometry args={[0.26, 0.32, 0.11]} />
          </mesh>
          <mesh position={[0, 0, -0.06]} material={neonCyanMat}>
            <boxGeometry args={[0.03, 0.2, 0.01]} />
          </mesh>
        </group>

        <group ref={headRef} position={[0, 0.44, 0]}>
          <mesh position={[0, -0.05, 0]} material={skinMat}>
            <cylinderGeometry args={[0.06, 0.07, 0.09, 8]} />
          </mesh>
          <mesh position={[0, 0.08, 0]} material={skinMat} castShadow>
            <boxGeometry args={[0.18, 0.2, 0.18]} />
          </mesh>
          <mesh position={[0, 0.18, -0.01]} material={hairMat}>
            <boxGeometry args={[0.2, 0.08, 0.2]} />
          </mesh>
          <mesh position={[0, 0.14, 0.08]} material={hairMat}>
            <boxGeometry args={[0.18, 0.05, 0.05]} />
          </mesh>
          <mesh position={[0, 0.09, 0.095]} material={neonCyanMat}>
            <boxGeometry args={[0.185, 0.045, 0.03]} />
          </mesh>
          <mesh position={[-0.1, 0.08, 0]} material={jacketMat}>
            <cylinderGeometry args={[0.045, 0.045, 0.03, 10]} />
          </mesh>
          <mesh position={[0.1, 0.08, 0]} material={jacketMat}>
            <cylinderGeometry args={[0.045, 0.045, 0.03, 10]} />
          </mesh>
        </group>

        <group ref={leftShoulderRef} position={[-0.22, 0.28, 0]}>
          <mesh position={[0, -0.15, 0]} material={jacketMat}>
            <cylinderGeometry args={[0.065, 0.055, 0.28, 8]} />
          </mesh>
          <group ref={leftElbowRef} position={[0, -0.28, 0]}>
            <mesh position={[0, -0.12, 0]} material={jacketMat}>
              <cylinderGeometry args={[0.055, 0.048, 0.22, 8]} />
            </mesh>
            <mesh position={[0, -0.24, 0]} material={skinMat}>
              <boxGeometry args={[0.05, 0.08, 0.04]} />
            </mesh>
          </group>
        </group>

        <group ref={rightShoulderRef} position={[0.22, 0.28, 0]}>
          <mesh position={[0, -0.15, 0]} material={jacketMat}>
            <cylinderGeometry args={[0.065, 0.055, 0.28, 8]} />
          </mesh>
          <group ref={rightElbowRef} position={[0, -0.28, 0]}>
            <mesh position={[0, -0.12, 0]} material={jacketMat}>
              <cylinderGeometry args={[0.055, 0.048, 0.22, 8]} />
            </mesh>
            <mesh position={[0, -0.24, 0]} material={skinMat}>
              <boxGeometry args={[0.05, 0.08, 0.04]} />
            </mesh>
            <mesh position={[0, -0.21, 0]} material={neonCyanMat}>
              <boxGeometry args={[0.06, 0.02, 0.05]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
