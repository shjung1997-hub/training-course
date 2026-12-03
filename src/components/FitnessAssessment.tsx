import React, { useState } from 'react';
import { UserPlus, Trash2, Check, ArrowRight, AlertCircle } from 'lucide-react';
import type { Gender, StudentEvaluation, StudentProfile } from '../types/fitness';
import { DOMAIN_META } from '../data/papsStandards';

interface FitnessAssessmentProps {
  students: StudentProfile[];
  studentAId: string;
  studentBId: string;
  evalA: StudentEvaluation;
  evalB: StudentEvaluation | null;
  onSelectStudentA: (id: string) => void;
  onSelectStudentB: (id: string) => void;
  onUpdateStudent: (updated: StudentProfile) => void;
  onAddStudent: (created: StudentProfile) => void;
  onDeleteStudent: (id: string) => void;
  onGoToProgram: () => void;
}

export const FitnessAssessment: React.FC<FitnessAssessmentProps> = ({
  students,
  studentAId,
  studentBId,
  evalA,
  evalB,
  onSelectStudentA,
  onSelectStudentB,
  onUpdateStudent,
  onAddStudent,
  onDeleteStudent,
  onGoToProgram,
}) => {
  const [editingStudentId, setEditingStudentId] = useState<string>(studentAId);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newClassName, setNewClassName] = useState('6학년 1반');
  const [newGender, setNewGender] = useState<Gender>('male');

  const activeProfile =
    students.find((s) => s.id === editingStudentId) ?? students[0];
  const activeEval =
    activeProfile.id === evalA.student.id
      ? evalA
      : evalB && activeProfile.id === evalB.student.id
      ? evalB
      : null;

  const handleFieldChange = (
    field: keyof StudentProfile['measurements'],
    rawValue: string
  ) => {
    const parsed = parseFloat(rawValue);
    const safeValue = Number.isNaN(parsed) ? 0 : parsed;
    onUpdateStudent({
      ...activeProfile,
      updatedAt: new Date().toISOString().slice(0, 10),
      measurements: {
        ...activeProfile.measurements,
        [field]: safeValue,
      },
    });
  };

  const handleGenderChange = (gender: Gender) => {
    onUpdateStudent({
      ...activeProfile,
      gender,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const id = `stu-${Date.now()}`;
    const created: StudentProfile = {
      id,
      name: trimmed,
      className: newClassName.trim() || '6학년',
      gender: newGender,
      measurements: {
        shuttleRun: newGender === 'male' ? 36 : 26,
        sitAndReach: newGender === 'male' ? 5.0 : 9.0,
        curlUp: newGender === 'male' ? 18 : 15,
        dash50m: newGender === 'male' ? 9.5 : 10.2,
      },
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    onAddStudent(created);
    setEditingStudentId(id);
    setNewName('');
    setShowAddForm(false);
  };

  // Compute SVG Radar coordinates (4 axes: top=cardio, right=flexibility, bottom=strength, left=power)
  const displayEval = activeEval ?? evalA;
  const center = 115;
  const maxR = 76;
  const scores = {
    cardio: displayEval.domains.find((d) => d.domain === 'cardio')?.normalizedScore ?? 50,
    flexibility: displayEval.domains.find((d) => d.domain === 'flexibility')?.normalizedScore ?? 50,
    strength: displayEval.domains.find((d) => d.domain === 'strength')?.normalizedScore ?? 50,
    power: displayEval.domains.find((d) => d.domain === 'power')?.normalizedScore ?? 50,
  };

  const radarPoints = [
    `${center},${center - (scores.cardio / 100) * maxR}`,
    `${center + (scores.flexibility / 100) * maxR},${center}`,
    `${center},${center + (scores.strength / 100) * maxR}`,
    `${center - (scores.power / 100) * maxR},${center}`,
  ].join(' ');

  return (
    <section id="assessment" className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm font-medium text-sky-700 mb-1">
            01. 초등 6학년 PAPS 체력 측정 및 등급 진단
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            우리 반 체력 측정 기록 입력과 짝꿍 매칭
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            왕복오래달리기, 앉아윗몸앞으로굽히기, 윗몸말아올리기, 50m 달리기 기록을 입력하면
            6학년 남·여 PAPS 기준(1~5등급)으로 부족한 체력 영역을 찾아 맞춤 운동을 설계합니다.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <UserPlus className="w-4 h-4 text-sky-600" />
          <span>{showAddForm ? '학생 추가 닫기' : '새 학생 추가'}</span>
        </button>
      </div>

      {/* Optional Add Student Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateStudent}
          className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              학생 이름
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="예: 정하은"
              required
              className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              학급
            </label>
            <input
              type="text"
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              placeholder="6학년 1반"
              className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              성별 (6학년 기준)
            </label>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setNewGender('male')}
                className={`h-9 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  newGender === 'male'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                남학생
              </button>
              <button
                type="button"
                onClick={() => setNewGender('female')}
                className={`h-9 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  newGender === 'female'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                여학생
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="h-11 px-5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            학생 등록하기
          </button>
        </form>
      )}

      {/* Partner Pairing Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            <div>
              <label
                htmlFor="partner-a-select"
                className="block text-xs font-semibold text-sky-700 mb-1.5"
              >
                짝꿍 A (먼저 운동 · 나중 코치)
              </label>
              <select
                id="partner-a-select"
                value={studentAId}
                onChange={(e) => {
                  onSelectStudentA(e.target.value);
                  setEditingStudentId(e.target.value);
                }}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.className} · {s.gender === 'male' ? '남' : '여'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="partner-b-select"
                className="block text-xs font-semibold text-emerald-700 mb-1.5"
              >
                짝꿍 B (먼저 코치 · 나중 운동)
              </label>
              <select
                id="partner-b-select"
                value={studentBId}
                onChange={(e) => {
                  onSelectStudentB(e.target.value);
                  setEditingStudentId(e.target.value);
                }}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.className} · {s.gender === 'male' ? '남' : '여'})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onGoToProgram}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>맞춤 프로그램 확인하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Column Assessment Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Measurement Input & Roster Tabs (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            {/* Student Picker Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
                {students.map((s) => {
                  const isActive = s.id === activeProfile.id;
                  const roleTag =
                    s.id === studentAId && s.id === studentBId
                      ? ' · A/B'
                      : s.id === studentAId
                      ? ' · 짝꿍 A'
                      : s.id === studentBId
                      ? ' · 짝꿍 B'
                      : '';
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setEditingStudentId(s.id)}
                      className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {s.name}
                      {roleTag}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => handleGenderChange('male')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      activeProfile.gender === 'male'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    남학생
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGenderChange('female')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      activeProfile.gender === 'female'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    여학생
                  </button>
                </div>

                {students.length > 2 && (
                  <button
                    type="button"
                    onClick={() => {
                      const fallback = students.find((s) => s.id !== activeProfile.id);
                      if (fallback) setEditingStudentId(fallback.id);
                      onDeleteStudent(activeProfile.id);
                    }}
                    title="학생 기록 삭제"
                    className="p-2 min-h-[36px] min-w-[36px] rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 4 Measurement Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Cardio */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="input-shuttle"
                    className="text-sm font-bold text-slate-900"
                  >
                    왕복오래달리기
                  </label>
                  <span className="text-xs font-medium text-slate-500">
                    {DOMAIN_META.cardio.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="input-shuttle"
                    type="number"
                    min={0}
                    max={150}
                    step={1}
                    value={activeProfile.measurements.shuttleRun}
                    onChange={(e) => handleFieldChange('shuttleRun', e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white font-mono-num text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <span className="text-sm font-semibold text-slate-600 shrink-0">회</span>
                </div>
                <p className="text-xs text-slate-500">
                  {activeProfile.gender === 'male'
                    ? '초6 남 기준: 1등급 62회↑ · 3등급 36~48회'
                    : '초6 여 기준: 1등급 45회↑ · 3등급 25~34회'}
                </p>
              </div>

              {/* Flexibility */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="input-reach"
                    className="text-sm font-bold text-slate-900"
                  >
                    앉아윗몸앞으로굽히기
                  </label>
                  <span className="text-xs font-medium text-slate-500">
                    {DOMAIN_META.flexibility.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="input-reach"
                    type="number"
                    min={-20}
                    max={40}
                    step={0.5}
                    value={activeProfile.measurements.sitAndReach}
                    onChange={(e) => handleFieldChange('sitAndReach', e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white font-mono-num text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <span className="text-sm font-semibold text-slate-600 shrink-0">cm</span>
                </div>
                <p className="text-xs text-slate-500">
                  {activeProfile.gender === 'male'
                    ? '초6 남 기준: 1등급 14cm↑ · 3등급 4~8.9cm'
                    : '초6 여 기준: 1등급 18cm↑ · 3등급 8~12.9cm'}
                </p>
              </div>

              {/* Strength */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="input-curlup"
                    className="text-sm font-bold text-slate-900"
                  >
                    윗몸말아올리기
                  </label>
                  <span className="text-xs font-medium text-slate-500">
                    {DOMAIN_META.strength.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="input-curlup"
                    type="number"
                    min={0}
                    max={100}
                    step={1}
                    value={activeProfile.measurements.curlUp}
                    onChange={(e) => handleFieldChange('curlUp', e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white font-mono-num text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <span className="text-sm font-semibold text-slate-600 shrink-0">회</span>
                </div>
                <p className="text-xs text-slate-500">
                  {activeProfile.gender === 'male'
                    ? '초6 남 기준: 1등급 40회↑ · 3등급 18~27회'
                    : '초6 여 기준: 1등급 32회↑ · 3등급 14~21회'}
                </p>
              </div>

              {/* Power */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="input-dash"
                    className="text-sm font-bold text-slate-900"
                  >
                    50m 달리기
                  </label>
                  <span className="text-xs font-medium text-slate-500">
                    {DOMAIN_META.power.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="input-dash"
                    type="number"
                    min={5}
                    max={25}
                    step={0.1}
                    value={activeProfile.measurements.dash50m}
                    onChange={(e) => handleFieldChange('dash50m', e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white font-mono-num text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <span className="text-sm font-semibold text-slate-600 shrink-0">초</span>
                </div>
                <p className="text-xs text-slate-500">
                  {activeProfile.gender === 'male'
                    ? '초6 남 기준: 1등급 8.2초↓ · 3등급 9.0~9.7초'
                    : '초6 여 기준: 1등급 8.7초↓ · 3등급 9.6~10.4초'}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>입력한 체력 기록은 브라우저에 자동 저장됩니다.</span>
            <span className="tabular-nums">최근 수정 · {activeProfile.updatedAt}</span>
          </div>
        </div>

        {/* Right: Balanced Fitness Visualization & Diagnosis (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {displayEval.student.className} · {displayEval.student.gender === 'male' ? '남학생' : '여학생'}
                </p>
                <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                  {displayEval.student.name} 체력 분석 결과
                </h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500 block">평균 등급</span>
                <span className="font-mono-num text-xl font-bold text-sky-700">
                  {displayEval.averageGrade}등급
                </span>
              </div>
            </div>

            {/* Clean SVG 4-Axis Radar Chart */}
            <div className="my-4 flex justify-center">
              <svg viewBox="0 0 230 230" className="w-56 h-56" role="img" aria-label="4대 체력 균형 그래프">
                {/* Grid Diamonds */}
                {[0.25, 0.5, 0.75, 1].map((scale) => {
                  const r = maxR * scale;
                  const pts = `${center},${center - r} ${center + r},${center} ${center},${center + r} ${center - r},${center}`;
                  return (
                    <polygon
                      key={scale}
                      points={pts}
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                  );
                })}
                {/* Axes */}
                <line x1={center} y1={center - maxR} x2={center} y2={center + maxR} stroke="#CBD5E1" strokeWidth="1" />
                <line x1={center - maxR} y1={center} x2={center + maxR} y2={center} stroke="#CBD5E1" strokeWidth="1" />

                {/* Data Polygon */}
                <polygon
                  points={radarPoints}
                  fill="rgba(2, 132, 199, 0.18)"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                />

                {/* Vertex Dots */}
                <circle cx={center} cy={center - (scores.cardio / 100) * maxR} r="4" fill="#0284C7" />
                <circle cx={center + (scores.flexibility / 100) * maxR} cy={center} r="4" fill="#0284C7" />
                <circle cx={center} cy={center + (scores.strength / 100) * maxR} r="4" fill="#0284C7" />
                <circle cx={center - (scores.power / 100) * maxR} cy={center} r="4" fill="#0284C7" />

                {/* Labels */}
                <text x={center} y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                  심폐지구력
                </text>
                <text x="206" y={center + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                  유연성
                </text>
                <text x={center} y="216" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                  근력·근지구력
                </text>
                <text x="24" y={center + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                  순발력
                </text>
              </svg>
            </div>

            {/* Domain Grade Breakdown Table (Dual-coded text + icon, zero pills) */}
            <div className="divide-y divide-slate-100 border-t border-b border-slate-100">
              {displayEval.domains.map((dom) => (
                <div
                  key={dom.domain}
                  className="py-2.5 flex items-center justify-between gap-3 text-sm"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {dom.needsFocus ? (
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    ) : (
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    <span className="font-semibold text-slate-900 truncate">
                      {dom.label}
                    </span>
                    <span className="text-xs text-slate-500 font-mono-num">
                      ({dom.valueText})
                    </span>
                  </div>
                  <span
                    className={`font-semibold text-xs tabular-nums shrink-0 ${
                      dom.needsFocus
                        ? 'text-amber-700'
                        : dom.grade <= 2
                        ? 'text-emerald-700'
                        : 'text-slate-700'
                    }`}
                  >
                    {dom.gradeLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-bold text-slate-800 mb-1">
              맞춤 운동 처방 방향
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {displayEval.summaryText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
