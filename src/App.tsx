import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Play, Users, Clock, ShieldCheck } from 'lucide-react';
import type {
  PartnerMode,
  ProgramDuration,
  StudentProfile,
  WorkoutRound,
  WorkoutSessionLog,
} from './types/fitness';
import { DEFAULT_STUDENTS, DOMAIN_META, evaluateStudentPaps } from './data/papsStandards';
import { EXERCISES, generatePersonalizedProgram } from './data/exercises';
import { FitnessAssessment } from './components/FitnessAssessment';
import { ProgramBuilder } from './components/ProgramBuilder';
import { PartnerTimer } from './components/PartnerTimer';
import { ExerciseLibrary } from './components/ExerciseLibrary';

const STORAGE_KEYS = {
  students: 'teunteun6_students_v1',
  logs: 'teunteun6_session_logs_v1',
};

function loadInitialStudents(): StudentProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.students);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >= 2) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default profiles
  }
  return DEFAULT_STUDENTS;
}

function loadInitialLogs(): WorkoutSessionLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.logs);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback empty
  }
  return [];
}

export default function App() {
  const [students, setStudents] = useState<StudentProfile[]>(loadInitialStudents);
  const [studentAId, setStudentAId] = useState<string>(() => loadInitialStudents()[0].id);
  const [studentBId, setStudentBId] = useState<string>(
    () => loadInitialStudents()[1]?.id ?? loadInitialStudents()[0].id
  );
  const [duration, setDuration] = useState<ProgramDuration>(6);
  const [mode, setMode] = useState<PartnerMode>('partner-individual');
  const [customRounds, setCustomRounds] = useState<WorkoutRound[] | null>(null);
  const [sessionLogs, setSessionLogs] = useState<WorkoutSessionLog[]>(loadInitialLogs);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [partnerImgFailed, setPartnerImgFailed] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors
    }
  }, [students]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.logs, JSON.stringify(sessionLogs));
    } catch {
      // Ignore storage quota errors
    }
  }, [sessionLogs]);

  const studentA = students.find((s) => s.id === studentAId) ?? students[0];
  const studentB =
    mode === 'solo'
      ? null
      : students.find((s) => s.id === studentBId) ?? students[1] ?? students[0];

  const evalA = useMemo(() => evaluateStudentPaps(studentA), [studentA]);
  const evalB = useMemo(
    () => (studentB ? evaluateStudentPaps(studentB) : null),
    [studentB]
  );

  const recommendedRounds = useMemo(
    () => generatePersonalizedProgram(evalA, evalB, duration, mode),
    [evalA, evalB, duration, mode]
  );

  const activeRounds = customRounds ?? recommendedRounds;

  // Clear manual overrides when core parameters change so personalized engine refreshes
  useEffect(() => {
    setCustomRounds(null);
  }, [studentAId, studentBId, duration, mode]);

  const handleUpdateStudent = (updated: StudentProfile) => {
    setStudents((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const handleAddStudent = (created: StudentProfile) => {
    setStudents((prev) => [...prev, created]);
  };

  const handleDeleteStudent = (id: string) => {
    setStudents((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (studentAId === id && next[0]) setStudentAId(next[0].id);
      if (studentBId === id && next[1]) setStudentBId(next[1].id);
      else if (studentBId === id && next[0]) setStudentBId(next[0].id);
      return next;
    });
  };

  const handleReplaceRoundExercise = (
    roundIndex: number,
    target: 'A' | 'B' | 'both',
    exerciseId: string
  ) => {
    const chosen = EXERCISES.find((e) => e.id === exerciseId);
    if (!chosen) return;
    const base = customRounds ?? recommendedRounds;
    const next = base.map((round, idx) => {
      if (idx !== roundIndex) return round;
      if (target === 'both') {
        return {
          ...round,
          exerciseA: chosen,
          exerciseB: chosen,
          reasonA: '선생님/학생 직접 선택',
          reasonB: '선생님/학생 직접 선택',
        };
      }
      if (target === 'A') {
        return {
          ...round,
          exerciseA: chosen,
          reasonA: '직접 선택한 동작',
        };
      }
      return {
        ...round,
        exerciseB: chosen,
        reasonB: '직접 선택한 동작',
      };
    });
    setCustomRounds(next);
  };

  const handleCompleteSession = (log: WorkoutSessionLog) => {
    setSessionLogs((prev) => [log, ...prev].slice(0, 20));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Bar Contract: [Brand wordmark] — [4 nav links] — [1 primary CTA] */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            튼튼6 체력코치
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#assessment"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              체력 측정
            </a>
            <a
              href="#program"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              맞춤 프로그램
            </a>
            <a
              href="#timer"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              짝꿍 타이머
            </a>
            <a
              href="#library"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              동작 도감
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('timer')}
              className="px-4 py-2 min-h-[40px] rounded-xl bg-sky-600 text-white text-xs sm:text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              수업 전 운동 시작
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-20">
        {/* Hero Split Section */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Hero Copy (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-2">
              <div className="space-y-4">
                <p className="text-sm font-medium text-slate-500">
                  초등학교 6학년 체육 수업 전 루틴 · PAPS 기반 개인별 처방 · 30초 짝꿍 교대
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.18]">
                  체력 측정 결과로 만드는 6학년 맞춤 10분 운동
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  본 수업 시작 전 5~10분 동안 짝꿍과 30초씩 번갈아 운동합니다.
                  한 친구가 움직일 때 다른 친구는 휴식하며 정확한 자세와 안전을
                  바로 확인해 줍니다.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('timer')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-sky-600 text-white text-sm sm:text-base font-bold hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{duration}분 짝꿍 타이머 바로 열기</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('assessment')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white border border-slate-300 text-sm sm:text-base font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>체력 기록 입력하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Hero Visual Split (6 cols, equal stretch) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[240px]">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_pe_gym_warmup_1796280523433.jpg"
                    alt="초등학교 체육관 수업 전 준비 운동 공간"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm font-semibold text-slate-600">
                    초등학교 6학년 체육관 워밍업 코트
                  </div>
                )}
              </div>

              <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col justify-between">
                <div className="aspect-[4/3] sm:aspect-auto sm:flex-1 overflow-hidden bg-slate-50">
                  {!partnerImgFailed ? (
                    <img
                      src="/src/assets/images/partner_coaching_scene_1796280527253.jpg"
                      alt="짝꿍과 번갈아 운동하며 자세를 확인하는 6학년 학생들"
                      referrerPolicy="no-referrer"
                      onError={() => setPartnerImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs font-semibold text-slate-600">
                      30초 교대 짝꿍 자세 코칭
                    </div>
                  )}
                </div>
                <div className="p-4 border-t border-slate-100 bg-white">
                  <p className="text-xs font-semibold text-emerald-700">짝꿍 교대 규칙</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    30초 운동 · 30초 자세 봐주기
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Quick Status Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-3.5">
              <Users className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-slate-500">선택된 짝꿍 A</p>
                <p className="text-base font-bold text-slate-900 mt-0.5">
                  {evalA.student.name} ({evalA.averageGrade}등급)
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  보완: {evalA.weakDomains.map((d) => DOMAIN_META[d].label).join(' · ')}
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-3.5">
              <Users className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-slate-500">선택된 짝꿍 B</p>
                <p className="text-base font-bold text-slate-900 mt-0.5">
                  {evalB ? `${evalB.student.name} (${evalB.averageGrade}등급)` : '혼자 연습 모드'}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {evalB
                    ? `보완: ${evalB.weakDomains.map((d) => DOMAIN_META[d].label).join(' · ')}`
                    : '30초 운동 후 30초 휴식'}
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-slate-500">수업 전 루틴 시간</p>
                <p className="text-base font-bold text-slate-900 mt-0.5 tabular-nums">
                  {duration}분 00초 ({activeRounds.length}라운드)
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  라운드당 30초씩 교대 실시
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-slate-500">안전 동작 가이드</p>
                <p className="text-base font-bold text-slate-900 mt-0.5 tabular-nums">
                  {EXERCISES.length}종 동작 도감 수록
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  자세 순서 · 체크포인트 · 유의점 제공
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 01. Fitness Assessment */}
        <div className="scroll-mt-20">
          <FitnessAssessment
            students={students}
            studentAId={studentAId}
            studentBId={studentBId}
            evalA={evalA}
            evalB={evalB}
            onSelectStudentA={setStudentAId}
            onSelectStudentB={setStudentBId}
            onUpdateStudent={handleUpdateStudent}
            onAddStudent={handleAddStudent}
            onDeleteStudent={handleDeleteStudent}
            onGoToProgram={() => scrollToSection('program')}
          />
        </div>

        {/* 02. Personalized 5-10 min Program Builder */}
        <div className="scroll-mt-20">
          <ProgramBuilder
            evalA={evalA}
            evalB={evalB}
            duration={duration}
            mode={mode}
            rounds={activeRounds}
            onChangeDuration={setDuration}
            onChangeMode={setMode}
            onResetToRecommended={() => setCustomRounds(null)}
            onReplaceRoundExercise={handleReplaceRoundExercise}
            onStartTimer={() => scrollToSection('timer')}
          />
        </div>

        {/* 03. Partner 30s/30s Timer & Coaching Stage */}
        <div className="scroll-mt-20">
          <PartnerTimer
            studentA={studentA}
            studentB={studentB}
            duration={duration}
            mode={mode}
            rounds={activeRounds}
            sessionLogs={sessionLogs}
            onCompleteSession={handleCompleteSession}
          />
        </div>

        {/* 04. Exercise Posture & Safety Guide */}
        <div className="scroll-mt-20">
          <ExerciseLibrary />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>튼튼6 체력코치 · 초등학교 6학년 체육 수업 전 체력 향상 도우미</span>
          <span>무리한 동작이나 통증이 느껴지면 즉시 멈추고 선생님께 알리세요.</span>
        </div>
      </footer>
    </div>
  );
}
