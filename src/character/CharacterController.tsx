import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CapsuleCollider } from '@react-three/rapier';
import type { RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import Character from './Character';
import Hoverboard from './Hoverboard';
import { useKeyboard, getMovementInput } from '../hooks/useKeyboard';
import { livePlayerState, useGameStore } from '../stores/gameStore';

const WALK_SPEED = 5;
const RUN_SPEED = 9;
const HOVERBOARD_SPEED = 15;

const _cameraDirection = new THREE.Vector3();
const _cameraRight = new THREE.Vector3();
const _moveDirection = new THREE.Vector3();
const _targetRotation = new THREE.Quaternion();
const _currentRotation = new THREE.Quaternion();
const _euler = new THREE.Euler();

export default function CharacterController() {
  const rigidBodyRef = useRef<RapierRigidBody>(null!);
  const characterRef = useRef<THREE.Group>(null!);
  const lastJumpTime = useRef(0);
  const mobileJumpConsumed = useRef(false);
  const prevMoving = useRef(false);
  const prevRunning = useRef(false);
  const prevNearbyId = useRef<string | null>(null);

  const keys = useKeyboard();
  const toggleHoverboard = useGameStore((s) => s.toggleHoverboard);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyV' && !e.repeat) {
        const target = e.target as HTMLElement | null;
        if (target?.closest('input, textarea, select')) return;
        toggleHoverboard();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleHoverboard]);

  useFrame((state) => {
    if (!rigidBodyRef.current) return;

    const body = rigidBodyRef.current;
    const store = useGameStore.getState();

    // Handle instant fast-travel / teleportation
    if (store.teleportTarget) {
      const [tx, ty, tz] = store.teleportTarget;
      body.setTranslation({ x: tx, y: ty + 1.2, z: tz }, true);
      body.setLinvel({ x: 0, y: 0, z: 0 }, true);
      livePlayerState.x = tx;
      livePlayerState.y = ty + 1.2;
      livePlayerState.z = tz;
      store.setTeleportTarget(null);
    }

    // Pause movement when modal / lock is active
    if (store.activePanel || store.cameraLocked) {
      if (prevMoving.current) {
        prevMoving.current = false;
        livePlayerState.isMoving = false;
        store.setIsMoving(false);
      }
      if (prevRunning.current) {
        prevRunning.current = false;
        livePlayerState.isRunning = false;
        store.setIsRunning(false);
      }
      return;
    }

    const position = body.translation();
    const velocity = body.linvel();
    const camera = state.camera;

    const grounded = Math.abs(velocity.y) < 1.0 || position.y < 2.2;
    const keyboard = getMovementInput(keys);

    let inputX = keyboard.x + (store.joystickInput.x || 0);
    let inputZ = keyboard.z + (store.joystickInput.y || 0);
    const wantsRun = keyboard.run;
    let wantsJump = keyboard.jump;

    const inputMag = Math.sqrt(inputX * inputX + inputZ * inputZ);
    if (inputMag > 1) {
      inputX /= inputMag;
      inputZ /= inputMag;
    }

    if (store.mobileJump && !mobileJumpConsumed.current) {
      wantsJump = true;
      mobileJumpConsumed.current = true;
      store.setMobileJump(false);
    }
    if (!store.mobileJump) {
      mobileJumpConsumed.current = false;
    }

    const hasInput = Math.abs(inputX) > 0.1 || Math.abs(inputZ) > 0.1;
    const speed = store.isHoverboardActive ? HOVERBOARD_SPEED : wantsRun ? RUN_SPEED : WALK_SPEED;

    camera.getWorldDirection(_cameraDirection);
    _cameraDirection.y = 0;
    _cameraDirection.normalize();
    _cameraRight.crossVectors(_cameraDirection, camera.up).normalize();

    _moveDirection.set(0, 0, 0);
    if (hasInput) {
      _moveDirection.addScaledVector(_cameraDirection, -inputZ);
      _moveDirection.addScaledVector(_cameraRight, inputX);
      _moveDirection.normalize();
    }

    const targetVelX = hasInput ? _moveDirection.x * speed : 0;
    const targetVelZ = hasInput ? _moveDirection.z * speed : 0;

    body.setLinvel(
      {
        x: THREE.MathUtils.lerp(velocity.x, targetVelX, 0.35),
        y: velocity.y,
        z: THREE.MathUtils.lerp(velocity.z, targetVelZ, 0.35),
      },
      true
    );

    const now = performance.now();
    if (wantsJump && grounded && now - lastJumpTime.current > 350) {
      body.applyImpulse({ x: 0, y: 7.5, z: 0 }, true);
      lastJumpTime.current = now;
    }

    if (hasInput && characterRef.current) {
      const targetAngle = Math.atan2(_moveDirection.x, _moveDirection.z);
      _euler.set(0, targetAngle, 0);
      _targetRotation.setFromEuler(_euler);
      _currentRotation.copy(characterRef.current.quaternion);
      _currentRotation.slerp(_targetRotation, 0.15);
      characterRef.current.quaternion.copy(_currentRotation);
    }

    // Write 60Hz transforms to mutable shared object (ZERO React/Zustand re-renders)
    livePlayerState.x = position.x;
    livePlayerState.y = position.y;
    livePlayerState.z = position.z;
    if (characterRef.current) {
      livePlayerState.rotY = characterRef.current.rotation.y;
    }

    const runningNow = hasInput && wantsRun;
    livePlayerState.isMoving = hasInput;
    livePlayerState.isRunning = runningNow;

    if (hasInput !== prevMoving.current) {
      prevMoving.current = hasInput;
      store.setIsMoving(hasInput);
    }
    if (runningNow !== prevRunning.current) {
      prevRunning.current = runningNow;
      store.setIsRunning(runningNow);
    }

    const angvel = body.angvel();
    if (angvel.x !== 0 || angvel.z !== 0) {
      body.setAngvel({ x: 0, y: angvel.y, z: 0 }, true);
    }

    // Proximity check — only trigger Zustand update when nearby ID changes
    let closestId: string | null = null;
    let closestDist = 8;
    for (const loc of store.locations) {
      const dx = position.x - loc.position[0];
      const dz = position.z - loc.position[2];
      const distSq = dx * dx + dz * dz;
      if (distSq < closestDist * closestDist) {
        closestDist = Math.sqrt(distSq);
        closestId = loc.id;
      }
    }

    if (closestId !== prevNearbyId.current) {
      prevNearbyId.current = closestId;
      const loc = closestId ? store.locations.find((l) => l.id === closestId) || null : null;
      store.setNearbyLocation(loc);
    }

    if (position.y < -15) {
      body.setTranslation({ x: 0, y: 2, z: 0 }, true);
      body.setLinvel({ x: 0, y: 0, z: 0 }, true);
    }
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      type="dynamic"
      position={[0, 2, 0]}
      enabledRotations={[false, false, false]}
      linearDamping={0.15}
      angularDamping={1.0}
      mass={1}
      colliders={false}
      friction={0}
    >
      <CapsuleCollider args={[0.5, 0.35]} position={[0, 0.85, 0]} friction={0} />
      <group ref={characterRef}>
        <Character />
        <Hoverboard />
      </group>
    </RigidBody>
  );
}
