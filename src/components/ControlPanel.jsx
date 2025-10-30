import React from 'react';
import { Search, Trash2, ZoomIn, ZoomOut, Maximize } from 'lucide-react';

const ControlPanel = ({
  searchPath,
  setSearchPath,
  searchMessage,
  onSearch,
  onClear,
  onZoomIn,
  onZoomOut,
  onResetZoom
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Search JSON Path
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={searchPath}
            onChange={(e) => setSearchPath(e.target.value)}
            placeholder="$.user.address.city"
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm bg-white dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            onKeyPress={(e) => e.key === 'Enter' && onSearch()}
          />
          <button
            onClick={onSearch}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition shadow-sm"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
        {searchMessage && (
          <div className={`mt-2 p-2 rounded text-sm ${
            searchMessage.includes('found') || searchMessage.includes('copied')
              ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
              : 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400'
          }`}>
            {searchMessage}
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={onClear}
          className="flex-1 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition shadow-sm flex items-center justify-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
        <button
          onClick={onZoomIn}
          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition shadow-sm"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={onZoomOut}
          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition shadow-sm"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={onResetZoom}
          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition shadow-sm"
          title="Reset Zoom"
        >
          <Maximize className="w-4 h-4" />
        </button>
      </div>

      <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
        <div className="flex items-center justify-around text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-indigo-500 rounded"></div>
            <span className="dark:text-white">Object</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-teal-500 rounded"></div>
            <span className="dark:text-white">Array</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="dark:text-white">Value</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;