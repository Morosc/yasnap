import React, { useState } from 'react';
import { CardInfo, GridPoint } from '../../utils/types';

interface ProcessTabProps {
  cardInfo: CardInfo;
  gridPoints: GridPoint[];
  mode: 'automatic' | 'manual';
  onModeChange: (mode: 'automatic' | 'manual') => void;
}

export default function ProcessTab({
  cardInfo,
  gridPoints,
  mode,
  onModeChange,
}: ProcessTabProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <div className="p-6 space-y-6">
      <div className="bg-white rounded-lg p-4 border border-slate-200 space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Параметры обработки</h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-lg">
            <span className="font-medium text-slate-700">Режим:</span>
            <div className="flex gap-2">
              <button
                onClick={() => onModeChange('automatic')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'automatic'
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                Автоматический
              </button>
              <button
                onClick={() => onModeChange('manual')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'manual'
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                Ручной
              </button>
            </div>
          </div>

          <div className="text-sm text-slate-600 bg-blue-50 p-3 rounded">
            {mode === 'automatic'
              ? 'Расширение автоматически откроет до 3 вкладок одновременно и попытается найти позицию карточки'
              : 'Вы вводите позицию карточки вручную для каждой точки сетки'}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-slate-200 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-slate-900">Прогресс обработки</h3>
          <span className="text-sm font-medium text-blue-600">{progress}%</span>
        </div>

        <div className="w-full bg-slate-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="text-sm text-slate-600">
          Обработано: 0 из {gridPoints.length} точек
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`flex-1 px-4 py-3 rounded-lg font-medium text-white transition-colors ${
            isRunning
              ? 'bg-orange-500 hover:bg-orange-600'
              : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          {isRunning ? '⏸ Пауза' : '▶ Начать'}
        </button>
        <button className="flex-1 px-4 py-3 rounded-lg font-medium text-white bg-red-500 hover:bg-red-600 transition-colors">
          🔄 Сброс
        </button>
      </div>
    </div>
  );
}
