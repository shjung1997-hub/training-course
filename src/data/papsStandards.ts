import type {
  DomainEvaluation,
  FitnessDomain,
  Gender,
  PapsGrade,
  StudentEvaluation,
  StudentProfile,
} from '../types/fitness';

export const DOMAIN_META: Record<
  FitnessDomain,
  {
    label: string;
    shortLabel: string;
    measurementName: string;
    unit: string;
    description: string;
  }
> = {
  cardio: {
    label: '심폐지구력',
    shortLabel: '심폐',
    measurementName: '왕복오래달리기',
    unit: '회',
    description: '오래 뛰고 움직여도 쉽게 지치지 않는 심장과 폐의 힘',
  },
  flexibility: {
    label: '유연성',
    shortLabel: '유연',
    measurementName: '앉아윗몸앞으로굽히기',
    unit: 'cm',
    description: '관절과 근육이 부드럽게 늘어나 부상을 막아 주는 능력',
  },
  strength: {
    label: '근력·근지구력',
    shortLabel: '근력',
    measurementName: '윗몸말아올리기',
    unit: '회',
    description: '바른 자세를 유지하고 반복 동작을 버텨 내는 근육의 힘',
  },
  power: {
    label: '순발력',
    shortLabel: '순발',
    measurementName: '50m 달리기',
    unit: '초',
    description: '짧은 순간에 빠르게 출발하고 방향을 바꾸는 폭발적 움직임',
  },
};

export const GRADE_LABELS: Record<PapsGrade, string> = {
  1: '1등급 · 최우수',
  2: '2등급 · 우수',
  3: '3등급 · 보통',
  4: '4등급 · 보완 권장',
  5: '5등급 · 집중 보완',
};

function gradeShuttleRun(count: number, gender: Gender): PapsGrade {
  if (gender === 'male') {
    if (count >= 62) return 1;
    if (count >= 49) return 2;
    if (count >= 36) return 3;
    if (count >= 22) return 4;
    return 5;
  }
  if (count >= 45) return 1;
  if (count >= 35) return 2;
  if (count >= 25) return 3;
  if (count >= 15) return 4;
  return 5;
}

function gradeSitAndReach(cm: number, gender: Gender): PapsGrade {
  if (gender === 'male') {
    if (cm >= 14) return 1;
    if (cm >= 9) return 2;
    if (cm >= 4) return 3;
    if (cm >= 0) return 4;
    return 5;
  }
  if (cm >= 18) return 1;
  if (cm >= 13) return 2;
  if (cm >= 8) return 3;
  if (cm >= 3) return 4;
  return 5;
}

function gradeCurlUp(count: number, gender: Gender): PapsGrade {
  if (gender === 'male') {
    if (count >= 40) return 1;
    if (count >= 28) return 2;
    if (count >= 18) return 3;
    if (count >= 10) return 4;
    return 5;
  }
  if (count >= 32) return 1;
  if (count >= 22) return 2;
  if (count >= 14) return 3;
  if (count >= 7) return 4;
  return 5;
}

function gradeDash50m(seconds: number, gender: Gender): PapsGrade {
  if (gender === 'male') {
    if (seconds <= 8.2) return 1;
    if (seconds <= 8.9) return 2;
    if (seconds <= 9.7) return 3;
    if (seconds <= 10.7) return 4;
    return 5;
  }
  if (seconds <= 8.7) return 1;
  if (seconds <= 9.5) return 2;
  if (seconds <= 10.4) return 3;
  if (seconds <= 11.5) return 4;
  return 5;
}

function gradeToScore(grade: PapsGrade): number {
  switch (grade) {
    case 1:
      return 96;
    case 2:
      return 80;
    case 3:
      return 64;
    case 4:
      return 44;
    case 5:
      return 26;
  }
}

export function evaluateStudentPaps(student: StudentProfile): StudentEvaluation {
  const { gender, measurements } = student;

  const cardioGrade = gradeShuttleRun(measurements.shuttleRun, gender);
  const flexGrade = gradeSitAndReach(measurements.sitAndReach, gender);
  const strengthGrade = gradeCurlUp(measurements.curlUp, gender);
  const powerGrade = gradeDash50m(measurements.dash50m, gender);

  const domains: DomainEvaluation[] = [
    {
      domain: 'cardio',
      label: DOMAIN_META.cardio.label,
      measurementName: DOMAIN_META.cardio.measurementName,
      valueText: `${measurements.shuttleRun}회`,
      grade: cardioGrade,
      gradeLabel: GRADE_LABELS[cardioGrade],
      normalizedScore: gradeToScore(cardioGrade),
      needsFocus: cardioGrade >= 4,
    },
    {
      domain: 'flexibility',
      label: DOMAIN_META.flexibility.label,
      measurementName: DOMAIN_META.flexibility.measurementName,
      valueText: `${measurements.sitAndReach.toFixed(1)}cm`,
      grade: flexGrade,
      gradeLabel: GRADE_LABELS[flexGrade],
      normalizedScore: gradeToScore(flexGrade),
      needsFocus: flexGrade >= 4,
    },
    {
      domain: 'strength',
      label: DOMAIN_META.strength.label,
      measurementName: DOMAIN_META.strength.measurementName,
      valueText: `${measurements.curlUp}회`,
      grade: strengthGrade,
      gradeLabel: GRADE_LABELS[strengthGrade],
      normalizedScore: gradeToScore(strengthGrade),
      needsFocus: strengthGrade >= 4,
    },
    {
      domain: 'power',
      label: DOMAIN_META.power.label,
      measurementName: DOMAIN_META.power.measurementName,
      valueText: `${measurements.dash50m.toFixed(1)}초`,
      grade: powerGrade,
      gradeLabel: GRADE_LABELS[powerGrade],
      normalizedScore: gradeToScore(powerGrade),
      needsFocus: powerGrade >= 4,
    },
  ];

  const sortedByWeakness = [...domains].sort((a, b) => b.grade - a.grade);
  const weakDomains = sortedByWeakness
    .filter((d) => d.grade >= 4)
    .map((d) => d.domain);

  if (weakDomains.length === 0) {
    weakDomains.push(sortedByWeakness[0].domain);
  }

  const strongDomains = domains
    .filter((d) => d.grade <= 2)
    .map((d) => d.domain);

  const averageGrade = Number(
    (domains.reduce((sum, d) => sum + d.grade, 0) / domains.length).toFixed(1)
  );

  const weakNames = weakDomains.map((d) => DOMAIN_META[d].label).join('·');
  const hasLowGrade = domains.some((d) => d.grade >= 4);

  const summaryText = hasLowGrade
    ? `${weakNames} 영역을 중점적으로 보완하고, 수업 전 30초 교대 워밍업으로 기초 체력을 고르게 끌어올리는 구성입니다.`
    : `전반적인 체력이 고르게 우수합니다. 상대적으로 보완 여지가 있는 ${weakNames} 중심으로 경기 감각을 깨우는 구성입니다.`;

  return {
    student,
    domains,
    averageGrade,
    weakDomains,
    strongDomains,
    summaryText,
  };
}

export const DEFAULT_STUDENTS: StudentProfile[] = [
  {
    id: 'stu-minjun',
    name: '김민준',
    className: '6학년 1반',
    gender: 'male',
    measurements: {
      shuttleRun: 38,
      sitAndReach: 1.5,
      curlUp: 24,
      dash50m: 8.6,
    },
    updatedAt: '2026-12-01',
  },
  {
    id: 'stu-seoyeon',
    name: '이서연',
    className: '6학년 1반',
    gender: 'female',
    measurements: {
      shuttleRun: 21,
      sitAndReach: 16.5,
      curlUp: 11,
      dash50m: 9.8,
    },
    updatedAt: '2026-12-01',
  },
  {
    id: 'stu-jiho',
    name: '박지호',
    className: '6학년 2반',
    gender: 'male',
    measurements: {
      shuttleRun: 26,
      sitAndReach: 7.0,
      curlUp: 14,
      dash50m: 10.2,
    },
    updatedAt: '2026-12-01',
  },
];
