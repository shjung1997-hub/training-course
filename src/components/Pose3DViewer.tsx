import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Play, Pause, Columns2, Rotate3d, Gauge } from 'lucide-react';
import type { Exercise } from '../types/fitness';
import { createVolumetricStudentRig } from '../three/humanRig';
import { applyExercisePose } from '../three/exerciseAnimations';

export type CameraViewMode = 'dual' | 'orbit-3d' | 'orbit-front' | 'orbit-side';

interface Pose3DViewerProps {
  exercise: Exercise;
  jerseyColorHex?: number;
  heightClass?: string;
}

// Reusable pre-allocated math targets (zero GC in render loop)
const _camTargetPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3(0, 0.74, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const Pose3DViewer: React.FC<Pose3DViewerProps> = ({
  exercise,
  jerseyColorHex = 0x0284c7,
  heightClass = 'h-[300px] sm:h-[340px]',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [viewMode, setViewMode] = useState<CameraViewMode>(
    exercise.needsDualView ? 'dual' : 'orbit-3d'
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [slowMotion, setSlowMotion] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  // Sync default dual-view automatically when switching to a difficult exercise
  useEffect(() => {
    setViewMode(exercise.needsDualView ? 'dual' : 'orbit-3d');
  }, [exercise.id, exercise.needsDualView]);

  // Live mutable refs so Three.js loop never tears down on UI state changes
  const stateRef = useRef({
    diagramKey: exercise.diagramKey,
    jerseyColorHex,
    viewMode,
    isPlaying,
    slowMotion,
    presetTransitionActive: false,
  });

  useEffect(() => {
    stateRef.current.diagramKey = exercise.diagramKey;
  }, [exercise.diagramKey]);

  useEffect(() => {
    stateRef.current.jerseyColorHex = jerseyColorHex;
  }, [jerseyColorHex]);

  useEffect(() => {
    stateRef.current.viewMode = viewMode;
    stateRef.current.presetTransitionActive = viewMode !== 'dual';
  }, [viewMode]);

  useEffect(() => {
    stateRef.current.isPlaying = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    stateRef.current.slowMotion = slowMotion;
  }, [slowMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f5f9);
    scene.fog = new THREE.Fog(0xf1f5f9, 5.5, 13);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Lighting rig (Warm key + Cool Hemisphere + Rim)
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0xcbd5e1, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.45);
    keyLight.position.set(2.8, 4.5, 3.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    const d = 1.8;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.7);
    rimLight.position.set(-2.5, 3.0, -3.0);
    scene.add(rimLight);

    // Ground gym court & exercise mat
    const floorGeo = new THREE.CircleGeometry(6, 40);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.85,
      metalness: 0.02,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const matGeo = new THREE.BoxGeometry(1.15, 0.025, 1.85);
    const matMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      roughness: 0.82,
      metalness: 0.02,
    });
    const gymMat = new THREE.Mesh(matGeo, matMat);
    gymMat.position.set(0, 0.005, 0);
    gymMat.receiveShadow = true;
    scene.add(gymMat);

    // Subtle reference line on mat for alignment clarity
    const lineGeo = new THREE.PlaneGeometry(0.02, 1.78);
    const lineMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.6,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const centerLine = new THREE.Mesh(lineGeo, lineMat);
    centerLine.rotation.x = -Math.PI / 2;
    centerLine.position.y = 0.019;
    scene.add(centerLine);

    // Volumetric 3D student rig
    const rig = createVolumetricStudentRig(stateRef.current.jerseyColorHex);
    rig.root.position.y = 0.02;
    scene.add(rig.root);

    // Cameras
    const orbitCam = new THREE.PerspectiveCamera(38, 1, 0.1, 30);
    orbitCam.position.set(1.9, 1.35, 2.35);

    const frontCam = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
    frontCam.position.set(0, 1.05, 2.85);
    frontCam.lookAt(_lookTarget);

    const sideCam = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
    sideCam.position.set(2.85, 1.05, 0);
    sideCam.lookAt(_lookTarget);

    const controls = new OrbitControls(orbitCam, renderer.domElement);
    controls.target.copy(_lookTarget);
    controls.enablePan = false;
    controls.minDistance = 1.6;
    controls.maxDistance = 4.6;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minPolarAngle = 0.2;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;

    controls.addEventListener('start', () => {
      stateRef.current.presetTransitionActive = false;
    });

    const handleResize = () => {
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 300;
      renderer.setSize(w, h, false);
    };
    handleResize();

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, orbitCam);
    }

    let animElapsed = 0;
    let lastTime = performance.now();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    let lastJerseyHex = stateRef.current.jerseyColorHex;

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const rawDt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      const {
        diagramKey,
        jerseyColorHex: currentHex,
        viewMode: mode,
        isPlaying: playing,
        slowMotion: slow,
        presetTransitionActive,
      } = stateRef.current;

      if (currentHex !== lastJerseyHex) {
        rig.setJerseyColor(currentHex);
        lastJerseyHex = currentHex;
      }

      if (playing) {
        animElapsed += rawDt * (slow ? 0.5 : 1.0);
      }
      applyExercisePose(rig, diagramKey, animElapsed);

      const width = container.clientWidth || 400;
      const height = container.clientHeight || 300;

      if (mode === 'dual') {
        controls.enabled = false;
        const halfW = Math.floor(width / 2);

        renderer.setScissorTest(true);

        // Left Viewport: Front View (앞에서 본 자세)
        frontCam.aspect = Math.max(halfW, 1) / Math.max(height, 1);
        frontCam.updateProjectionMatrix();
        renderer.setViewport(0, 0, halfW, height);
        renderer.setScissor(0, 0, halfW, height);
        renderer.render(scene, frontCam);

        // Right Viewport: Side View (옆에서 본 자세)
        const rightW = width - halfW;
        sideCam.aspect = Math.max(rightW, 1) / Math.max(height, 1);
        sideCam.updateProjectionMatrix();
        renderer.setViewport(halfW, 0, rightW, height);
        renderer.setScissor(halfW, 0, rightW, height);
        renderer.render(scene, sideCam);

        renderer.setScissorTest(false);
      } else {
        controls.enabled = true;

        if (presetTransitionActive) {
          if (mode === 'orbit-front') _camTargetPos.set(0, 1.05, 2.8);
          else if (mode === 'orbit-side') _camTargetPos.set(2.8, 1.05, 0);
          else _camTargetPos.set(1.9, 1.35, 2.35);

          const damp = isSoftwareGl ? 1 : 1 - Math.exp(-8 * rawDt);
          orbitCam.position.lerp(_camTargetPos, damp);
          if (orbitCam.position.distanceTo(_camTargetPos) < 0.02) {
            orbitCam.position.copy(_camTargetPos);
            stateRef.current.presetTransitionActive = false;
          }
        }

        controls.update();
        orbitCam.aspect = Math.max(width, 1) / Math.max(height, 1);
        orbitCam.updateProjectionMatrix();
        renderer.setViewport(0, 0, width, height);
        renderer.render(scene, orbitCam);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      frameId = window.setTimeout(tick, 16);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      rig.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      matGeo.dispose();
      matMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="space-y-3">
      {/* Angle Selector Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('dual')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'dual'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5 text-sky-600" />
            <span>앞+옆 나란히</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('orbit-3d')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'orbit-3d'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Rotate3d className="w-3.5 h-3.5 text-slate-700" />
            <span>360° 입체</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('orbit-front')}
            className={`px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'orbit-front'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            정면
          </button>
          <button
            type="button"
            onClick={() => setViewMode('orbit-side')}
            className={`px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'orbit-side'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            측면
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSlowMotion((s) => !s)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              slowMotion
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{slowMotion ? '0.5배 천천히' : '1배속'}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>정지</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>재생</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3D Viewport Container */}
      <div
        className={`relative w-full ${heightClass} rounded-xl overflow-hidden border border-slate-200 bg-slate-100`}
      >
        {contextLost ? (
          <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-slate-600">
            3D 자세 뷰어를 다시 불러오는 중입니다. 페이지를 새로고침하면 복구됩니다.
          </div>
        ) : (
          <div ref={mountRef} className="w-full h-full" />
        )}

        {/* Semantic Overlay Labels (No backdrop-blur over WebGL) */}
        {viewMode === 'dual' ? (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-slate-300/90" />
            <div className="pointer-events-none absolute top-2.5 left-3 px-2.5 py-1 rounded-md bg-white/95 border border-slate-200 text-xs font-bold text-slate-800">
              앞에서 본 자세 (정면)
            </div>
            <div className="pointer-events-none absolute top-2.5 left-[calc(50%+12px)] px-2.5 py-1 rounded-md bg-white/95 border border-slate-200 text-xs font-bold text-slate-800">
              옆에서 본 자세 (측면)
            </div>
          </>
        ) : (
          <div className="pointer-events-none absolute top-2.5 left-3 px-2.5 py-1 rounded-md bg-white/95 border border-slate-200 text-xs font-semibold text-slate-700">
            {viewMode === 'orbit-front'
              ? '정면 보기 · 드래그하여 회전 가능'
              : viewMode === 'orbit-side'
              ? '측면 보기 · 드래그하여 회전 가능'
              : '360° 입체 보기 · 손가락/마우스로 돌려 보세요'}
          </div>
        )}
      </div>

      {/* Angle-Specific Observation Cues */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <span className="font-bold text-sky-700 block mb-0.5">
            앞에서 볼 때 핵심 포인트
          </span>
          <span className="text-slate-700 leading-snug">{exercise.frontCue}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <span className="font-bold text-emerald-700 block mb-0.5">
            옆에서 볼 때 핵심 포인트
          </span>
          <span className="text-slate-700 leading-snug">{exercise.sideCue}</span>
        </div>
      </div>
    </div>
  );
};
