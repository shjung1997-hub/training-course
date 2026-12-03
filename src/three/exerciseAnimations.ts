import type { DiagramKey } from '../types/fitness';
import type { HumanRig } from './humanRig';

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothPingPong(phase: number): number {
  // Smooth 0 -> 1 -> 0 cosine curve over [0, 1]
  return 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
}

function resetRig(rig: HumanRig) {
  rig.pelvis.position.set(0, 0.82, 0);
  rig.pelvis.rotation.set(0, 0, 0);
  rig.torso.rotation.set(0, 0, 0);
  rig.chest.rotation.set(0, 0, 0);
  rig.head.rotation.set(0, 0, 0);

  rig.shoulderL.rotation.set(0, 0, 0.08);
  rig.elbowL.rotation.set(0, 0, 0);
  rig.shoulderR.rotation.set(0, 0, -0.08);
  rig.elbowR.rotation.set(0, 0, 0);

  rig.hipL.rotation.set(0, 0, 0.03);
  rig.kneeL.rotation.set(0, 0, 0);
  rig.ankleL.rotation.set(0, 0, 0);

  rig.hipR.rotation.set(0, 0, -0.03);
  rig.kneeR.rotation.set(0, 0, 0);
  rig.ankleR.rotation.set(0, 0, 0);
}

/**
 * Applies anatomically accurate 3D posture animation for each of the 16 PE exercises.
 * @param rig Articulated 3D student rig
 * @param diagramKey Exercise animation key
 * @param elapsedSec Elapsed clock seconds
 */
export function applyExercisePose(
  rig: HumanRig,
  diagramKey: DiagramKey,
  elapsedSec: number
) {
  resetRig(rig);

  // Normalize cycle progress (0..1) per exercise tempo
  switch (diagramKey) {
    case 'squat': {
      const p = smoothPingPong((elapsedSec * 0.42) % 1);
      // Feet shoulder width slightly turned out
      rig.hipL.rotation.set(lerp(-0.08, -1.18, p), 0.14, 0.14);
      rig.hipR.rotation.set(lerp(-0.08, -1.18, p), -0.14, -0.14);
      rig.kneeL.rotation.x = lerp(0.1, 1.56, p);
      rig.kneeR.rotation.x = lerp(0.1, 1.56, p);
      rig.ankleL.rotation.x = lerp(-0.02, -0.38, p);
      rig.ankleR.rotation.x = lerp(-0.02, -0.38, p);

      // Pelvis drops & shifts slightly back so knees stay aligned over toes
      rig.pelvis.position.set(0, lerp(0.81, 0.51, p), lerp(0, -0.11, p));
      rig.torso.rotation.x = lerp(0.05, 0.46, p);
      rig.head.rotation.x = lerp(0, -0.35, p); // Keep eyes looking forward

      // Arms reach smoothly forward for counterbalance
      rig.shoulderL.rotation.set(lerp(-0.15, -1.42, p), 0, 0.08);
      rig.shoulderR.rotation.set(lerp(-0.15, -1.42, p), 0, -0.08);
      rig.elbowL.rotation.x = -0.15;
      rig.elbowR.rotation.x = -0.15;
      break;
    }

    case 'plank': {
      // Subtle breathing stabilization
      const breath = Math.sin(elapsedSec * 2.2) * 0.015;
      rig.pelvis.position.set(0, 0.31 + breath, -0.12);
      rig.pelvis.rotation.x = 1.48; // Face down horizontal
      rig.torso.rotation.x = 0.04;
      rig.head.rotation.x = -0.95; // Gaze down toward hands

      // Forearm plank support: upper arms vertical down, forearms forward on mat
      rig.shoulderL.rotation.set(-1.38, 0, 0.04);
      rig.shoulderR.rotation.set(-1.38, 0, -0.04);
      rig.elbowL.rotation.x = -1.45;
      rig.elbowR.rotation.x = -1.45;

      // Legs straight, toes tucked
      rig.hipL.rotation.set(0.06, 0, 0.05);
      rig.hipR.rotation.set(0.06, 0, -0.05);
      rig.ankleL.rotation.x = 1.25;
      rig.ankleR.rotation.x = 1.25;
      break;
    }

    case 'knee_pushup': {
      const p = smoothPingPong((elapsedSec * 0.48) % 1);
      // Knees stay anchored on mat; torso hinges cleanly from knees
      const bodyPitch = lerp(0.96, 1.38, p);
      rig.pelvis.position.set(0, lerp(0.38, 0.22, p), -0.10);
      rig.pelvis.rotation.x = bodyPitch;
      rig.torso.rotation.x = 0.03;
      rig.head.rotation.x = lerp(-0.75, -1.05, p);

      // Knees bent ~90 deg resting shins behind
      rig.hipL.rotation.set(0.05, 0, 0.08);
      rig.hipR.rotation.set(0.05, 0, -0.08);
      rig.kneeL.rotation.x = 1.2;
      rig.kneeR.rotation.x = 1.2;

      // Arms push from floor with ~45 deg elbow angle (never flared 90 deg)
      rig.shoulderL.rotation.set(lerp(-1.15, -0.45, p), 0, lerp(0.16, 0.48, p));
      rig.shoulderR.rotation.set(lerp(-1.15, -0.45, p), 0, lerp(-0.16, -0.48, p));
      rig.elbowL.rotation.x = lerp(-0.15, -1.55, p);
      rig.elbowR.rotation.x = lerp(-0.15, -1.55, p);
      break;
    }

    case 'dead_bug': {
      // Lying face-up on mat
      const cycle = (elapsedSec * 0.45) % 2;
      const rightExt = cycle < 1 ? smoothPingPong(cycle) : 0;
      const leftExt = cycle >= 1 ? smoothPingPong(cycle - 1) : 0;

      rig.pelvis.position.set(0, 0.14, 0.08);
      rig.pelvis.rotation.x = -Math.PI / 2; // Supine (face up)
      rig.torso.rotation.x = 0.02;
      rig.head.rotation.x = 0.15;

      // Arms start straight toward ceiling (-1.57 relative to supine torso)
      // Extend overhead toward mat (+Z/-Z) -> rotation.x goes toward -2.85
      rig.shoulderR.rotation.set(lerp(-1.57, -2.88, rightExt), 0, -0.08);
      rig.shoulderL.rotation.set(lerp(-1.57, -2.88, leftExt), 0, 0.08);

      // Legs start at 90/90 tabletop, opposite leg extends out
      rig.hipL.rotation.set(lerp(-1.55, -0.22, rightExt), 0, 0.06);
      rig.kneeL.rotation.x = lerp(1.52, 0.14, rightExt);

      rig.hipR.rotation.set(lerp(-1.55, -0.22, leftExt), 0, -0.06);
      rig.kneeR.rotation.x = lerp(1.52, 0.14, leftExt);
      break;
    }

    case 'jumping_jack': {
      const p = smoothPingPong((elapsedSec * 1.1) % 1);
      const jumpLift = Math.sin(p * Math.PI) * 0.09;
      rig.pelvis.position.set(0, 0.80 + jumpLift, 0);

      // Arms sweep overhead symmetrically
      rig.shoulderL.rotation.set(-0.08, 0, lerp(0.12, 2.75, p));
      rig.shoulderR.rotation.set(-0.08, 0, lerp(-0.12, -2.75, p));
      rig.elbowL.rotation.x = lerp(-0.15, -0.28, p);
      rig.elbowR.rotation.x = lerp(-0.15, -0.28, p);

      // Legs jump out wide & bend slightly on landing
      rig.hipL.rotation.set(-0.08, 0, lerp(0.04, 0.38, p));
      rig.hipR.rotation.set(-0.08, 0, lerp(-0.04, -0.38, p));
      rig.kneeL.rotation.x = 0.14;
      rig.kneeR.rotation.x = 0.14;
      break;
    }

    case 'high_knees': {
      const phase = (elapsedSec * 1.7) % 1;
      const wave = Math.sin(phase * Math.PI * 2);
      const liftL = Math.max(0, wave);
      const liftR = Math.max(0, -wave);
      const bounce = Math.abs(wave) * 0.04;

      rig.pelvis.position.set(0, 0.80 + bounce, 0);
      rig.torso.rotation.x = 0.08;

      // Left leg drive + Right arm swing
      rig.hipL.rotation.x = lerp(0.08, -1.48, liftL);
      rig.kneeL.rotation.x = lerp(0.12, 1.56, liftL);

      rig.hipR.rotation.x = lerp(0.08, -1.48, liftR);
      rig.kneeR.rotation.x = lerp(0.12, 1.56, liftR);

      // Opposite arm runner swing
      rig.shoulderL.rotation.set(lerp(0.45, -1.05, liftR), 0, 0.1);
      rig.elbowL.rotation.x = -1.35;
      rig.shoulderR.rotation.set(lerp(0.45, -1.05, liftL), 0, -0.1);
      rig.elbowR.rotation.x = -1.35;
      break;
    }

    case 'step_burpee': {
      // 4-step safe cycle over 3.2 seconds
      const t = (elapsedSec * 0.35) % 1;
      if (t < 0.25) {
        // Stand -> squat hands to mat
        const p = t / 0.25;
        rig.pelvis.position.set(0, lerp(0.81, 0.36, p), lerp(0, -0.1, p));
        rig.torso.rotation.x = lerp(0.05, 0.85, p);
        rig.hipL.rotation.x = lerp(0, -1.5, p);
        rig.hipR.rotation.x = lerp(0, -1.5, p);
        rig.kneeL.rotation.x = lerp(0.05, 1.85, p);
        rig.kneeR.rotation.x = lerp(0.05, 1.85, p);
        rig.shoulderL.rotation.x = lerp(0, -1.8, p);
        rig.shoulderR.rotation.x = lerp(0, -1.8, p);
      } else if (t < 0.6) {
        // Step back into high plank
        const p = Math.min(1, (t - 0.25) / 0.15);
        rig.pelvis.position.set(0, lerp(0.36, 0.45, p), lerp(-0.1, -0.18, p));
        rig.pelvis.rotation.x = lerp(0, 1.25, p);
        rig.torso.rotation.x = lerp(0.85, 0.05, p);
        rig.head.rotation.x = lerp(0, -0.75, p);
        rig.hipL.rotation.x = lerp(-1.5, 0.06, p);
        rig.hipR.rotation.x = lerp(-1.5, 0.06, p);
        rig.kneeL.rotation.x = lerp(1.85, 0.05, p);
        rig.kneeR.rotation.x = lerp(1.85, 0.05, p);
        rig.shoulderL.rotation.x = lerp(-1.8, -1.35, p);
        rig.shoulderR.rotation.x = lerp(-1.8, -1.35, p);
      } else if (t < 0.8) {
        // Step back in to crouch
        const p = (t - 0.6) / 0.2;
        rig.pelvis.position.set(0, lerp(0.45, 0.42, p), lerp(-0.18, -0.05, p));
        rig.pelvis.rotation.x = lerp(1.25, 0, p);
        rig.torso.rotation.x = lerp(0.05, 0.7, p);
        rig.hipL.rotation.x = lerp(0.06, -1.3, p);
        rig.hipR.rotation.x = lerp(0.06, -1.3, p);
        rig.kneeL.rotation.x = lerp(0.05, 1.6, p);
        rig.kneeR.rotation.x = lerp(0.05, 1.6, p);
        rig.shoulderL.rotation.x = lerp(-1.35, -1.5, p);
        rig.shoulderR.rotation.x = lerp(-1.35, -1.5, p);
      } else {
        // Stand up & reach overhead
        const p = smoothPingPong(((t - 0.8) / 0.2) * 0.5);
        rig.pelvis.position.set(0, lerp(0.42, 0.82, p), 0);
        rig.torso.rotation.x = lerp(0.7, 0, p);
        rig.hipL.rotation.x = lerp(-1.3, 0, p);
        rig.hipR.rotation.x = lerp(-1.3, 0, p);
        rig.kneeL.rotation.x = lerp(1.6, 0.05, p);
        rig.kneeR.rotation.x = lerp(1.6, 0.05, p);
        rig.shoulderL.rotation.set(lerp(-1.5, -2.8, p), 0, 0.15);
        rig.shoulderR.rotation.set(lerp(-1.5, -2.8, p), 0, -0.15);
      }
      break;
    }

    case 'mountain_climber': {
      const wave = Math.sin(elapsedSec * 6.5);
      const driveL = Math.max(0, wave);
      const driveR = Math.max(0, -wave);

      // High plank base
      rig.pelvis.position.set(0, 0.43, -0.16);
      rig.pelvis.rotation.x = 1.25;
      rig.torso.rotation.x = 0.04;
      rig.head.rotation.x = -0.85;

      rig.shoulderL.rotation.set(-1.32, 0, 0.06);
      rig.shoulderR.rotation.set(-1.32, 0, -0.06);

      // Alternating knee drive toward chest
      rig.hipL.rotation.set(lerp(0.06, -1.22, driveL), 0, 0.06);
      rig.kneeL.rotation.x = lerp(0.06, 1.55, driveL);

      rig.hipR.rotation.set(lerp(0.06, -1.22, driveR), 0, -0.06);
      rig.kneeR.rotation.x = lerp(0.06, 1.55, driveR);
      break;
    }

    case 'lunge_twist': {
      const p = smoothPingPong((elapsedSec * 0.35) % 1);
      // Right leg lunge forward, Left leg extended back
      rig.pelvis.position.set(0, 0.49, 0);
      rig.torso.rotation.x = 0.56;

      // Front leg (Right, -X) bent 90 deg
      rig.hipR.rotation.set(-1.42, 0, -0.06);
      rig.kneeR.rotation.x = 1.44;
      // Back leg (Left, +X) extended behind
      rig.hipL.rotation.set(0.88, 0, 0.06);
      rig.kneeL.rotation.x = 0.14;
      rig.ankleL.rotation.x = 0.55;

      // Left hand stays grounded for support
      rig.shoulderL.rotation.set(-1.82, 0, 0.12);
      rig.elbowL.rotation.x = -0.1;

      // Upper torso + Right arm twist open toward ceiling
      rig.chest.rotation.y = lerp(0.1, -1.05, p);
      rig.shoulderR.rotation.set(lerp(-1.8, -2.55, p), 0, lerp(-0.15, -0.95, p));
      rig.head.rotation.y = lerp(0, -0.7, p);
      break;
    }

    case 'good_morning': {
      const p = smoothPingPong((elapsedSec * 0.4) % 1);
      // Hip hinge backward while keeping straight flat back
      rig.pelvis.position.set(0, lerp(0.81, 0.74, p), lerp(0, -0.14, p));
      rig.hipL.rotation.set(lerp(-0.04, -0.22, p), 0, 0.06);
      rig.hipR.rotation.set(lerp(-0.04, -0.22, p), 0, -0.06);
      rig.kneeL.rotation.x = lerp(0.06, 0.24, p);
      rig.kneeR.rotation.x = lerp(0.06, 0.24, p);

      rig.torso.rotation.x = lerp(0.04, 1.18, p);
      rig.head.rotation.x = lerp(0, -0.45, p);

      // Hands lightly behind head / neck
      rig.shoulderL.rotation.set(-0.95, 0, 1.15);
      rig.elbowL.rotation.x = -2.05;
      rig.shoulderR.rotation.set(-0.95, 0, -1.15);
      rig.elbowR.rotation.x = -2.05;
      break;
    }

    case 'cat_cow': {
      const wave = Math.sin(elapsedSec * 1.8); // -1 (Cat arch) to +1 (Cow dip)
      rig.pelvis.position.set(0, 0.44, -0.10);
      rig.pelvis.rotation.x = 1.52;

      // Knees bent 90 deg on mat
      rig.hipL.rotation.set(-1.5, 0, 0.08);
      rig.kneeL.rotation.x = 1.55;
      rig.hipR.rotation.set(-1.5, 0, -0.08);
      rig.kneeR.rotation.x = 1.55;

      // Arms vertical supporting shoulders
      rig.shoulderL.rotation.set(-1.52, 0, 0.05);
      rig.shoulderR.rotation.set(-1.52, 0, -0.05);

      // Spine flexion / extension
      rig.torso.rotation.x = wave * 0.24;
      rig.chest.rotation.x = wave * 0.24;
      rig.head.rotation.x = wave > 0 ? -0.95 : -0.1;
      break;
    }

    case 'shoulder_opener': {
      const p = smoothPingPong((elapsedSec * 0.45) % 1);
      rig.pelvis.position.set(0, 0.82, 0);
      rig.hipL.rotation.z = 0.08;
      rig.hipR.rotation.z = -0.08;

      // Arms open wide backward (chest expansion) then sweep forward (upper back stretch)
      const armSweepX = lerp(-1.25, 0.28, p);
      const armSpreadZ = lerp(0.35, 1.38, p);
      rig.shoulderL.rotation.set(armSweepX, 0, armSpreadZ);
      rig.shoulderR.rotation.set(armSweepX, 0, -armSpreadZ);
      rig.elbowL.rotation.x = -0.25;
      rig.elbowR.rotation.x = -0.25;
      rig.torso.rotation.x = lerp(0.16, -0.08, p);
      break;
    }

    case 'lateral_hop': {
      const phase = (elapsedSec * 1.15) % 1;
      const sideX = Math.sin(phase * Math.PI * 2) * 0.26;
      const hopY = Math.abs(Math.cos(phase * Math.PI * 2)) * 0.09;
      rig.pelvis.position.set(sideX, 0.78 + hopY, 0);
      rig.torso.rotation.x = 0.1;
      rig.hipL.rotation.set(-0.22, 0, 0.03);
      rig.hipR.rotation.set(-0.22, 0, -0.03);
      rig.kneeL.rotation.x = 0.34;
      rig.kneeR.rotation.x = 0.34;
      rig.shoulderL.rotation.set(-0.55, 0, 0.22);
      rig.elbowL.rotation.x = -1.2;
      rig.shoulderR.rotation.set(-0.55, 0, -0.22);
      rig.elbowR.rotation.x = -1.2;
      break;
    }

    case 'mini_jump_squat': {
      const t = (elapsedSec * 0.68) % 1;
      // 0..0.45 half squat load, 0.45..0.75 hop in air, 0.75..1.0 soft landing
      if (t < 0.45) {
        const p = smoothPingPong((t / 0.45) * 0.5);
        rig.pelvis.position.set(0, lerp(0.80, 0.62, p), lerp(0, -0.06, p));
        rig.torso.rotation.x = lerp(0.08, 0.36, p);
        rig.hipL.rotation.set(lerp(-0.1, -0.82, p), 0.1, 0.12);
        rig.hipR.rotation.set(lerp(-0.1, -0.82, p), -0.1, -0.12);
        rig.kneeL.rotation.x = lerp(0.15, 1.12, p);
        rig.kneeR.rotation.x = lerp(0.15, 1.12, p);
        rig.shoulderL.rotation.x = lerp(-0.2, 0.55, p);
        rig.shoulderR.rotation.x = lerp(-0.2, 0.55, p);
      } else if (t < 0.75) {
        const p = Math.sin(((t - 0.45) / 0.3) * Math.PI);
        rig.pelvis.position.set(0, 0.84 + p * 0.22, 0);
        rig.torso.rotation.x = 0.04;
        rig.shoulderL.rotation.x = -1.75;
        rig.shoulderR.rotation.x = -1.75;
        rig.kneeL.rotation.x = 0.08;
        rig.kneeR.rotation.x = 0.08;
      } else {
        const p = (t - 0.75) / 0.25;
        rig.pelvis.position.set(0, lerp(0.80, 0.66, Math.sin(p * Math.PI)), -0.04);
        rig.torso.rotation.x = 0.28;
        rig.hipL.rotation.set(-0.65, 0.1, 0.12);
        rig.hipR.rotation.set(-0.65, -0.1, -0.12);
        rig.kneeL.rotation.x = 0.85;
        rig.kneeR.rotation.x = 0.85;
        rig.shoulderL.rotation.x = -0.9;
        rig.shoulderR.rotation.x = -0.9;
      }
      break;
    }

    case 'quick_step': {
      const wave = Math.sin(elapsedSec * 9.0);
      const liftL = Math.max(0, wave);
      const liftR = Math.max(0, -wave);
      rig.pelvis.position.set(0, 0.76, 0);
      rig.torso.rotation.x = 0.24;

      rig.hipL.rotation.set(lerp(-0.35, -0.78, liftL), 0, 0.14);
      rig.kneeL.rotation.x = lerp(0.45, 0.92, liftL);

      rig.hipR.rotation.set(lerp(-0.35, -0.78, liftR), 0, -0.14);
      rig.kneeR.rotation.x = lerp(0.45, 0.92, liftR);

      rig.shoulderL.rotation.set(lerp(-0.2, -0.85, liftR), 0, 0.18);
      rig.elbowL.rotation.x = -1.55;
      rig.shoulderR.rotation.set(lerp(-0.2, -0.85, liftL), 0, -0.18);
      rig.elbowR.rotation.x = -1.55;
      break;
    }

    case 'skater_step': {
      const phase = (elapsedSec * 0.65) % 1;
      const side = Math.sin(phase * Math.PI * 2); // -1 (Right side) .. +1 (Left side)
      const hop = Math.abs(Math.cos(phase * Math.PI * 2)) * 0.06;

      rig.pelvis.position.set(side * 0.32, 0.73 + hop, 0);
      rig.torso.rotation.set(0.32, 0, -side * 0.12);

      if (side >= 0) {
        // Landed on Left (+X) leg, Right leg sweeps behind
        rig.hipL.rotation.set(-0.48, 0, 0.08);
        rig.kneeL.rotation.x = 0.62;
        rig.hipR.rotation.set(0.36, 0, 0.34);
        rig.kneeR.rotation.x = 0.55;
        rig.shoulderR.rotation.set(-1.15, 0, 0.22);
        rig.shoulderL.rotation.set(0.45, 0, 0.25);
      } else {
        // Landed on Right (-X) leg, Left leg sweeps behind
        rig.hipR.rotation.set(-0.48, 0, -0.08);
        rig.kneeR.rotation.x = 0.62;
        rig.hipL.rotation.set(0.36, 0, -0.34);
        rig.kneeL.rotation.x = 0.55;
        rig.shoulderL.rotation.set(-1.15, 0, -0.22);
        rig.shoulderR.rotation.set(0.45, 0, -0.25);
      }
      break;
    }
  }
}
