import { useState, useEffect } from 'react';
import { User, CheckCircle2, Circle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function HomePage() {
  const { profile, skills, setCurrentPage, setSelectedSkill, setCurrentFlowStep } = useApp();
  const [showTooltip, setShowTooltip] = useState(false);

  const completedSkills = skills.filter(s => s.is_completed);
  const avgScore = skills.length > 0
    ? Math.round(skills.reduce((sum, s) => sum + s.score, 0) / skills.length)
    : 0;

  const handleSkillClick = (skill: any) => {
    if (!skill.is_completed) {
      setSelectedSkill(skill);
      setCurrentFlowStep(0);
      setCurrentPage('skill-flow');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-3xl font-bold text-[#e5e5e5] mb-6">Dashboard</h1>
          <div className="relative mb-2" onMouseEnter={() => setShowTooltip(true)} onMouseLeave={() => setShowTooltip(false)}>
            <div className="relative w-36 h-36 mx-auto">
              <svg className="w-36 h-36 transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke="#2a2a2a"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke="#00a8ff"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 60}`}
                  strokeDashoffset={`${2 * Math.PI * 60 * (1 - avgScore / 100)}`}
                  className="transition-all duration-1000 ease-out"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-[#00a8ff]">{avgScore}</span>
                <span className="text-base text-[#888]">Avg</span>
              </div>
            </div>
            {showTooltip && (
              <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2 whitespace-nowrap shadow-xl z-10">
                <p className="text-sm text-[#e5e5e5]">Average Skill Score</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-[#e5e5e5] mb-6">Skills</h2>
          <div className="grid grid-cols-2 gap-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {skills.map((skill) => (
              <div
                key={skill.id}
                onClick={() => handleSkillClick(skill)}
                className={`bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 transition-all duration-300 ${
                  !skill.is_completed ? 'cursor-pointer hover:border-[#00a8ff] hover:shadow-[0_0_20px_rgba(0,168,255,0.3)] hover:translate-y-[-4px]' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-[#e5e5e5]">{skill.name}</h3>
                  {skill.is_completed ? (
                    <CheckCircle2 className="text-[#00a8ff]" size={24} />
                  ) : (
                    <Circle className="text-[#444]" size={24} />
                  )}
                </div>

                <p className="text-sm text-[#888] mb-4">{skill.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#666] uppercase tracking-wide">{skill.category}</span>
                  {skill.is_completed && (
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-[#00a8ff]">{skill.score}</span>
                      <span className="text-sm text-[#888]">/ 100</span>
                    </div>
                  )}
                </div>

                {!skill.is_completed && skill.score === 0 && (
                  <div className="mt-4 pt-4 border-t border-[#2a2a2a]">
                    <span className="text-xs text-[#00a8ff]">Click to start skill journey →</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
