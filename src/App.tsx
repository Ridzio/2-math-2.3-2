/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Task1 from './components/Task1';
import Task2 from './components/Task2';
import Task3 from './components/Task3';
import Task4 from './components/Task4';
import Task5 from './components/Task5';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">i</div>
            <h1 className="text-2xl font-bold text-purple-800">Часть 1.</h1>
          </div>
          <div className="text-gray-500">Попытка: 1/2</div>
        </div>

        <Task1 />
        <Task2 />
        <Task3 />
        <Task4 />
        <Task5 />

        <div className="flex justify-end pt-4 pb-12">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-sm">
            Проверить
          </button>
        </div>
      </div>
    </div>
  );
}
