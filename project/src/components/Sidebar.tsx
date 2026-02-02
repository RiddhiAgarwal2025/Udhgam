import { Home, User, BarChart3, Briefcase, FolderKanban } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

type MenuItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  page: 'home' | 'profile' | 'skill-stats' | 'work' | 'projects';
};

export default function Sidebar() {
  const { currentPage, setCurrentPage, profile } = useApp();

  const menuItems: MenuItem[] = [
    { id: 'home', label: 'Home', icon: <Home size={20} />, page: 'home' },
    { id: 'profile', label: 'Profile', icon: <User size={20} />, page: 'profile' },
    { id: 'skill-stats', label: 'Skill Stats', icon: <BarChart3 size={20} />, page: 'skill-stats' },
    { id: 'work', label: 'Work', icon: <Briefcase size={20} />, page: 'work' },
    { id: 'projects', label: 'Project', icon: <FolderKanban size={20} />, page: 'projects' },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-[#1a1a1a] border-r border-[#2a2a2a] flex flex-col">
      <div className="p-6 border-b border-[#2a2a2a]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00a8ff] to-[#0077cc] flex items-center justify-center text-white font-semibold">
            {profile?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="text-[#e5e5e5] font-medium">{profile?.name || 'User'}</h3>
            <p className="text-[#888] text-sm">{profile?.institution || ''}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-6">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.page)}
            className={`w-full flex items-center gap-3 px-6 py-3 transition-all duration-300 ${
              currentPage === item.page
                ? 'bg-[#00a8ff]/10 text-[#00a8ff] border-l-2 border-[#00a8ff]'
                : 'text-[#e5e5e5] hover:bg-[#252525] hover:text-[#00a8ff]'
            }`}
          >
            <span className={`transition-transform duration-300 ${currentPage === item.page ? 'scale-110' : ''}`}>
              {item.icon}
            </span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
