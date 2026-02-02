import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, AlertCircle, Award } from 'lucide-react';
// import { supabase, WorkItem } from '../lib/supabase';
import { useApp } from '../contexts/AppContext';

export default function WorkPage() {
  const { userId } = useApp();
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWorkItems();
  }, [userId]);

  const loadWorkItems = async () => {
    if (!userId) return;

    // Mock work items fetch
    const mockWorkItems = [
      {
        user_id: userId,
        title: 'E-commerce Platform Development',
        description: 'Built a full-stack e-commerce platform with payment integration',
        status: 'completed',
        performance_score: 92,
        feedback: 'Excellent work on implementing secure payment processing and responsive design.',
        skill_tags: ['React', 'Node.js', 'PostgreSQL'],
      },
      {
        user_id: userId,
        title: 'API Integration Project',
        description: 'Integrated third-party APIs for real-time data sync',
        status: 'completed',
        performance_score: 88,
        feedback: 'Smooth integration and thorough documentation.',
        skill_tags: ['Node.js', 'REST API'],
      },
    ];
    setWorkItems(mockWorkItems);
    setLoading(false);
  };

  const createDemoWorkItems = async () => {
    if (!userId) return;

    const demoWork = [
      {
        user_id: userId,
        title: 'E-commerce Platform Development',
        description: 'Built a full-stack e-commerce platform with payment integration',
        status: 'completed',
        performance_score: 92,
        feedback: 'Excellent work on implementing secure payment processing and responsive design.',
        skill_tags: ['React', 'Node.js', 'PostgreSQL'],
      },
      {
        user_id: userId,
        title: 'Real-time Chat Application',
        description: 'Developed a real-time messaging system with WebSocket support',
        status: 'completed',
        performance_score: 88,
        feedback: 'Great implementation of WebSocket connections. Could improve error handling.',
        skill_tags: ['TypeScript', 'WebSockets', 'Redis'],
      },
      {
        user_id: userId,
        title: 'API Integration Project',
        description: 'Integrated multiple third-party APIs for data aggregation',
        status: 'in_progress',
        performance_score: 75,
        feedback: 'Good progress. Focus on optimizing API call efficiency.',
        skill_tags: ['REST API', 'Node.js'],
      },
      {
        user_id: userId,
        title: 'Database Optimization Task',
        description: 'Optimized database queries and implemented caching strategies',
        status: 'verified',
        performance_score: 95,
        feedback: 'Outstanding optimization work. Query performance improved by 60%.',
        skill_tags: ['SQL', 'Database Design', 'Performance'],
      },
    ];

    // Mock work items insert
    if (!error && data) {
      setWorkItems(data);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="text-[#00ff88]" size={20} />;
      case 'verified':
        return <Award className="text-[#00a8ff]" size={20} />;
      case 'in_progress':
        return <Clock className="text-[#ffaa00]" size={20} />;
      default:
        return <AlertCircle className="text-[#666]" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-[#00ff88]/10 text-[#00ff88]';
      case 'verified':
        return 'bg-[#00a8ff]/10 text-[#00a8ff]';
      case 'in_progress':
        return 'bg-[#ffaa00]/10 text-[#ffaa00]';
      default:
        return 'bg-[#666]/10 text-[#666]';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-[#00ff88]';
    if (score >= 75) return 'text-[#00a8ff]';
    if (score >= 60) return 'text-[#ffaa00]';
    return 'text-[#ff4444]';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <div className="text-[#888]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-[#e5e5e5] mb-2">Work Portfolio</h1>
          <p className="text-[#888]">Your completed projects and ongoing work</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {workItems.map((work) => (
            <div
              key={work.id}
              className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#00a8ff] hover:shadow-[0_0_20px_rgba(0,168,255,0.3)] hover:translate-y-[-4px] transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#e5e5e5] mb-2 group-hover:text-[#00a8ff] transition-colors duration-300">
                    {work.title}
                  </h3>
                  <p className="text-sm text-[#888] leading-relaxed">{work.description}</p>
                </div>
                <div className="ml-4">{getStatusIcon(work.status)}</div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wide ${getStatusColor(work.status)}`}>
                  {work.status.replace('_', ' ')}
                </span>
              </div>

              <div className="mb-4 pb-4 border-b border-[#2a2a2a]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#888]">Performance Score</span>
                  <span className={`text-2xl font-bold ${getScoreColor(work.performance_score)}`}>
                    {work.performance_score}
                  </span>
                </div>
                <div className="w-full h-2 bg-[#252525] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${
                      work.performance_score >= 90 ? 'bg-[#00ff88]' :
                      work.performance_score >= 75 ? 'bg-[#00a8ff]' :
                      work.performance_score >= 60 ? 'bg-[#ffaa00]' : 'bg-[#ff4444]'
                    }`}
                    style={{ width: `${work.performance_score}%` }}
                  />
                </div>
              </div>

              {work.feedback && (
                <div className="mb-4">
                  <p className="text-sm text-[#888] italic">"{work.feedback}"</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {work.skill_tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#252525] rounded-full text-xs text-[#00a8ff] border border-[#2a2a2a] hover:border-[#00a8ff] transition-colors duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
