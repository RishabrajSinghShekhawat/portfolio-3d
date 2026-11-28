import { useRef, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { livePlayerState, useGameStore } from '../stores/gameStore';

const MIN_VERTICAL_ANGLE = THREE.MathUtils.degToRad(-25);
const MAX_VERTICAL_ANGLE = THREE.MathUtils.degToRad(72);
const DEFAULT_DISTANCE = 7.0;
const MIN_DISTANCE = 2.8;
const MAX_DISTANCE = 16.0;

const _targetLookAt = new THREE.Vector3();
const _desiredCameraPos = new THREE.Vector3();
const _tempOffset = new THREE.Vector3();

export default function CameraController() {
  const { camera, gl } = useThree();
  const isMobile = useGameStore((s) => s.isMobile);
  const activePanel = useGameStore((s) => s.activePanel);
  const setIsPointerLocked = useGameStore((s) => s.setIsPointerLocked);

  const horizontalAngle = useRef(0);
  const verticalAngle = useRef(THREE.MathUtils.degToRad(18));
  const cameraDistance = useRef(DEFAULT_DISTANCE);
  const targetDistance = useRef(DEFAULT_DISTANCE);

  const isDragging = useRef(false);
  const isPointerLocked = useRef(false);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const lastTouchPos = useRef({ x: 0, y: 0 });

  const currentCameraPos = useRef(new THREE.Vector3(0, 5, 10));
  const currentLookAt = useRef(new THREE.Vector3(0, 1.5, 0));
  const initialized = useRef(false);

  const requestPointerLock = useCallback(() => {
    if (isMobile) return;
    const canvas = gl.domElement;
    if (document.pointerLockElement !== canvas) {
      try {
        const promise = canvas.requestPointerLock?.() as Promise<void> | undefined;
        if (promise && typeof promise.catch === 'function') {
          promise.catch(() => {});
        }
      } catch {
        // Fallback for sandboxed frames
      }
    }
  }, [gl.domElement, isMobile]);

  useEffect(() => {
    if (activePanel && document.pointerLockElement) {
      try {
        document.exitPointerLock();
      } catch {}
    }
  }, [activePanel]);

  useEffect(() => {
    const canvas = gl.domElement;

    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === canvas;
      isPointerLocked.current = locked;
      setIsPointerLocked(locked);
    };

    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, textarea, select')) return;

      isDragging.current = true;
      lastMousePos.current = { x: e.clientX, y: e.clientY };

      if (!isPointerLocked.current && !useGameStore.getState().activePanel) {
        requestPointerLock();
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (isPointerLocked.current) {
        horizontalAngle.current -= e.movementX * 0.0028;
        verticalAngle.current = THREE.MathUtils.clamp(
          verticalAngle.current - e.movementY * 0.0028,
          MIN_VERTICAL_ANGLE,
          MAX_VERTICAL_ANGLE
        );
      } else if (isDragging.current) {
        const dx = e.clientX - lastMousePos.current.x;
        const dy = e.clientY - lastMousePos.current.y;
        lastMousePos.current = { x: e.clientX, y: e.clientY };

        horizontalAngle.current -= dx * 0.0042;
        verticalAngle.current = THREE.MathUtils.clamp(
          verticalAngle.current - dy * 0.0042,
          MIN_VERTICAL_ANGLE,
          MAX_VERTICAL_ANGLE
        );
      }
    };

    const onMouseUp = () => {
      isDragging.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      targetDistance.current = THREE.MathUtils.clamp(
        targetDistance.current + (e.deltaY > 0 ? 0.75 : -0.75),
        MIN_DISTANCE,
        MAX_DISTANCE
      );
    };

    const onContextMenu = (e: Event) => {
      e.preventDefault();
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('wheel', onWheel, { passive: true });
    canvas.addEventListener('contextmenu', onContextMenu);

    return () => {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('contextmenu', onContextMenu);
    };
  }, [gl.domElement, requestPointerLock, setIsPointerLocked]);

  useEffect(() => {
    if (!isMobile) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const touch = e.touches[0];
        if (touch.clientX > window.innerWidth / 2) {
          isDragging.current = true;
          lastTouchPos.current = { x: touch.clientX, y: touch.clientY };
        }
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current || e.touches.length < 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - lastTouchPos.current.x;
      const dy = touch.clientY - lastTouchPos.current.y;
      lastTouchPos.current = { x: touch.clientX, y: touch.clientY };

      horizontalAngle.current -= dx * 0.0055;
      verticalAngle.current = THREE.MathUtils.clamp(
        verticalAngle.current - dy * 0.0055,
        MIN_VERTICAL_ANGLE,
        MAX_VERTICAL_ANGLE
      );
    };

    const onTouchEnd = () => {
      isDragging.current = false;
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [isMobile]);

  useFrame((_, delta) => {
    if (useGameStore.getState().cameraLocked) return;

    const px = livePlayerState.x;
    const py = livePlayerState.y;
    const pz = livePlayerState.z;

    // Only recompute projection matrix while FOV is actively transitioning
    const persCamera = camera as THREE.PerspectiveCamera;
    if (persCamera.isPerspectiveCamera) {
      const targetFov = livePlayerState.isRunning && livePlayerState.isMoving ? 58 : 50;
      if (Math.abs(persCamera.fov - targetFov) > 0.05) {
        persCamera.fov = THREE.MathUtils.lerp(persCamera.fov, targetFov, Math.min(1, delta * 6));
        persCamera.updateProjectionMatrix();
      } else if (persCamera.fov !== targetFov) {
        persCamera.fov = targetFov;
        persCamera.updateProjectionMatrix();
      }
    }

    cameraDistance.current = THREE.MathUtils.lerp(
      cameraDistance.current,
      targetDistance.current,
      Math.min(1, delta * 10)
    );

    _targetLookAt.set(px, py + 1.45, pz);

    const dist = cameraDistance.current;
    const h = horizontalAngle.current;
    const v = verticalAngle.current;

    _tempOffset.set(
      Math.sin(h) * Math.cos(v) * dist,
      Math.sin(v) * dist,
      Math.cos(h) * Math.cos(v) * dist
    );

    _desiredCameraPos.copy(_targetLookAt).add(_tempOffset);
    if (_desiredCameraPos.y < py + 0.5) _desiredCameraPos.y = py + 0.5;
    if (_desiredCameraPos.y < 0.6) _desiredCameraPos.y = 0.6;

    if (!initialized.current) {
      currentCameraPos.current.copy(_desiredCameraPos);
      currentLookAt.current.copy(_targetLookAt);
      camera.position.copy(currentCameraPos.current);
      camera.lookAt(currentLookAt.current);
      initialized.current = true;
      return;
    }

    const posDamping = Math.min(1, delta * 14);
    currentCameraPos.current.lerp(_desiredCameraPos, posDamping);

    const lookDamping = Math.min(1, delta * 18);
    currentLookAt.current.lerp(_targetLookAt, lookDamping);

    camera.position.copy(currentCameraPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
