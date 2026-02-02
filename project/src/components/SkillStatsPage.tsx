import { useState } from 'react';
import { Search, User, TrendingUp, Award, Target } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function SkillStatsPage() {
  const { skills, profile } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSkills = skills.filter(skill =>
    skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    skill.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-[#00ff88]';
    if (score >= 60) return 'text-[#00a8ff]';
    if (score >= 40) return 'text-[#ffaa00]';
    return 'text-[#ff4444]';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Expert';
    if (score >= 60) return 'Advanced';
    if (score >= 40) return 'Intermediate';
    if (score > 0) return 'Beginner';
    return 'Not Started';
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#666]" size={20} />
              <input
                type="text"
                placeholder="Search skills by name or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl pl-12 pr-4 py-4 text-[#e5e5e5] placeholder-[#666] focus:outline-none focus:border-[#00a8ff] focus:shadow-[0_0_20px_rgba(0,168,255,0.2)] transition-all duration-300"
              />
            </div>
          </div>

          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00a8ff] to-[#0077cc] flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform duration-300 ml-6">
            <User size={24} />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#00a8ff] transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <Award className="text-[#00a8ff]" size={24} />
              <TrendingUp className="text-[#00ff88]" size={16} />
            </div>
            <p className="text-3xl font-bold text-[#e5e5e5] mb-1">{skills.length}</p>
            <p className="text-sm text-[#888]">Total Skills</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#00a8ff] transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <Target className="text-[#00ff88]" size={24} />
            </div>
            <p className="text-3xl font-bold text-[#e5e5e5] mb-1">
              {skills.filter(s => s.is_completed).length}
            </p>
            <p className="text-sm text-[#888]">Completed</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#00a8ff] transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp className="text-[#ffaa00]" size={24} />
            </div>
            <p className="text-3xl font-bold text-[#e5e5e5] mb-1">
              {skills.filter(s => !s.is_completed && s.score > 0).length}
            </p>
            <p className="text-sm text-[#888]">In Progress</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#00a8ff] transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <Award className="text-[#00a8ff]" size={24} />
            </div>
            <p className="text-3xl font-bold text-[#e5e5e5] mb-1">
              {Math.round(skills.reduce((sum, s) => sum + s.score, 0) / skills.length) || 0}
            </p>
            <p className="text-sm text-[#888]">Average Score</p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-[#e5e5e5] mb-6">Skills</h2>
          <div className="space-y-4">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#00a8ff] hover:shadow-[0_0_20px_rgba(0,168,255,0.2)] transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-xl font-semibold text-[#e5e5e5] group-hover:text-[#00a8ff] transition-colors duration-300">
                        {skill.name}
                      </h3>
                      <span className="px-3 py-1 bg-[#252525] rounded-full text-xs text-[#888] uppercase tracking-wide">
                        {skill.category}
                      </span>
                    </div>
                    <p className="text-sm text-[#888]">{skill.description}</p>
                  </div>

                  <div className="flex items-center gap-6 ml-8">
                    <div className="text-right">
                      <p className={`text-3xl font-bold ${getScoreColor(skill.score)} mb-1`}>
                        {skill.score}
                      </p>
                      <p className="text-xs text-[#666] uppercase tracking-wide">
                        {getScoreLabel(skill.score)}
                      </p>
                    </div>

                    <div className="w-32 h-2 bg-[#252525] rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-1000 ease-out ${
                          skill.score >= 80 ? 'bg-[#00ff88]' :
                          skill.score >= 60 ? 'bg-[#00a8ff]' :
                          skill.score >= 40 ? 'bg-[#ffaa00]' : 'bg-[#ff4444]'
                        }`}
                        style={{ width: `${skill.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
