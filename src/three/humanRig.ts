import * as THREE from 'three';

export interface HumanRig {
  root: THREE.Group;
  pelvis: THREE.Group;
  torso: THREE.Group;
  chest: THREE.Group;
  head: THREE.Group;
  shoulderL: THREE.Group;
  elbowL: THREE.Group;
  shoulderR: THREE.Group;
  elbowR: THREE.Group;
  hipL: THREE.Group;
  kneeL: THREE.Group;
  ankleL: THREE.Group;
  hipR: THREE.Group;
  kneeR: THREE.Group;
  ankleR: THREE.Group;
  materials: THREE.Material[];
  geometries: THREE.BufferGeometry[];
  setJerseyColor: (hex: number) => void;
  dispose: () => void;
}

export function createVolumetricStudentRig(jerseyColorHex = 0x0284c7): HumanRig {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Calibrated PBR materials with clear roughness separation
  const skinMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf1c29b,
      roughness: 0.58,
      metalness: 0.02,
    })
  );
  const hairMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2b211a,
      roughness: 0.85,
      metalness: 0.02,
    })
  );
  const jerseyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: jerseyColorHex,
      roughness: 0.76,
      metalness: 0.04,
    })
  );
  const trimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.5,
      metalness: 0.05,
    })
  );
  const shortsMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.78,
      metalness: 0.04,
    })
  );
  const shoeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.55,
      metalness: 0.08,
    })
  );
  const soleMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.4,
      metalness: 0.05,
    })
  );
  const eyeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.3,
      metalness: 0.1,
    })
  );

  const root = new THREE.Group();

  // Pelvis root sits at hip height (0.82m above floor)
  const pelvis = new THREE.Group();
  pelvis.position.set(0, 0.82, 0);
  root.add(pelvis);

  // Pelvis / athletic shorts block (sculpted tapered cylinder + hip cap)
  const pelvisGeo = trackGeo(new THREE.CylinderGeometry(0.135, 0.145, 0.14, 18));
  const pelvisMesh = new THREE.Mesh(pelvisGeo, shortsMat);
  pelvisMesh.scale.set(1.12, 1, 0.82);
  pelvisMesh.castShadow = true;
  pelvisMesh.receiveShadow = true;
  pelvis.add(pelvisMesh);

  // Waistband accent ring
  const waistBandGeo = trackGeo(new THREE.CylinderGeometry(0.137, 0.137, 0.028, 18));
  const waistBand = new THREE.Mesh(waistBandGeo, trimMat);
  waistBand.position.y = 0.065;
  waistBand.scale.set(1.12, 1, 0.82);
  pelvis.add(waistBand);

  // Torso (lower abdomen -> chest)
  const torso = new THREE.Group();
  torso.position.set(0, 0.07, 0);
  pelvis.add(torso);

  const lowerTorsoGeo = trackGeo(new THREE.CylinderGeometry(0.145, 0.128, 0.22, 18));
  const lowerTorso = new THREE.Mesh(lowerTorsoGeo, jerseyMat);
  lowerTorso.position.y = 0.11;
  lowerTorso.scale.set(1.1, 1, 0.78);
  lowerTorso.castShadow = true;
  lowerTorso.receiveShadow = true;
  torso.add(lowerTorso);

  // Upper chest / ribcage pivot for thoracic twist & breath
  const chest = new THREE.Group();
  chest.position.set(0, 0.21, 0);
  torso.add(chest);

  const upperChestGeo = trackGeo(new THREE.CylinderGeometry(0.168, 0.142, 0.22, 18));
  const upperChest = new THREE.Mesh(upperChestGeo, jerseyMat);
  upperChest.position.y = 0.10;
  upperChest.scale.set(1.14, 1, 0.78);
  upperChest.castShadow = true;
  upperChest.receiveShadow = true;
  chest.add(upperChest);

  // Front chest V-stripe / collar marker so front-facing direction is unmistakable
  const collarGeo = trackGeo(new THREE.TorusGeometry(0.078, 0.014, 10, 20));
  const collar = new THREE.Mesh(collarGeo, trimMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.21, 0.01);
  chest.add(collar);

  const chestStripeGeo = trackGeo(new THREE.BoxGeometry(0.12, 0.032, 0.02));
  const chestStripe = new THREE.Mesh(chestStripeGeo, trimMat);
  chestStripe.position.set(0, 0.13, 0.125);
  chest.add(chestStripe);

  // Head & Neck
  const head = new THREE.Group();
  head.position.set(0, 0.21, 0);
  chest.add(head);

  const neckGeo = trackGeo(new THREE.CylinderGeometry(0.048, 0.056, 0.08, 14));
  const neck = new THREE.Mesh(neckGeo, skinMat);
  neck.position.y = 0.03;
  neck.castShadow = true;
  head.add(neck);

  const craniumGeo = trackGeo(new THREE.SphereGeometry(0.112, 22, 18));
  const cranium = new THREE.Mesh(craniumGeo, skinMat);
  cranium.position.y = 0.15;
  cranium.scale.set(0.95, 1.04, 0.98);
  cranium.castShadow = true;
  cranium.receiveShadow = true;
  head.add(cranium);

  // Hair cap (covers top and back so front vs back is obvious)
  const hairTopGeo = trackGeo(
    new THREE.SphereGeometry(0.117, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56)
  );
  const hairTop = new THREE.Mesh(hairTopGeo, hairMat);
  hairTop.position.set(0, 0.155, -0.01);
  hairTop.rotation.x = -0.25;
  hairTop.castShadow = true;
  head.add(hairTop);

  // Eyes & Nose bridge for clear gaze direction
  const eyeGeo = trackGeo(new THREE.SphereGeometry(0.013, 10, 10));
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(0.038, 0.158, 0.098);
  const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
  eyeR.position.set(-0.038, 0.158, 0.098);
  head.add(eyeL, eyeR);

  const noseGeo = trackGeo(new THREE.CapsuleGeometry(0.01, 0.018, 6, 8));
  const nose = new THREE.Mesh(noseGeo, skinMat);
  nose.position.set(0, 0.138, 0.11);
  head.add(nose);

  // Helper to build articulated Arm Chain
  function buildArm(side: 1 | -1) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.205, 0.18, 0);
    chest.add(shoulder);

    // Jersey sleeve + shoulder cap
    const shoulderCapGeo = trackGeo(new THREE.SphereGeometry(0.056, 14, 12));
    const shoulderCap = new THREE.Mesh(shoulderCapGeo, jerseyMat);
    shoulderCap.castShadow = true;
    shoulder.add(shoulderCap);

    const sleeveGeo = trackGeo(new THREE.CylinderGeometry(0.052, 0.048, 0.10, 14));
    const sleeve = new THREE.Mesh(sleeveGeo, jerseyMat);
    sleeve.position.y = -0.05;
    sleeve.castShadow = true;
    shoulder.add(sleeve);

    // Upper arm
    const upperArmGeo = trackGeo(new THREE.CapsuleGeometry(0.038, 0.13, 8, 14));
    const upperArm = new THREE.Mesh(upperArmGeo, skinMat);
    upperArm.position.y = -0.145;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    // Elbow pivot
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.23, 0);
    shoulder.add(elbow);

    const elbowJointGeo = trackGeo(new THREE.SphereGeometry(0.038, 12, 10));
    const elbowJoint = new THREE.Mesh(elbowJointGeo, skinMat);
    elbow.add(elbowJoint);

    // Forearm
    const forearmGeo = trackGeo(new THREE.CapsuleGeometry(0.033, 0.14, 8, 14));
    const forearm = new THREE.Mesh(forearmGeo, skinMat);
    forearm.position.y = -0.10;
    forearm.castShadow = true;
    elbow.add(forearm);

    // Hand (slightly flattened rounded mitten shape)
    const handGeo = trackGeo(new THREE.SphereGeometry(0.038, 12, 10));
    const hand = new THREE.Mesh(handGeo, skinMat);
    hand.position.y = -0.21;
    hand.scale.set(0.75, 1.15, 0.95);
    hand.castShadow = true;
    elbow.add(hand);

    return { shoulder, elbow };
  }

  // Helper to build articulated Leg Chain
  function buildLeg(side: 1 | -1) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.095, -0.03, 0);
    pelvis.add(hip);

    // Shorts leg cuff
    const shortsLegGeo = trackGeo(new THREE.CylinderGeometry(0.068, 0.062, 0.16, 16));
    const shortsLeg = new THREE.Mesh(shortsLegGeo, shortsMat);
    shortsLeg.position.y = -0.08;
    shortsLeg.castShadow = true;
    hip.add(shortsLeg);

    // Thigh
    const thighGeo = trackGeo(new THREE.CapsuleGeometry(0.056, 0.18, 8, 14));
    const thigh = new THREE.Mesh(thighGeo, skinMat);
    thigh.position.y = -0.22;
    thigh.castShadow = true;
    hip.add(thigh);

    // Knee pivot
    const knee = new THREE.Group();
    knee.position.set(0, -0.36, 0);
    hip.add(knee);

    const kneeCapGeo = trackGeo(new THREE.SphereGeometry(0.052, 12, 12));
    const kneeCap = new THREE.Mesh(kneeCapGeo, skinMat);
    knee.add(kneeCap);

    // Shin
    const shinGeo = trackGeo(new THREE.CapsuleGeometry(0.044, 0.20, 8, 14));
    const shin = new THREE.Mesh(shinGeo, skinMat);
    shin.position.y = -0.15;
    shin.castShadow = true;
    knee.add(shin);

    // Sock cuff
    const sockGeo = trackGeo(new THREE.CylinderGeometry(0.043, 0.04, 0.08, 14));
    const sock = new THREE.Mesh(sockGeo, trimMat);
    sock.position.y = -0.29;
    knee.add(sock);

    // Ankle + Sneaker
    const ankle = new THREE.Group();
    ankle.position.set(0, -0.35, 0);
    knee.add(ankle);

    const shoeUpperGeo = trackGeo(new THREE.CapsuleGeometry(0.045, 0.10, 8, 12));
    const shoeUpper = new THREE.Mesh(shoeUpperGeo, shoeMat);
    shoeUpper.rotation.x = Math.PI / 2;
    shoeUpper.position.set(0, -0.03, 0.045);
    shoeUpper.scale.set(0.95, 1, 0.78);
    shoeUpper.castShadow = true;
    ankle.add(shoeUpper);

    const shoeSoleGeo = trackGeo(new THREE.BoxGeometry(0.086, 0.024, 0.19));
    const shoeSole = new THREE.Mesh(shoeSoleGeo, soleMat);
    shoeSole.position.set(0, -0.068, 0.045);
    shoeSole.castShadow = true;
    ankle.add(shoeSole);

    return { hip, knee, ankle };
  }

  const leftArm = buildArm(1);
  const rightArm = buildArm(-1);
  const leftLeg = buildLeg(1);
  const rightLeg = buildLeg(-1);

  return {
    root,
    pelvis,
    torso,
    chest,
    head,
    shoulderL: leftArm.shoulder,
    elbowL: leftArm.elbow,
    shoulderR: rightArm.shoulder,
    elbowR: rightArm.elbow,
    hipL: leftLeg.hip,
    kneeL: leftLeg.knee,
    ankleL: leftLeg.ankle,
    hipR: rightLeg.hip,
    kneeR: rightLeg.knee,
    ankleR: rightLeg.ankle,
    materials,
    geometries,
    setJerseyColor(hex: number) {
      jerseyMat.color.setHex(hex);
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
