import React from 'react';

type TabType = 'input' | 'grid' | 'process' | 'results';

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'input', label: 'Карточка', icon: '🔗' },
    { id: 'grid', label: 'Сетка', icon: '📍' },
    { id: 'process', label: 'Обработка', icon: '⚙️' },
    { id: 'results', label: 'Результаты', icon: '✓' },
  ];

  return (
    <div className="border-b border-slate-200 bg-white shadow-sm">
      <div className="flex overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 bg-blue-50'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="mr-1">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
