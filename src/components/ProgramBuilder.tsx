import React, { useState } from 'react';
import { Play, RefreshCw, Users, User, ArrowLeftRight, ChevronDown } from 'lucide-react';
import type {
  PartnerMode,
  ProgramDuration,
  StudentEvaluation,
  WorkoutRound,
} from '../types/fitness';
import { DOMAIN_META } from '../data/papsStandards';
import { EXERCISES } from '../data/exercises';

interface ProgramBuilderProps {
  evalA: StudentEvaluation;
  evalB: StudentEvaluation | null;
  duration: ProgramDuration;
  mode: PartnerMode;
  rounds: WorkoutRound[];
  onChangeDuration: (duration: ProgramDuration) => void;
  onChangeMode: (mode: PartnerMode) => void;
  onResetToRecommended: () => void;
  onReplaceRoundExercise: (
    roundIndex: number,
    target: 'A' | 'B' | 'both',
    exerciseId: string
  ) => void;
  onStartTimer: () => void;
}

const DURATIONS: ProgramDuration[] = [5, 6, 8, 10];

export const ProgramBuilder: React.FC<ProgramBuilderProps> = ({
  evalA,
  evalB,
  duration,
  mode,
  rounds,
  onChangeDuration,
  onChangeMode,
  onResetToRecommended,
  onReplaceRoundExercise,
  onStartTimer,
}) => {
  const [editingRound, setEditingRound] = useState<number | null>(null);

  const isPartner = mode !== 'solo' && evalB !== null;

  return (
    <section id="program" className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm font-medium text-sky-700 mb-1">
            02. 체육 수업 전 5~10분 맞춤 운동 설계
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            30초 교대 개인별 맞춤 프로그램
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            1라운드는 짝꿍 A 30초 + 짝꿍 B 30초로 정확히 1분입니다. 한 친구가 운동하는 30초 동안
            다른 친구는 숨을 고르며 정확한 자세를 봐주고 안전을 확인합니다.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartTimer}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-sky-600 text-white text-sm font-bold hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>이 프로그램으로 바로 시작</span>
        </button>
      </div>

      {/* Controls Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Duration Selector */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-slate-500">
            수업 전 가용 시간 (정확히 1분 단위)
          </span>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {DURATIONS.map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => onChangeDuration(mins)}
                className={`px-4 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                  duration === mins
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mins}분 ({mins}라운드)
              </button>
            ))}
          </div>
        </div>

        {/* Mode Selector */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-slate-500">
            짝꿍 진행 방식
          </span>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => onChangeMode('partner-individual')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'partner-individual'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-sky-600" />
              <span>각자 맞춤 번갈아 하기</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('partner-shared')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'partner-shared'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-emerald-600" />
              <span>함께 같은 동작 번갈아 하기</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('solo')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'solo'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5 text-slate-600" />
              <span>혼자 하기 (30초/30초)</span>
            </button>
          </div>
        </div>

        {/* Reset Recommended */}
        <button
          type="button"
          onClick={onResetToRecommended}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap self-start lg:self-end"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>체력 측정 기준 자동 재구성</span>
        </button>
      </div>

      {/* Partner Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-700">
              짝꿍 A · {evalA.student.className}
            </p>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">
              {evalA.student.name}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              집중 보완: {evalA.weakDomains.map((d) => DOMAIN_META[d].label).join(' · ')}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-xs text-slate-500 block">총 운동 시간</span>
            <span className="font-mono-num text-lg font-bold text-slate-900">
              {duration * 30}초 실시
            </span>
          </div>
        </div>

        {isPartner && evalB ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                짝꿍 B · {evalB.student.className}
              </p>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                {evalB.student.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                집중 보완: {evalB.weakDomains.map((d) => DOMAIN_META[d].label).join(' · ')}
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs text-slate-500 block">총 코칭 시간</span>
              <span className="font-mono-num text-lg font-bold text-slate-900">
                {duration * 30}초 관찰
              </span>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-slate-600">혼자 연습 모드</p>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                30초 운동 · 30초 휴식
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                짝 없이 혼자서도 안전하게 호흡을 고르며 진행할 수 있습니다.
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs text-slate-500 block">전체 소요</span>
              <span className="font-mono-num text-lg font-bold text-slate-900">
                {duration}분 00초
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Round-by-Round Timeline */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">
            라운드별 세부 시간표 ({duration}분 00초)
          </h3>
          <span className="text-xs text-slate-500">
            각 라운드를 눌러 운동 동작을 다른 동작으로 바꿀 수 있습니다.
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {rounds.map((round, index) => {
            const isEditing = editingRound === index;
            const startMin = index;
            return (
              <div key={round.roundNumber} className="p-5 sm:px-6 transition-colors hover:bg-slate-50/70">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Round index & time */}
                  <div className="flex items-center gap-4 min-w-[160px]">
                    <span className="font-mono-num text-sm font-bold text-slate-900 w-20 shrink-0">
                      {String(startMin).padStart(2, '0')}:00–{String(startMin + 1).padStart(2, '0')}:00
                    </span>
                    <span className="text-sm font-semibold text-slate-700">
                      {round.roundNumber}라운드
                    </span>
                  </div>

                  {/* Partner A & Partner B assignments */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Turn 1 (00-30s) */}
                    <div className="flex items-start justify-between gap-3 pr-2">
                      <div>
                        <p className="text-xs text-slate-500">
                          전반 30초 · <span className="font-semibold text-sky-700">{evalA.student.name} 운동</span>
                          {isPartner && evalB ? ` (${evalB.student.name} 자세 코치)` : ''}
                        </p>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">
                          {round.exerciseA.name}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {DOMAIN_META[round.exerciseA.domain].label} · {round.reasonA}
                        </p>
                      </div>
                    </div>

                    {/* Turn 2 (30-60s) */}
                    <div className="flex items-start justify-between gap-3">
                      {isPartner && evalB ? (
                        <div>
                          <p className="text-xs text-slate-500">
                            후반 30초 · <span className="font-semibold text-emerald-700">{evalB.student.name} 운동</span>
                            {` (${evalA.student.name} 자세 코치)`}
                          </p>
                          <p className="text-sm font-bold text-slate-900 mt-0.5">
                            {round.exerciseB.name}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {DOMAIN_META[round.exerciseB.domain].label} · {round.reasonB}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs text-slate-500">
                            후반 30초 · <span className="font-semibold text-slate-700">휴식 및 자세 점검</span>
                          </p>
                          <p className="text-sm font-medium text-slate-600 mt-0.5">
                            호흡 정리 및 다음 동작 확인
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Swap button */}
                  <button
                    type="button"
                    onClick={() => setEditingRound(isEditing ? null : index)}
                    className="inline-flex items-center gap-1 px-3 py-2 min-h-[38px] rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0 self-start lg:self-center"
                  >
                    <span>동작 변경</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isEditing ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Inline Exercise Swapper */}
                {isEditing && (
                  <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-sky-700 mb-1.5">
                        {mode === 'partner-shared' || mode === 'solo'
                          ? '이 라운드 동작 선택'
                          : `${evalA.student.name} 동작 변경`}
                      </label>
                      <select
                        value={round.exerciseA.id}
                        onChange={(e) =>
                          onReplaceRoundExercise(
                            index,
                            mode === 'partner-individual' ? 'A' : 'both',
                            e.target.value
                          )
                        }
                        className="w-full h-10 px-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                      >
                        {EXERCISES.map((ex) => (
                          <option key={ex.id} value={ex.id}>
                            [{DOMAIN_META[ex.domain].label}] {ex.name} ({ex.difficulty})
                          </option>
                        ))}
                      </select>
                    </div>

                    {mode === 'partner-individual' && evalB && (
                      <div>
                        <label className="block text-xs font-semibold text-emerald-700 mb-1.5">
                          {evalB.student.name} 동작 변경
                        </label>
                        <select
                          value={round.exerciseB.id}
                          onChange={(e) =>
                            onReplaceRoundExercise(index, 'B', e.target.value)
                          }
                          className="w-full h-10 px-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                        >
                          {EXERCISES.map((ex) => (
                            <option key={ex.id} value={ex.id}>
                              [{DOMAIN_META[ex.domain].label}] {ex.name} ({ex.difficulty})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
