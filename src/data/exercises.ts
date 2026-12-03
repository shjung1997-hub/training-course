import type {
  Exercise,
  FitnessDomain,
  PartnerMode,
  ProgramDuration,
  StudentEvaluation,
  WorkoutRound,
} from '../types/fitness';
import { DOMAIN_META } from './papsStandards';

export const EXERCISES: Exercise[] = [
  // 심폐지구력 (Cardio)
  {
    id: 'cardio-jumping-jack',
    name: '팔 벌려 뛰기',
    domain: 'cardio',
    difficulty: '기초',
    needsDualView: false,
    frontCue: '발과 팔을 좌우 대칭으로 크게 벌리고 무릎이 모이지 않게 유지',
    sideCue: '허리가 뒤로 젖혀지지 않고 발 앞꿈치로 가볍게 착지',
    targetBenefit: '수업 전 온몸 혈류를 빠르게 돌리고 심박수를 안전하게 높여 줍니다.',
    postureSteps: [
      '두 발을 모으고 팔을 몸 옆에 붙인 바른 자세로 섭니다.',
      '가볍게 뛰며 두 발을 어깨너비보다 넓게 벌리고, 양팔을 머리 위로 뻗습니다.',
      '다시 뛰며 시작 자세로 돌아오며 리듬감 있게 반복합니다.',
    ],
    partnerChecks: [
      '발뒤꿈치로 쿵 떨어지지 않고 발볼로 사뿐히 착지하는지 확인해요.',
      '팔꿈치가 너무 구부러지지 않고 머리 위까지 시원하게 올라가는지 봐주세요.',
      '무릎이 안쪽으로 모이지 않고 발끝 방향을 향하는지 살펴봐요.',
    ],
    precautions: [
      '무릎과 발목 충격을 줄이기 위해 무릎을 살짝 굽힌 상태로 탄력 있게 착지합니다.',
      '숨을 참지 말고 동작에 맞춰 일정한 리듬으로 호흡합니다.',
    ],
    breathingCue: '벌릴 때 코로 들이마시고, 모을 때 입으로 내쉬기',
    diagramKey: 'jumping_jack',
  },
  {
    id: 'cardio-high-knees',
    name: '제자리 무릎 높이 들기',
    domain: 'cardio',
    difficulty: '표준',
    needsDualView: false,
    frontCue: '무릎이 좌우로 흔들리지 않고 정면을 향해 곧게 올라오는지 확인',
    sideCue: '무릎이 골반 높이까지 올라오고 상체가 뒤로 기울지 않게 유지',
    targetBenefit: '심폐지구력과 달리기 주력을 함께 깨워 주는 유산소 동작입니다.',
    postureSteps: [
      '시선은 정면을 보고, 배에 힘을 주어 상체가 뒤로 젖혀지지 않게 세웁니다.',
      '오른쪽 무릎을 골반 높이까지 빠르게 끌어올리며 왼팔을 앞으로 힘차게 젓습니다.',
      '양발을 번갈아 가볍게 지면을 차며 리듬을 유지합니다.',
    ],
    partnerChecks: [
      '무릎이 배꼽 근처(골반 높이)까지 올라오는지 확인해 주세요.',
      '상체가 뒤로 넘어가지 않고 꼿꼿하게 세워져 있는지 봐주세요.',
      '팔을 앞뒤로 크게 흔들며 리듬을 맞추는지 살펴봐요.',
    ],
    precautions: [
      '발바닥 전체가 아닌 앞꿈치로 가볍게 착지해 발목 부상을 예방합니다.',
      '힘들면 속도를 조금 낮추고 정확한 무릎 높이를 우선합니다.',
    ],
    breathingCue: '두 걸음마다 짧고 규칙적으로 숨 내쉬기',
    diagramKey: 'high_knees',
  },
  {
    id: 'cardio-step-burpee',
    name: '스텝백 안전 버피',
    domain: 'cardio',
    difficulty: '도전',
    needsDualView: true,
    frontCue: '손과 발이 어깨너비 간격을 유지해 흔들리지 않는지 확인',
    sideCue: '다리를 뒤로 뻗었을 때 허리가 아래로 처지지 않고 일직선인지 확인',
    targetBenefit: '관절 부담을 줄이면서 전신 지구력과 심폐 능력을 기릅니다.',
    postureSteps: [
      '무릎을 굽혀 앉으며 두 손을 어깨너비로 바닥에 짚습니다.',
      '점프 대신 한 발씩 차례로 뒤로 뻗어 엎드린 자세(하이 플랭크)를 만듭니다.',
      '다시 한 발씩 앞으로 당겨 일어서며 머리 위로 가볍게 만세 합니다.',
    ],
    partnerChecks: [
      '다리를 뒤로 뻗었을 때 허리가 아래로 푹 꺼지지 않는지 확인해요.',
      '일어설 때 발바닥 전체가 바닥에 닿은 뒤 상체를 세우는지 봐주세요.',
      '무리하게 점프하지 않고 한 발씩 안전하게 이동하는지 살펴봐요.',
    ],
    precautions: [
      '손목이 꺾이지 않게 손가락을 넓게 펴서 바닥을 단단히 짚습니다.',
      '허리에 통증이 느껴지면 무릎을 굽혀 앉았다 일어서는 동작으로 바꿉니다.',
    ],
    breathingCue: '뒤로 뻗을 때 들이마시고, 일어서며 힘차게 내쉬기',
    diagramKey: 'step_burpee',
  },
  {
    id: 'cardio-mountain-climber',
    name: '마운틴 클라이머',
    domain: 'cardio',
    difficulty: '표준',
    needsDualView: true,
    frontCue: '양손이 어깨 바로 아래에 있고 무릎이 가슴 중앙으로 올라오는지 확인',
    sideCue: '엉덩이가 위로 솟지 않고 머리부터 발까지 직선 축을 유지하는지 확인',
    targetBenefit: '복부 중심을 잡은 채 심박수를 높여 왕복오래달리기 기록 향상에 좋습니다.',
    postureSteps: [
      '어깨 바로 아래에 두 손을 짚고 머리부터 발끝까지 일직선 엎드린 자세를 만듭니다.',
      '배에 힘을 단단히 주고 오른쪽 무릎을 가슴 쪽으로 끌어당깁니다.',
      '다리를 제자리로 돌리며 왼쪽 무릎을 번갈아 빠르게 당깁니다.',
    ],
    partnerChecks: [
      '엉덩이가 산처럼 너무 높이 솟구치지 않는지 옆에서 확인해 주세요.',
      '어깨가 손목보다 뒤로 밀리지 않고 수직을 유지하는지 봐주세요.',
      '허리가 아래로 휘지 않고 복부에 힘이 들어가 있는지 살펴봐요.',
    ],
    precautions: [
      '바닥이 미끄러우면 매트 위에서 실시해 발이 밀리지 않도록 주의합니다.',
      '어깨나 손목이 뻐근하면 속도를 천천히 늦춰 정확하게 실시합니다.',
    ],
    breathingCue: '무릎을 당길 때마다 짧게 후! 숨 내쉬기',
    diagramKey: 'mountain_climber',
  },

  // 근력·근지구력 (Strength)
  {
    id: 'strength-squat',
    name: '바른 스쿼트',
    domain: 'strength',
    difficulty: '기초',
    needsDualView: true,
    frontCue: '두 무릎이 안쪽으로 모이지 않고 발끝 방향(15° 바깥)과 같은지 확인',
    sideCue: '엉덩이를 뒤로 빼서 무릎이 발끝선을 넘지 않고 등이 곧게 펴졌는지 확인',
    targetBenefit: '하체와 엉덩이 근육을 튼튼하게 만들어 달리기와 점프의 기초를 세웁니다.',
    postureSteps: [
      '발을 어깨너비로 벌리고 발끝은 살짝 바깥쪽(15도)을 향하게 섭니다.',
      '팔을 앞으로 뻗어 균형을 잡으며 의자에 앉듯 엉덩이를 뒤로 빼고 앉습니다.',
      '허벅지가 바닥과 거의 평행이 되면 발바닥으로 바닥을 밀며 일어납니다.',
    ],
    partnerChecks: [
      '무릎이 발끝보다 너무 앞으로 튀어나가지 않는지 옆에서 확인해요.',
      '두 무릎이 안쪽으로 모이지 않고 발끝과 같은 방향을 보는지 봐주세요.',
      '등이 둥글게 말리지 않고 가슴이 정면을 향해 펴져 있는지 살펴봐요.',
    ],
    precautions: [
      '발뒤꿈치가 바닥에서 들리지 않도록 체중을 발바닥 전체에 고르게 둡니다.',
      '무릎에 불편함이 있다면 깊이 내려가지 말고 절반 높이까지만 앉습니다.',
    ],
    breathingCue: '내려갈 때 숨을 들이마시고, 일어설 때 내쉬기',
    imageUrl: '/src/assets/images/posture_squat_guide_1796280525821.jpg',
    diagramKey: 'squat',
  },
  {
    id: 'strength-plank',
    name: '팔꿈치 플랭크',
    domain: 'strength',
    difficulty: '기초',
    needsDualView: true,
    frontCue: '양 팔꿈치가 어깨너비로 평행하게 놓여 어깨에 무리가 없는지 확인',
    sideCue: '머리·어깨·엉덩이·발뒤꿈치가 처지거나 솟지 않고 일직선인지 확인',
    targetBenefit: '몸의 중심(코어) 근육을 길러 윗몸말아올리기와 바른 자세 유지에 도움을 줍니다.',
    postureSteps: [
      '매트 위에 팔꿈치를 어깨 바로 아래에 두고 엎드립니다.',
      '발끝을 세워 몸을 들어 올리고 머리부터 뒤꿈치까지 일직선을 만듭니다.',
      '엉덩이와 배에 힘을 주며 시선은 양손 사이 바닥을 바라봅니다.',
    ],
    partnerChecks: [
      '엉덩이가 위로 솟거나 허리가 아래로 처지지 않고 일직선인지 확인해요.',
      '고개가 아래로 떨어지거나 앞을 보느라 꺾이지 않았는지 봐주세요.',
      '숨을 참지 않고 편안하게 호흡하고 있는지 옆에서 말을 걸어 확인해요.',
    ],
    precautions: [
      '허리가 뻐근해지면 즉시 무릎을 매트에 대는 쉬운 변형 자세로 전환합니다.',
      '어깨가 귀 쪽으로 움츠러들지 않게 바닥을 지그시 밀어냅니다.',
    ],
    breathingCue: '코로 깊게 들이마시고 입으로 길게 내쉬며 배 힘 유지하기',
    imageUrl: '/src/assets/images/posture_plank_guide_1796280527350.jpg',
    diagramKey: 'plank',
  },
  {
    id: 'strength-knee-pushup',
    name: '무릎 대고 팔굽혀펴기',
    domain: 'strength',
    difficulty: '표준',
    needsDualView: true,
    frontCue: '팔꿈치가 옆으로 T자처럼 벌어지지 않고 45° 뒤쪽을 향하는지 확인',
    sideCue: '내려갈 때 엉덩이만 뒤로 남지 않고 무릎부터 머리까지 일직선인지 확인',
    targetBenefit: '어깨·가슴·팔 근력을 안전하게 길러 상체 근지구력을 높입니다.',
    postureSteps: [
      '매트에 무릎을 대고 손을 어깨너비보다 약간 넓게 바닥에 짚습니다.',
      '무릎부터 머리까지 사선으로 일직선을 유지한 채 팔꿈치를 굽혀 내려갑니다.',
      '가슴이 바닥에 닿기 직전까지 내려갔다가 손바닥으로 밀며 올라옵니다.',
    ],
    partnerChecks: [
      '팔꿈치가 양옆으로 너무 벌어지지 않고 45도 뒤쪽을 향하는지 확인해요.',
      '내려갈 때 엉덩이만 뒤로 남거나 허리가 꺾이지 않는지 봐주세요.',
      '목이 앞으로 빠지지 않고 머리부터 무릎까지 곧은지 살펴봐요.',
    ],
    precautions: [
      '무릎 아래에 매트를 깔아 슬개골(무릎뼈) 압박을 줄여 줍니다.',
      '반동을 주지 말고 천천히 내려가고 힘차게 밀어 올립니다.',
    ],
    breathingCue: '내려갈 때 들이마시고, 밀어 올릴 때 힘차게 내쉬기',
    diagramKey: 'knee_pushup',
  },
  {
    id: 'strength-dead-bug',
    name: '데드버그 코어 들기',
    domain: 'strength',
    difficulty: '표준',
    needsDualView: true,
    frontCue: '오른팔과 왼다리(반대쪽 팔·다리)가 정확히 엇갈려 뻗어지는지 확인',
    sideCue: '다리를 내릴 때 허리가 바닥에서 들뜨지 않고 밀착되어 있는지 확인',
    targetBenefit: '허리 부담 없이 복부 근지구력을 길러 윗몸말아올리기 실력을 높입니다.',
    postureSteps: [
      '매트에 반듯하게 누워 두 팔을 천장으로, 무릎은 90도로 굽혀 들어 올립니다.',
      '허리가 바닥에서 뜨지 않도록 배꼽을 바닥 쪽으로 지그시 누릅니다.',
      '오른팔과 왼다리를 천천히 바닥 가까이 뻗었다가 돌아오고 반대쪽도 반복합니다.',
    ],
    partnerChecks: [
      '팔다리를 뻗을 때 허리 아래에 틈이 생겨 뜨지 않는지 손으로 짚어 봐요.',
      '급하게 휘두르지 않고 좌우 균형을 맞춰 천천히 움직이는지 확인해요.',
      '목과 어깨에 불필요한 힘이 들어가 턱이 들리지 않는지 살펴봐요.',
    ],
    precautions: [
      '허리가 들리면 다리를 바닥 가까이 내리지 말고 조금 높은 각도에서 멈춥니다.',
      '매트 위에서 실시하며 움직임 내내 호흡을 멈추지 않습니다.',
    ],
    breathingCue: '팔다리를 뻗을 때 천천히 숨 내쉬기',
    diagramKey: 'dead_bug',
  },

  // 유연성 (Flexibility)
  {
    id: 'flex-lunge-twist',
    name: '런지 트위스트 스트레칭',
    domain: 'flexibility',
    difficulty: '기초',
    needsDualView: true,
    frontCue: '앞무릎이 안쪽으로 쓰러지지 않고 가슴이 팔을 따라 활짝 열리는지 확인',
    sideCue: '앞무릎이 직각(90°)을 이루고 뒷다리가 뒤로 곧게 뻗어졌는지 확인',
    targetBenefit: '고관절·허벅지·등의 뭉친 근육을 한 번에 열어 주어 유연성을 크게 높입니다.',
    postureSteps: [
      '오른발을 크게 앞으로 내딛어 무릎을 90도로 굽히고, 왼손은 바닥을 짚습니다.',
      '오른팔을 천장 방향으로 시원하게 뻗으며 가슴과 시선을 함께 돌립니다.',
      '3초간 자세를 유지한 뒤 팔을 내리고 양발을 바꿔 반대쪽도 실시합니다.',
    ],
    partnerChecks: [
      '앞쪽 무릎이 발끝보다 앞으로 너무 밀리지 않았는지 확인해요.',
      '뻗은 팔과 어깨가 굽지 않고 일직선으로 활짝 열렸는지 봐주세요.',
      '반동을 주지 않고 천천히 늘리며 호흡하는지 살펴봐요.',
    ],
    precautions: [
      '뒷무릎이 아프면 살짝 바닥에 대고 진행해도 좋습니다.',
      '통증이 느껴지는 범위까지 억지로 비틀지 말고 시원한 지점에서 멈춥니다.',
    ],
    breathingCue: '팔을 위로 뻗으며 깊게 숨 내쉬기',
    imageUrl: '/src/assets/images/posture_stretch_guide_1796280526910.jpg',
    diagramKey: 'lunge_twist',
  },
  {
    id: 'flex-good-morning',
    name: '굿모닝 햄스트링 늘리기',
    domain: 'flexibility',
    difficulty: '기초',
    needsDualView: true,
    frontCue: '두 발이 골반 너비로 평행하며 상체가 한쪽으로 기울지 않는지 확인',
    sideCue: '등이 둥글게 말리지 않고 엉덩이를 뒤로 빼며 고관절을 접는지 확인',
    targetBenefit: '허벅지 뒤쪽과 허리를 부드럽게 늘려 앉아윗몸앞으로굽히기 향상에 직결됩니다.',
    postureSteps: [
      '두 발을 골반 너비로 벌리고 서서 두 손은 가볍게 엉덩이 옆이나 귀 뒤에 둡니다.',
      '등을 곧게 편 상태에서 엉덩이를 뒤로 빼며 상체를 천천히 앞으로 숙입니다.',
      '허벅지 뒤쪽이 기분 좋게 당길 때 2초 멈췄다가 천천히 올라옵니다.',
    ],
    partnerChecks: [
      '등이 새우등처럼 둥글게 말리지 않고 곧게 펴져 있는지 확인해요.',
      '무릎을 완전히 잠그지 않고 살짝 부드럽게 펴고 있는지 봐주세요.',
      '반동으로 튕기지 않고 천천히 숙였다 일어나는지 살펴봐요.',
    ],
    precautions: [
      '허리가 아플 정도로 깊이 숙이지 말고 등이 펴지는 범위까지만 숙입니다.',
      '고개만 들어 앞을 보지 말고 시선도 바닥을 따라 자연스럽게 내려갑니다.',
    ],
    breathingCue: '상체를 숙이며 길게 내쉬고, 올라오며 들이마시기',
    diagramKey: 'good_morning',
  },
  {
    id: 'flex-cat-cow',
    name: '고양이·소 등 풀기',
    domain: 'flexibility',
    difficulty: '기초',
    needsDualView: false,
    frontCue: '양팔과 양무릎이 어깨·골반 너비로 흔들림 없이 지지하는지 확인',
    sideCue: '고양이 자세는 등이 둥글게 솟고, 소 자세는 가슴이 앞쪽으로 열리는지 확인',
    targetBenefit: '굳어 있는 척추와 어깨 관절의 움직임을 부드럽게 만들어 줍니다.',
    postureSteps: [
      '매트에 네 발 기기 자세로 엎드려 손목은 어깨 아래, 무릎은 골반 아래에 둡니다.',
      '숨을 내쉬며 배꼽을 바라보고 등을 천장으로 둥글게 말아 올립니다(고양이 자세).',
      '숨을 들이마시며 배를 아래로 부드럽게 내리고 가슴과 시선을 앞쪽으로 엽니다(소 자세).',
    ],
    partnerChecks: [
      '팔꿈치가 구부러지지 않고 매트를 안정적으로 짚고 있는지 확인해요.',
      '호흡 속도에 맞춰 척추를 한 마디씩 천천히 움직이는지 봐주세요.',
      '목이 너무 젖혀져 불편해 보이지 않는지 살펴봐요.',
    ],
    precautions: [
      '허리를 아래로 내릴 때 과도하게 꺾지 말고 가슴을 편다는 느낌으로 움직입니다.',
      '손목이 불편하면 주먹을 가볍게 쥐고 바닥을 짚어도 됩니다.',
    ],
    breathingCue: '등 말 때 내쉬고, 가슴 열 때 들이마시기',
    diagramKey: 'cat_cow',
  },
  {
    id: 'flex-shoulder-opener',
    name: '가슴·어깨 활짝 열기',
    domain: 'flexibility',
    difficulty: '기초',
    needsDualView: false,
    frontCue: '양팔 높이가 좌우 대칭을 이루며 어깨가 으쓱 올라가지 않는지 확인',
    sideCue: '허리를 과하게 젖히지 않고 가슴과 날개뼈만 부드럽게 모아 주는지 확인',
    targetBenefit: '책상에 오래 앉아 굽은 어깨와 가슴 근육을 시원하게 펴 줍니다.',
    postureSteps: [
      '발을 어깨너비로 벌리고 바르게 서서 양팔을 양옆으로 크게 벌립니다.',
      '가슴을 앞으로 내밀며 양팔을 등 뒤쪽으로 부드럽게 모아 날개뼈를 조입니다.',
      '잠시 유지한 뒤 다시 팔을 앞으로 둥글게 모아 등을 넓혀 줍니다.',
    ],
    partnerChecks: [
      '어깨가 귀 쪽으로 으쓱 올라가지 않고 아래로 내려가 있는지 확인해요.',
      '허리를 과하게 뒤로 젖히지 않고 가슴만 펴고 있는지 봐주세요.',
      '좌우 팔 높이가 대칭을 이루며 부드럽게 움직이는지 살펴봐요.',
    ],
    precautions: [
      '어깨 관절이 딱딱하다면 반동 없이 편안한 범위까지만 뒤로 보냅니다.',
      '턱을 당겨 목이 앞으로 나오지 않게 바른 시선을 유지합니다.',
    ],
    breathingCue: '팔을 벌려 가슴을 열 때 깊게 들이마시기',
    diagramKey: 'shoulder_opener',
  },

  // 순발력·민첩성 (Power / Agility)
  {
    id: 'power-lateral-hop',
    name: '라인 좌우 사이드 홉',
    domain: 'power',
    difficulty: '기초',
    needsDualView: false,
    frontCue: '두 발이 모인 채 바닥 선을 좌우로 가볍게 넘나드는지 확인',
    sideCue: '무릎을 살짝 굽혀 충격을 흡수하고 앞꿈치로 탄력 있게 착지하는지 확인',
    targetBenefit: '발목 탄력과 민첩성을 길러 방향 전환과 빠른 출발 능력을 키워 줍니다.',
    postureSteps: [
      '바닥의 선(또는 가상의 선)을 기준으로 두 발을 모아 옆에 섭니다.',
      '무릎을 살짝 굽힌 채 양팔로 균형을 잡으며 선을 넘어 좌우로 가볍게 뜁니다.',
      '발이 땅에 닿자마자 스프링처럼 빠르게 반대쪽으로 튕겨 나갑니다.',
    ],
    partnerChecks: [
      '두 발이 따로 떨어지지 않고 함께 착지하는지 확인해요.',
      '몸이 너무 위아래로 높게 뜨지 않고 낮고 빠르게 움직이는지 봐주세요.',
      '쿵 소리가 나지 않도록 발 앞꿈치로 사뿐하게 뛰는지 살펴봐요.',
    ],
    precautions: [
      '발목이 흔들리지 않도록 바닥의 미끄러운 물건이 없는지 먼저 확인합니다.',
      '무릎을 곧게 편 채로 뛰면 충격을 받으니 반드시 살짝 구부립니다.',
    ],
    breathingCue: '리듬에 맞춰 가볍고 일정하게 호흡하기',
    diagramKey: 'lateral_hop',
  },
  {
    id: 'power-mini-jump-squat',
    name: '미니 점프 스쿼트',
    domain: 'power',
    difficulty: '도전',
    needsDualView: true,
    frontCue: '점프 후 착지할 때 양 무릎이 안쪽으로 모이지 않고 곧게 유지되는지 확인',
    sideCue: '착지 순간 엉덩이를 뒤로 빼며 무릎을 부드럽게 굽혀 소리를 줄이는지 확인',
    targetBenefit: '순간적으로 지면을 강하게 차는 하체 순발력을 길러 50m 달리기 출발이 빨라집니다.',
    postureSteps: [
      '발을 어깨너비로 벌리고 엉덩이를 살짝 뒤로 빼며 반만 앉은 준비 자세를 취합니다.',
      '팔을 뒤에서 앞으로 힘차게 흔들며 발바닥으로 바닥을 밀어 가볍게 점프합니다.',
      '무릎을 부드럽게 굽히며 소리 없이 착지해 바로 다음 동작으로 이어 갑니다.',
    ],
    partnerChecks: [
      '착지할 때 무릎이 안쪽으로 모이지 않는지 정면에서 확인해요.',
      '발끝부터 발뒤꿈치 순서로 부드럽게 착지해 소리가 작은지 들어봐요.',
      '상체가 앞으로 너무 숙여지지 않고 시선이 앞을 보는지 확인해요.',
    ],
    precautions: [
      '높이 뛰기보다 부드럽고 안전한 착지 자세가 훨씬 중요합니다.',
      '무릎이 피곤하면 점프 대신 발뒤꿈치를 빠르게 드는 카프 레이즈로 바꿉니다.',
    ],
    breathingCue: '점프하며 내쉬고, 착지하며 들이마시기',
    diagramKey: 'mini_jump_squat',
  },
  {
    id: 'power-quick-step',
    name: '제자리 빠른 스텝 터치',
    domain: 'power',
    difficulty: '기초',
    needsDualView: false,
    frontCue: '무릎이 흔들리지 않고 낮고 안정적인 자세로 좌우 빠르게 터치하는지 확인',
    sideCue: '상체가 지나치게 숙여지지 않고 앞꿈치로 가볍게 스텝을 밟는지 확인',
    targetBenefit: '발의 회전 속도와 신경 반응 속도를 높여 달리기 스타트와 민첩성을 길러 줍니다.',
    postureSteps: [
      '무릎과 엉덩이를 살짝 낮춘 운동 준비 자세(낮은 자세)를 잡습니다.',
      '제자리에서 발 앞꿈치로 최대한 빠르고 가볍게 다다다다 발을 구릅니다.',
      '5초마다 짝꿍이 손짓이나 구호를 주면 즉시 한쪽 발을 옆으로 뻗어 터치합니다.',
    ],
    partnerChecks: [
      '자세가 너무 높게 서지 않고 무릎을 살짝 굽힌 준비 자세를 유지하는지 봐요.',
      '어깨가 긴장해 올라가지 않고 팔이 빠르게 움직이는지 확인해요.',
      '짝꿍의 구호나 손짓에 맞춰 빠르게 반응하는지 응원해 주세요.',
    ],
    precautions: [
      '바닥을 너무 세게 밟지 말고 가볍고 경쾌한 스텝을 유지합니다.',
      '주변 친구와 부딪히지 않게 양팔 간격을 충분히 확보합니다.',
    ],
    breathingCue: '빠른 발놀림 중에도 입으로 짧게 호흡 이어가기',
    diagramKey: 'quick_step',
  },
  {
    id: 'power-skater-step',
    name: '스케이터 좌우 스텝',
    domain: 'power',
    difficulty: '표준',
    needsDualView: true,
    frontCue: '지지하는 다리의 무릎이 안으로 꺾이지 않고 발끝과 일직선인지 확인',
    sideCue: '상체를 살짝 숙여 균형을 잡고 뒤로 교차하는 발이 가볍게 닿는지 확인',
    targetBenefit: '좌우 균형 감각과 한 발 지지 순발력을 동시에 길러 줍니다.',
    postureSteps: [
      '오른쪽으로 크게 옆걸음질하며 왼발은 오른발 뒤쪽으로 가볍게 교차합니다.',
      '상체를 살짝 숙이며 왼손으로 오른발 앞을 가리키듯 균형을 잡습니다.',
      '오른발로 지면을 밀어 반대쪽(왼쪽)으로 부드럽게 이동하며 반복합니다.',
    ],
    partnerChecks: [
      '착지한 쪽 무릎이 흔들리지 않고 발끝 방향을 향하는지 확인해요.',
      '뒤로 교차하는 다리가 바닥을 세게 치지 않고 가볍게 닿는지 봐주세요.',
      '좌우 이동 폭이 균일하고 시선이 앞을 향하는지 살펴봐요.',
    ],
    precautions: [
      '너무 멀리 뛰려다 중심을 잃지 않도록 안전하게 제어 가능한 거리만 이동합니다.',
      '미끄럼 방지를 위해 운동화 끈이 풀리지 않았는지 먼저 확인합니다.',
    ],
    breathingCue: '좌우로 밀어낼 때마다 숨을 짧게 내쉬기',
    diagramKey: 'skater_step',
  },
];

export function getExercisesByDomain(domain: FitnessDomain): Exercise[] {
  return EXERCISES.filter((e) => e.domain === domain);
}

function buildPrioritizedQueue(weakDomains: FitnessDomain[]): {
  exercise: Exercise;
  reason: string;
}[] {
  const allDomains: FitnessDomain[] = ['flexibility', 'cardio', 'strength', 'power'];
  const primaryWeak = weakDomains[0] ?? 'cardio';
  const secondaryWeak = weakDomains[1] ?? allDomains.find((d) => d !== primaryWeak) ?? 'strength';

  // Always start with a friendly dynamic/flexibility opener so students warm up joints safely
  const flexPool = getExercisesByDomain('flexibility');
  const primaryPool = getExercisesByDomain(primaryWeak);
  const secondaryPool = getExercisesByDomain(secondaryWeak);
  const remainingDomains = allDomains.filter(
    (d) => d !== primaryWeak && d !== secondaryWeak
  );

  const candidates: { exercise: Exercise; reason: string }[] = [];
  const usedIds = new Set<string>();

  const pushUnique = (ex: Exercise | undefined, reason: string) => {
    if (!ex || usedIds.has(ex.id)) return;
    usedIds.add(ex.id);
    candidates.push({ exercise: ex, reason });
  };

  // Round 1: Safe mobility/warm-up opener (uses flexibility or primaryWeak if flex is weak)
  if (primaryWeak === 'flexibility') {
    pushUnique(flexPool[0], '유연성 집중 보완 · 준비 운동');
  } else {
    pushUnique(flexPool[0], '수업 전 관절 풀기 · 유연성');
  }

  // Round 2: Primary weak domain #1
  pushUnique(primaryPool[0], `${DOMAIN_META[primaryWeak].label} 집중 보완`);

  // Round 3: Secondary weak domain #1
  pushUnique(secondaryPool[0], `${DOMAIN_META[secondaryWeak].label} 강화`);

  // Round 4: Primary weak domain #2
  pushUnique(primaryPool[1] ?? primaryPool[0], `${DOMAIN_META[primaryWeak].label} 집중 보완`);

  // Round 5: Remaining domain balanced fitness
  for (const dom of remainingDomains) {
    const pool = getExercisesByDomain(dom);
    pushUnique(pool[0], `${DOMAIN_META[dom].label} 균형 발달`);
  }

  // Round 6+: Additional drills from primary/secondary/remaining
  pushUnique(secondaryPool[1], `${DOMAIN_META[secondaryWeak].label} 강화`);
  pushUnique(primaryPool[2], `${DOMAIN_META[primaryWeak].label} 심화 연습`);
  for (const dom of allDomains) {
    for (const ex of getExercisesByDomain(dom)) {
      pushUnique(ex, `${DOMAIN_META[dom].label} 추가 훈련`);
    }
  }

  return candidates;
}

export function generatePersonalizedProgram(
  evalA: StudentEvaluation,
  evalB: StudentEvaluation | null,
  duration: ProgramDuration,
  mode: PartnerMode
): WorkoutRound[] {
  const totalRounds = duration; // 1 round = 30s A + 30s B = 1 min exact!

  if (mode === 'solo' || !evalB) {
    const queueA = buildPrioritizedQueue(evalA.weakDomains);
    return Array.from({ length: totalRounds }, (_, idx) => {
      const item = queueA[idx % queueA.length];
      return {
        roundNumber: idx + 1,
        exerciseA: item.exercise,
        exerciseB: item.exercise,
        reasonA: item.reason,
        reasonB: item.reason,
      };
    });
  }

  if (mode === 'partner-shared') {
    // Merge both students' weak domains so both benefit from the shared 30s/30s station
    const combinedWeak: FitnessDomain[] = [];
    for (const d of [...evalA.weakDomains, ...evalB.weakDomains]) {
      if (!combinedWeak.includes(d)) combinedWeak.push(d);
    }
    const sharedQueue = buildPrioritizedQueue(combinedWeak);
    return Array.from({ length: totalRounds }, (_, idx) => {
      const item = sharedQueue[idx % sharedQueue.length];
      return {
        roundNumber: idx + 1,
        exerciseA: item.exercise,
        exerciseB: item.exercise,
        reasonA: item.reason,
        reasonB: item.reason,
      };
    });
  }

  // partner-individual: each student performs their own tailored exercise during their 30s turn!
  const queueA = buildPrioritizedQueue(evalA.weakDomains);
  const queueB = buildPrioritizedQueue(evalB.weakDomains);

  return Array.from({ length: totalRounds }, (_, idx) => {
    const itemA = queueA[idx % queueA.length];
    const itemB = queueB[idx % queueB.length];
    return {
      roundNumber: idx + 1,
      exerciseA: itemA.exercise,
      exerciseB: itemB.exercise,
      reasonA: itemA.reason,
      reasonB: itemB.reason,
    };
  });
}
