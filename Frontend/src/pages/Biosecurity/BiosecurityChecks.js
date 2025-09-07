// src/pages/Biosecurity/BiosecurityChecks.js
import React, { useState } from 'react';

const BiosecurityChecks = () => {
  const [checklist, setChecklist] = useState([
    { id: 1, task: 'Clean and disinfect entry points', completed: true, type: 'daily' },
    { id: 2, task: 'Check feed storage areas', completed: false, type: 'daily' },
    { id: 3, task: 'Inspect water systems', completed: true, type: 'daily' },
    { id: 4, task: 'Record animal health observations', completed: false, type: 'daily' },
    { id: 5, task: 'Pest control inspection', completed: false, type: 'weekly' },
  ]);

  const toggleCheck = (id) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const completedCount = checklist.filter(item => item.completed).length;
  const complianceScore = Math.round((completedCount / checklist.length) * 100);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Biosecurity Checklist</h1>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{complianceScore}%</div>
            <div className="text-sm text-gray-500">Compliance Score</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Daily Tasks ({completedCount}/{checklist.length})</h2>
          <div className="space-y-3">
            {checklist.map((item) => (
              <div key={item.id} className="flex items-center p-3 border rounded-lg">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleCheck(item.id)}
                  className="mr-3 h-5 w-5 text-blue-600"
                />
                <span className={`flex-1 ${item.completed ? 'line-through text-gray-500' : ''}`}>
                  {item.task}
                </span>
                <span className={`px-2 py-1 rounded text-xs ${
                  item.type === 'daily' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                }`}>
                  {item.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiosecurityChecks;
