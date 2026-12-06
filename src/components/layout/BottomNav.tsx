import React from 'react';
import {
  LayoutDashboard,
  Activity,
  Calendar,
  BrainCircuit,
  HeartHandshake,
  ShieldAlert,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useSukoon();

  const mobileNavItems = [
    { id: 'home', label: 'Home', icon: LayoutDashboard },
    { id: 'health', label: 'Health', icon: Activity },
    { id: 'routine', label: 'Routine', icon: Calendar },
    { id: 'wellbeing', label: 'Wellbeing', icon: BrainCircuit },
    { id: 'counselling', label: 'Counselling', icon: HeartHandshake },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0f0f0f]/95 backdrop-blur-md border-t border-white/5 px-2 py-2 flex items-center justify-around shadow-2xl">
      {mobileNavItems.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id || (item.id === 'home' && activeTab === 'dashboard');

        return (
          <button
            key={item.id}
            id={`bottom-nav-${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all ${
              isActive
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] tracking-wider uppercase font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
