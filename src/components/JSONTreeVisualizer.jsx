import React, { useState } from 'react';
import TreeNode from './TreeNode';
import InputPanel from './InputPanel';
import ControlPanel from './ControlPanel';
import { SAMPLE_JSON } from '../utils/helpers';

export default function JSONTreeVisualizer() {
  const [jsonInput, setJsonInput] = useState(JSON.stringify(SAMPLE_JSON, null, 2));
  const [error, setError] = useState('');
  const [searchPath, setSearchPath] = useState('');
  const [searchMessage, setSearchMessage] = useState('');
  const [treeData, setTreeData] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [highlightedPath, setHighlightedPath] = useState('');
  const [scale, setScale] = useState(1);

  const handleVisualize = () => {
    setError('');
    setSearchMessage('');
    setHighlightedPath('');
    
    try {
      const parsed = JSON.parse(jsonInput);
      setTreeData(parsed);
      setScale(1);
    } catch (e) {
      setError(`Invalid JSON: ${e.message}`);
      setTreeData(null);
    }
  };

  const handleSearch = () => {
    if (!searchPath.trim()) {
      setSearchMessage('Please enter a search path');
      return;
    }

    if (treeData) {
      setHighlightedPath(searchPath.trim());
      
      setTimeout(() => {
        const highlighted = document.querySelector('.ring-2');
        if (highlighted) {
          highlighted.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setSearchMessage('Match found!');
        } else {
          setSearchMessage('No match found');
          setHighlightedPath('');
        }
      }, 100);
    } else {
      setSearchMessage('Generate tree first');
    }
  };

  const handleClear = () => {
    setJsonInput('');
    setTreeData(null);
    setError('');
    setSearchPath('');
    setSearchMessage('');
    setHighlightedPath('');
    setScale(1);
  };

  const handleZoomIn = () => setScale(s => Math.min(s + 0.1, 2));
  const handleZoomOut = () => setScale(s => Math.max(s - 0.1, 0.5));
  const handleResetZoom = () => setScale(1);

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              JSON Tree Visualizer
            </h1>
            <label className="flex items-center gap-2 cursor-pointer">
              <span className="text-sm text-gray-600 dark:text-gray-400">Dark/Light</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={(e) => setDarkMode(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-11 h-6 rounded-full transition ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}>
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${darkMode ? 'translate-x-5' : ''}`}></div>
                </div>
              </div>
            </label>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-6">
            <InputPanel
              jsonInput={jsonInput}
              setJsonInput={setJsonInput}
              error={error}
              onVisualize={handleVisualize}
            />
            
            <ControlPanel
              searchPath={searchPath}
              setSearchPath={setSearchPath}
              searchMessage={searchMessage}
              onSearch={handleSearch}
              onClear={handleClear}
              onZoomIn={handleZoomIn}
              onZoomOut={handleZoomOut}
              onResetZoom={handleResetZoom}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              {treeData ? 'Click nodes to copy path' : 'Enter JSON and generate tree'}
            </span>
            <span className="text-gray-500 dark:text-gray-500">
              Zoom: {Math.round(scale * 100)}%
            </span>
          </div>
          
          <div className="p-8 overflow-auto" style={{ maxHeight: '600px' }}>
            {treeData ? (
              <div
                className="inline-block min-w-full"
                style={{
                  transform: `scale(${scale})`,
                  transformOrigin: 'top center',
                  transition: 'transform 0.15s'
                }}
              >
                <div className="flex justify-center">
                  <TreeNode
                    label="root"
                    value={treeData}
                    path="$"
                    highlightedPath={highlightedPath}
                    setSearchMessage={setSearchMessage}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-48 text-gray-400">
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <p className="text-sm">No tree to display</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}