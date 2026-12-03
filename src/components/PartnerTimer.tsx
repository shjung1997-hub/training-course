import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckSquare,
  Square,
  ShieldAlert,
  Eye,
  Award,
  Wind,
} from 'lucide-react';
import type {
  PartnerMode,
  ProgramDuration,
  StudentProfile,
  WorkoutRound,
  WorkoutSessionLog,
} from '../types/fitness';
import { DOMAIN_META } from '../data/papsStandards';
import { Pose3DViewer } from './Pose3DViewer';
import { playCountdownTick, playFinishChime, playSwapWhistle } from '../utils/sound';

interface PartnerTimerProps {
  studentA: StudentProfile;
  studentB: StudentProfile | null;
  duration: ProgramDuration;
  mode: PartnerMode;
  rounds: WorkoutRound[];
  sessionLogs: WorkoutSessionLog[];
  onCompleteSession: (log: WorkoutSessionLog) => void;
}

const PHASE_SECONDS = 30;

export const PartnerTimer: React.FC<PartnerTimerProps> = ({
  studentA,
  studentB,
  duration,
  mode,
  rounds,
  sessionLogs,
  onCompleteSession,
}) => {
  const [roundIndex, setRoundIndex] = useState(0);
  const [turn, setTurn] = useState<'A' | 'B'>('A'); // A = first 30s, B = second 30s
  const [secondsLeft, setSecondsLeft] = useState(PHASE_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [checkedKeys, setCheckedKeys] = useState<Record<string, boolean>>({});
  const [swapOrder, setSwapOrder] = useState(false);

  const completedRef = useRef(false);

  // Reset when program length or mode changes
  useEffect(() => {
    setRoundIndex(0);
    setTurn('A');
    setSecondsLeft(PHASE_SECONDS);
    setIsRunning(false);
    setIsCompleted(false);
    setCheckedKeys({});
    completedRef.current = false;
  }, [duration, mode, rounds.length]);

  const isPartner = mode !== 'solo' && studentB !== null;
  const activeRound = rounds[roundIndex] ?? rounds[0];

  const firstStudent = swapOrder && studentB ? studentB : studentA;
  const secondStudent = swapOrder && studentB ? studentA : studentB;

  const isSoloRest = !isPartner && turn === 'B';
  const activeStudent = turn === 'A' ? firstStudent : secondStudent ?? firstStudent;
  const coachStudent = turn === 'A' ? secondStudent : firstStudent;

  const activeExercise =
    turn === 'A'
      ? swapOrder && isPartner
        ? activeRound.exerciseB
        : activeRound.exerciseA
      : swapOrder && isPartner
      ? activeRound.exerciseA
      : activeRound.exerciseB;

  const totalPhases = rounds.length * 2;
  const currentPhaseIndex = roundIndex * 2 + (turn === 'A' ? 0 : 1);
  const totalSecondsRemaining =
    (totalPhases - currentPhaseIndex - 1) * PHASE_SECONDS + secondsLeft;

  const formatMMSS = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Timer interval
  useEffect(() => {
    if (!isRunning || isCompleted) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 4 && prev > 1) {
          playCountdownTick(soundEnabled);
        }

        if (prev > 1) {
          return prev - 1;
        }

        // Transition to next phase or round
        if (turn === 'A') {
          playSwapWhistle(soundEnabled);
          setTurn('B');
          return PHASE_SECONDS;
        }

        if (roundIndex + 1 < rounds.length) {
          playSwapWhistle(soundEnabled);
          setRoundIndex((r) => r + 1);
          setTurn('A');
          return PHASE_SECONDS;
        }

        // All rounds finished!
        playFinishChime(soundEnabled);
        setIsRunning(false);
        setIsCompleted(true);
        if (!completedRef.current) {
          completedRef.current = true;
          const passedCount = Object.values(checkedKeys).filter(Boolean).length;
          onCompleteSession({
            id: `log-${Date.now()}`,
            completedAt: new Date().toLocaleTimeString('ko-KR', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            durationMinutes: duration,
            mode,
            studentAName: studentA.name,
            studentBName: isPartner && studentB ? studentB.name : undefined,
            roundsCompleted: rounds.length,
            postureChecksPassed: passedCount,
          });
        }
        return 0;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    isRunning,
    isCompleted,
    turn,
    roundIndex,
    rounds.length,
    soundEnabled,
    checkedKeys,
    duration,
    mode,
    studentA.name,
    studentB,
    isPartner,
    onCompleteSession,
  ]);

  const handleRestart = () => {
    setRoundIndex(0);
    setTurn('A');
    setSecondsLeft(PHASE_SECONDS);
    setIsRunning(false);
    setIsCompleted(false);
    setCheckedKeys({});
    completedRef.current = false;
  };

  const handleNext = () => {
    if (isCompleted) return;
    if (turn === 'A') {
      setTurn('B');
      setSecondsLeft(PHASE_SECONDS);
    } else if (roundIndex + 1 < rounds.length) {
      setRoundIndex((r) => r + 1);
      setTurn('A');
      setSecondsLeft(PHASE_SECONDS);
    } else {
      setIsRunning(false);
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    setIsCompleted(false);
    completedRef.current = false;
    if (turn === 'B') {
      setTurn('A');
      setSecondsLeft(PHASE_SECONDS);
    } else if (roundIndex > 0) {
      setRoundIndex((r) => r - 1);
      setTurn('B');
      setSecondsLeft(PHASE_SECONDS);
    } else {
      setSecondsLeft(PHASE_SECONDS);
    }
  };

  const toggleCheck = (idx: number) => {
    const key = `${roundIndex}-${turn}-${idx}`;
    setCheckedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // SVG Ring progress math
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const progressRatio = secondsLeft / PHASE_SECONDS;
  const strokeDashoffset = circumference * (1 - progressRatio);
  const ringColor = isSoloRest
    ? '#64748B'
    : turn === 'A'
    ? '#0284C7'
    : '#059669';

  return (
    <section id="timer" className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm font-medium text-sky-700 mb-1">
            03. 실시간 30초 교대 짝꿍 타이머 & 자세 코칭
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            수업 전 체력 깨우기 라이브 코칭 보드
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            30초마다 신호음이 울리면 역할을 바꿉니다. 쉬는 친구는 오른쪽 체크포인트를 보고
            운동하는 짝꿍의 자세를 바로 잡아 주세요.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {isPartner && (
            <button
              type="button"
              onClick={() => setSwapOrder((prev) => !prev)}
              className="px-3.5 py-2 min-h-[40px] rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              순서 바꾸기 ({firstStudent.name} 먼저)
            </button>
          )}
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-sky-600" />
                <span>신호음 켜짐</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" />
                <span>신호음 꺼짐</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Two-Zone Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left/Top Zone (7 cols): Giant Gym Timer & Role Banner */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          {/* Top Progress Meta */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 tabular-nums">
              <span>{roundIndex + 1} / {rounds.length} 라운드</span>
              <span aria-hidden="true">·</span>
              <span>
                {isPartner
                  ? turn === 'A'
                    ? '전반 30초 (A 운동)'
                    : '후반 30초 (B 운동)'
                  : turn === 'A'
                  ? '30초 운동'
                  : '30초 휴식'}
              </span>
            </div>
            <div className="text-sm font-semibold text-slate-600 font-mono-num">
              전체 남은 시간 {formatMMSS(isCompleted ? 0 : totalSecondsRemaining)}
            </div>
          </div>

          {isCompleted ? (
            /* Workout Completion Screen */
            <div className="py-10 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <Award className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-700">
                  수업 전 체력 운동 완료
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  {duration}분 루틴을 모두 마쳤습니다!
                </h3>
                <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
                  {isPartner && studentB
                    ? `${studentA.name} 학생과 ${studentB.name} 학생이 서로의 자세를 ${Object.values(checkedKeys).filter(Boolean).length}회 점검하며 안전하게 워밍업을 완료했습니다.`
                    : `${studentA.name} 학생이 ${rounds.length}개 라운드를 바른 자세로 완료했습니다.`}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-sky-600 text-white text-sm font-bold hover:bg-sky-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>처음부터 다시 하기</span>
              </button>
            </div>
          ) : (
            <>
              {/* Dual-Coded Active Role Split Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  className={`p-4 rounded-xl border ${
                    isSoloRest
                      ? 'bg-slate-50 border-slate-200'
                      : turn === 'A'
                      ? 'bg-sky-50 border-sky-200'
                      : 'bg-emerald-50 border-emerald-200'
                  }`}
                >
                  <p className="text-xs font-semibold text-slate-600">
                    {isSoloRest ? '휴식 구간' : '지금 운동하는 학생'}
                  </p>
                  <p className="text-lg font-bold text-slate-900 mt-0.5">
                    {isSoloRest ? `${activeStudent.name} · 호흡 정리` : activeStudent.name}
                  </p>
                  <p className="text-xs font-medium text-slate-700 mt-1">
                    {isSoloRest
                      ? '물 한 모금 마시고 다음 동작 준비'
                      : `${activeExercise.name} · 30초 실시`}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-slate-600">
                    {isPartner ? '휴식 & 자세 코치 역할' : '다음 순서 안내'}
                  </p>
                  <p className="text-lg font-bold text-slate-900 mt-0.5">
                    {isPartner && coachStudent
                      ? coachStudent.name
                      : roundIndex + 1 < rounds.length
                      ? rounds[roundIndex + 1].exerciseA.name
                      : '마지막 정리'}
                  </p>
                  <p className="text-xs font-medium text-slate-600 mt-1 flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>
                      {isPartner
                        ? '오른쪽 자세 체크포인트를 확인해 주세요'
                        : '정확한 자세 설명을 미리 읽어보세요'}
                    </span>
                  </p>
                </div>
              </div>

              {/* Giant SVG Countdown Ring */}
              <div className="py-2 flex flex-col items-center justify-center">
                <div className="relative w-52 h-52 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                    <circle
                      cx="100"
                      cy="100"
                      r={radius}
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="12"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r={radius}
                      fill="none"
                      stroke={ringColor}
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-[stroke-dashoffset] duration-300 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xs font-semibold text-slate-500">
                      {secondsLeft <= 3 && isRunning
                        ? '곧 교대합니다!'
                        : isSoloRest
                        ? '휴식 시간'
                        : '운동 시간'}
                    </span>
                    <span
                      className={`font-mono-num text-6xl font-bold tracking-tight mt-1 ${
                        secondsLeft <= 3 && isRunning
                          ? 'text-amber-600'
                          : 'text-slate-900'
                      }`}
                    >
                      {secondsLeft}
                    </span>
                    <span className="text-xs font-medium text-slate-500 mt-1">
                      초 남음
                    </span>
                  </div>
                </div>
              </div>

              {/* Large Touch-Friendly Controls */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[48px] rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                  <span>이전</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsRunning((r) => !r)}
                  className={`inline-flex items-center justify-center gap-2 px-8 py-3 min-h-[48px] rounded-xl text-white text-base font-bold transition-colors cursor-pointer ${
                    isRunning
                      ? 'bg-amber-600 hover:bg-amber-700'
                      : 'bg-sky-600 hover:bg-sky-700'
                  }`}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-5 h-5 fill-current" />
                      <span>일시정지</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 fill-current" />
                      <span>{secondsLeft === PHASE_SECONDS && roundIndex === 0 && turn === 'A' ? '타이머 시작' : '계속하기'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[48px] rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <span>다음</span>
                  <SkipForward className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleRestart}
                  title="처음부터 다시"
                  className="inline-flex items-center justify-center p-3 min-h-[48px] min-w-[48px] rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {/* Round Timeline Strip */}
          <div className="pt-4 border-t border-slate-100">
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
              {rounds.map((r, idx) => {
                const isCurrent = idx === roundIndex && !isCompleted;
                const isDone = idx < roundIndex || isCompleted;
                return (
                  <button
                    key={r.roundNumber}
                    type="button"
                    onClick={() => {
                      setRoundIndex(idx);
                      setTurn('A');
                      setSecondsLeft(PHASE_SECONDS);
                      setIsCompleted(false);
                      completedRef.current = false;
                    }}
                    className={`py-2 px-1 rounded-lg text-xs font-mono-num font-bold transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-sky-600 text-white'
                        : isDone
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {r.roundNumber}R
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Zone (5 cols): Live Posture & Partner Coaching Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {DOMAIN_META[activeExercise.domain].label} · {activeExercise.difficulty}
                </p>
                <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                  {activeExercise.name}
                </h3>
              </div>
              {isPartner && coachStudent && (
                <span className="text-xs font-semibold text-emerald-700 shrink-0">
                  코치: {coachStudent.name}
                </span>
              )}
            </div>

            {/* Live Interactive 3D Posture Viewer (Front + Side Split & 360 Orbit) */}
            <Pose3DViewer
              exercise={activeExercise}
              jerseyColorHex={turn === 'A' ? 0x0284c7 : 0x059669}
              heightClass="h-[260px] sm:h-[290px]"
            />

            {/* Interactive Partner Checklist */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-800">
                {isPartner && coachStudent
                  ? `${coachStudent.name}의 자세 코칭 체크포인트 (눌러서 확인)`
                  : '스스로 점검할 바른 자세 포인트'}
              </p>
              <div className="space-y-1.5">
                {activeExercise.partnerChecks.map((check, idx) => {
                  const key = `${roundIndex}-${turn}-${idx}`;
                  const checked = Boolean(checkedKeys[key]);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className={`w-full text-left p-3 min-h-[44px] rounded-xl border flex items-start gap-2.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                        checked
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span className="leading-snug">{check}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accurate Posture Steps */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-800">정확한 운동 자세 순서</p>
              <ol className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                {activeExercise.postureSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-num font-bold text-sky-700 shrink-0">
                      0{i + 1}.
                    </span>
                    <span className="leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Safety Precautions & Breathing */}
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
              <span>안전 유의점 및 호흡법</span>
            </div>
            <ul className="space-y-1 text-xs text-amber-950/90 leading-relaxed">
              {activeExercise.precautions.map((note, i) => (
                <li key={i}>• {note}</li>
              ))}
            </ul>
            <div className="pt-1.5 border-t border-amber-200/70 flex items-center gap-1.5 text-xs font-medium text-amber-900">
              <Wind className="w-3.5 h-3.5 shrink-0" />
              <span>호흡: {activeExercise.breathingCue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Completed Classroom Sessions History */}
      {sessionLogs.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            오늘 완료한 수업 전 운동 기록
          </h3>
          <div className="divide-y divide-slate-100">
            {sessionLogs.slice(0, 5).map((log) => (
              <div
                key={log.id}
                className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <span className="font-semibold text-slate-800">
                  {log.studentBName
                    ? `${log.studentAName} · ${log.studentBName} (짝꿍 교대)`
                    : `${log.studentAName} (혼자 연습)`}
                </span>
                <span className="text-slate-500 tabular-nums">
                  {log.durationMinutes}분 ({log.roundsCompleted}라운드) · 자세 점검 {log.postureChecksPassed}회 · {log.completedAt} 완료
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
