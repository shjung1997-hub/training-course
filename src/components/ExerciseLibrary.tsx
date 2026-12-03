import React, { useState } from 'react';
import { ShieldAlert, Eye, Wind, BookOpen } from 'lucide-react';
import type { Exercise, FitnessDomain } from '../types/fitness';
import { DOMAIN_META } from '../data/papsStandards';
import { EXERCISES } from '../data/exercises';
import { PostureDiagram } from './PostureDiagram';
import { Pose3DViewer } from './Pose3DViewer';

type DomainFilter = 'all' | FitnessDomain;

export const ExerciseLibrary: React.FC = () => {
  const [filter, setFilter] = useState<DomainFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(EXERCISES[4].id); // Default to Squat

  const filteredExercises =
    filter === 'all'
      ? EXERCISES
      : EXERCISES.filter((ex) => ex.domain === filter);

  const selectedExercise: Exercise =
    EXERCISES.find((ex) => ex.id === selectedId) ?? EXERCISES[0];

  const filterTabs: { id: DomainFilter; label: string }[] = [
    { id: 'all', label: `전체 ${EXERCISES.length}` },
    { id: 'cardio', label: '심폐지구력' },
    { id: 'flexibility', label: '유연성' },
    { id: 'strength', label: '근력·근지구력' },
    { id: 'power', label: '순발력' },
  ];

  return (
    <section id="library" className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm font-medium text-sky-700 mb-1">
            04. 6학년 안전 운동 동작 도감
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            정확한 운동 자세와 부상 예방 유의점
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            수업 전 짝꿍과 함께 동작을 미리 살펴보세요. 관절에 무리가 가지 않는
            6학년 맞춤형 체중 지지 운동 16가지를 정리했습니다.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl self-start lg:self-end">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                const firstInFilter =
                  tab.id === 'all'
                    ? EXERCISES[0]
                    : EXERCISES.find((e) => e.domain === tab.id);
                if (firstInFilter) setSelectedId(firstInFilter.id);
              }}
              className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Exercise Detail Spotlight + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Detailed Posture & Safety Sheet (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {DOMAIN_META[selectedExercise.domain].label} · 난이도 {selectedExercise.difficulty}
              </p>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                {selectedExercise.name}
              </h3>
            </div>
            <BookOpen className="w-5 h-5 text-sky-600 shrink-0" />
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {selectedExercise.targetBenefit}
          </p>

          {/* Interactive 3D Volumetric Posture Viewer (Front + Side Split & 360° Orbit) */}
          <Pose3DViewer
            exercise={selectedExercise}
            jerseyColorHex={0x0284c7}
            heightClass="h-[280px] sm:h-[310px]"
          />

          {selectedExercise.imageUrl && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 aspect-[4/3]">
              <img
                src={selectedExercise.imageUrl}
                alt={`${selectedExercise.name} 바른 자세 참고 일러스트`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Posture Steps */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900">정확한 운동 자세</h4>
            <ol className="space-y-1.5 text-sm text-slate-700">
              {selectedExercise.postureSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono-num text-xs font-bold text-sky-700 mt-0.5 shrink-0">
                    0{i + 1}.
                  </span>
                  <span className="leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Partner Coaching Points */}
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <Eye className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>짝꿍이 봐줄 자세 체크포인트</span>
            </div>
            <ul className="space-y-1 text-xs text-emerald-950/90 leading-relaxed">
              {selectedExercise.partnerChecks.map((check, i) => (
                <li key={i}>• {check}</li>
              ))}
            </ul>
          </div>

          {/* Safety Precautions */}
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
              <span>유의점 및 호흡 안내</span>
            </div>
            <ul className="space-y-1 text-xs text-amber-950/90 leading-relaxed">
              {selectedExercise.precautions.map((note, i) => (
                <li key={i}>• {note}</li>
              ))}
            </ul>
            <p className="pt-1.5 border-t border-amber-200/70 flex items-center gap-1.5 text-xs font-medium text-amber-900">
              <Wind className="w-3.5 h-3.5 shrink-0" />
              <span>{selectedExercise.breathingCue}</span>
            </p>
          </div>
        </div>

        {/* Right: Exercise Selector Grid (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredExercises.map((ex) => {
            const isSelected = ex.id === selectedExercise.id;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => setSelectedId(ex.id)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-white border-sky-600 ring-2 ring-sky-100'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {DOMAIN_META[ex.domain].label} · {ex.difficulty}
                    {ex.needsDualView ? ' · 정면·측면 비교' : ''}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-1">
                    {ex.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {ex.targetBenefit}
                  </p>
                </div>
                <PostureDiagram
                  diagramKey={ex.diagramKey}
                  accentColor={isSelected ? '#0284C7' : '#475569'}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
