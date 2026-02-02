import { useEffect, useState } from 'react';
import { Heart, Building2 } from 'lucide-react';
// import { supabase, Project, Company } from '../lib/supabase';
import { useApp } from '../contexts/AppContext';

export default function ProjectsPage() {
  const { userId } = useApp();
  const [projects, setProjects] = useState<(Project & { company?: Company })[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [subscribedCompanies, setSubscribedCompanies] = useState<Set<string>>(new Set());
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [userId]);

  useEffect(() => {
    if (selectedCompany) {
      loadProjectsByCompany(selectedCompany);
    } else {
      loadAllProjects();
    }
  }, [selectedCompany]);

  const loadData = async () => {
    await Promise.all([
      loadCompanies(),
      loadSubscriptions(),
      loadLikes(),
      loadAllProjects(),
    ]);
    setLoading(false);
  };

  const loadCompanies = async () => {
    // Mock companies fetch
    setCompanies([
      { id: 'c1', name: 'TechCorp', description: 'Leading technology solutions provider' },
      { id: 'c2', name: 'DataFlow Inc', description: 'Big data and analytics platform' },
      { id: 'c3', name: 'CloudNine', description: 'Cloud infrastructure services' },
    ]);
  };

  const createDemoCompanies = async () => {
    // Mock create companies
    setCompanies([
      { id: 'c1', name: 'TechCorp', description: 'Leading technology solutions provider' },
      { id: 'c2', name: 'DataFlow Inc', description: 'Big data and analytics platform' },
      { id: 'c3', name: 'CloudNine', description: 'Cloud infrastructure services' },
    ]);
  };
  const loadAllProjects = async () => {
    // Mock projects fetch
    setProjects([
      { id: '1', name: 'Demo Project 1', company: { id: 'c1', name: 'Demo Co' }, required_skills: ['React', 'Node.js'] },
      { id: '2', name: 'Demo Project 2', company: { id: 'c2', name: 'Sample Inc' }, required_skills: ['TypeScript', 'SQL'] },
    ]);
  };

  const loadProjectsByCompany = async (companyId: string) => {
    // Mock projects by company fetch
    setProjects([
      { id: '1', name: 'Demo Project 1', company: { id: companyId, name: 'Demo Co' }, required_skills: ['React', 'Node.js'] },
    ]);
  };

  const createDemoProjects = async () => {
    // Mock create demo projects
    setProjects([
      { id: '1', name: 'Demo Project 1', company: { id: 'c1', name: 'Demo Co' }, required_skills: ['React', 'Node.js'] },
    ]);
  };

  const fetchLikedProjects = async (userId: string) => {
    // Mock liked projects
    setLikedProjects(new Set(['1']));
  };

  const toggleLike = async (projectId: string) => {
    // Mock like toggle
    setLikedProjects(prev => {
      const next = new Set(prev);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  };

  const toggleSubscription = async (companyId: string) => {
    if (!userId) return;
    setSubscribedCompanies(prev => {
      const next = new Set(prev);
      if (next.has(companyId)) {
        next.delete(companyId);
      } else {
        next.add(companyId);
      }
      return next;
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <div className="text-[#888]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#0f0f0f]">
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#e5e5e5] mb-2">Projects</h1>
          <p className="text-[#888]">
            {selectedCompany
              ? `Showing projects from ${companies.find(c => c.id === selectedCompany)?.name}`
              : 'Browse available projects from all companies'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#00a8ff] hover:shadow-[0_0_20px_rgba(0,168,255,0.3)] hover:translate-y-[-4px] transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="text-[#00a8ff]" size={16} />
                    <span className="text-sm text-[#888]">{project.company?.name}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#e5e5e5] mb-2 group-hover:text-[#00a8ff] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#888] leading-relaxed">{project.description}</p>
                </div>

                <button
                  onClick={() => toggleLike(project.id)}
                  className="ml-4 transition-all duration-300 hover:scale-110"
                >
                  <Heart
                    className={`${
                      likedProjects.has(project.id)
                        ? 'text-[#ff4444] fill-[#ff4444]'
                        : 'text-[#666] hover:text-[#ff4444]'
                    }`}
                    size={24}
                  />
                </button>
              </div>

              <div className="pt-4 border-t border-[#2a2a2a]">
                <p className="text-xs text-[#666] mb-2 uppercase tracking-wide">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {project.required_skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-[#252525] rounded-full text-xs text-[#00a8ff] border border-[#2a2a2a]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-80 bg-[#1a1a1a] border-l border-[#2a2a2a] overflow-y-auto">
        <div className="p-6 border-b border-[#2a2a2a]">
          <h2 className="text-xl font-bold text-[#e5e5e5] mb-2">Subs List</h2>
          <p className="text-sm text-[#888]">Companies you follow</p>
        </div>

        <div className="p-6">
          <button
            onClick={() => setSelectedCompany(null)}
            className={`w-full text-left px-4 py-3 rounded-lg mb-2 transition-all duration-300 ${
              selectedCompany === null
                ? 'bg-[#00a8ff]/10 text-[#00a8ff]'
                : 'text-[#e5e5e5] hover:bg-[#252525]'
            }`}
          >
            <span className="font-medium">All Companies</span>
          </button>

          <div className="space-y-2">
            {companies.map((company) => (
              <div
                key={company.id}
                className={`px-4 py-3 rounded-lg transition-all duration-300 ${
                  selectedCompany === company.id
                    ? 'bg-[#00a8ff]/10 border-l-2 border-[#00a8ff]'
                    : 'hover:bg-[#252525]'
                }`}
              >
                <button
                  onClick={() => setSelectedCompany(company.id)}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-medium ${
                      selectedCompany === company.id ? 'text-[#00a8ff]' : 'text-[#e5e5e5]'
                    }`}>
                      {company.name}
                    </span>
                  </div>
                  <p className="text-xs text-[#888]">{company.description}</p>
                </button>

                <button
                  onClick={() => toggleSubscription(company.id)}
                  className={`mt-2 text-xs px-3 py-1 rounded-full transition-all duration-300 ${
                    subscribedCompanies.has(company.id)
                      ? 'bg-[#00a8ff]/20 text-[#00a8ff] hover:bg-[#00a8ff]/30'
                      : 'bg-[#252525] text-[#888] hover:bg-[#2a2a2a]'
                  }`}
                >
                  {subscribedCompanies.has(company.id) ? 'Subscribed' : 'Subscribe'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
