import React, { useState } from 'react';
import { CardInfo } from '../../utils/types';
import { parseYandexMapsUrl, isValidYandexMapsUrl } from '../../utils/urlParser';

interface CardInputTabProps {
  cardInfo: CardInfo | null;
  onCardSubmit: (card: CardInfo) => void;
}

export default function CardInputTab({ cardInfo, onCardSubmit }: CardInputTabProps) {
  const [url, setUrl] = useState(cardInfo?.originalUrl || '');
  const [error, setError] = useState('');
  const [parsed, setParsed] = useState<Partial<CardInfo> | null>(null);

  function handleUrlChange(e: React.ChangeEvent<HTMLInputElement>) {
    setUrl(e.target.value);
    setError('');
    setParsed(null);
  }

  function handleParse() {
    if (!url.trim()) {
      setError('Пожалуйста, введите URL');
      return;
    }

    if (!isValidYandexMapsUrl(url)) {
      setError('Это не похоже на ссылку Яндекс Карт');
      return;
    }

    const result = parseYandexMapsUrl(url);
    if (result) {
      setParsed(result);
      setError('');
    } else {
      setError('Не удалось разобрать URL');
    }
  }

  function handleSubmit() {
    if (parsed && parsed.name && parsed.lat && parsed.lon) {
      const card: CardInfo = {
        name: parsed.name || 'Organization',
        address: parsed.address || 'Address',
        reviewCount: parsed.reviewCount || 0,
        lat: parsed.lat,
        lon: parsed.lon,
        originalUrl: url,
      };
      onCardSubmit(card);
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="bg-white rounded-lg p-4 border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Введите ссылку на организацию</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              URL Яндекс Карт
            </label>
            <input
              type="text"
              value={url}
              onChange={handleUrlChange}
              placeholder="https://yandex.ru/maps/..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded">{error}</div>}

          <button
            onClick={handleParse}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            Разобрать ссылку
          </button>
        </div>
      </div>

      {parsed && (
        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">Найденные данные:</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Название:</span>
              <span className="font-medium text-slate-900">{parsed.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Адрес:</span>
              <span className="font-medium text-slate-900">{parsed.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Отзывы:</span>
              <span className="font-medium text-slate-900">{parsed.reviewCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Координаты:</span>
              <span className="font-medium text-slate-900">
                {parsed.lat?.toFixed(4)}, {parsed.lon?.toFixed(4)}
              </span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
          >
            Подтвердить и продолжить
          </button>
        </div>
      )}
    </div>
  );
}
