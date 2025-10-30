import React from 'react';
import { getNodeType, formatValue, getNodeColor } from '../utils/helpers';

const TreeNode = ({ label, value, path, highlightedPath, setSearchMessage }) => {
  const type = getNodeType(value);
  const isHighlighted = path === highlightedPath;
  const hasChildren = (type === 'object' || type === 'array') &&
                      ((type === 'object' && Object.keys(value).length > 0) ||
                      (type === 'array' && value.length > 0));
  
  let children = [];
  if (type === 'object') {
    children = Object.entries(value).map(([key, val]) => ({
      key,
      value: val,
      path: `${path}.${key}`
    }));
  } else if (type === 'array') {
    children = value.map((val, idx) => ({
      key: `[${idx}]`,
      value: val,
      path: `${path}[${idx}]`
    }));
  }

  const handleNodeClick = () => {
    navigator.clipboard.writeText(path);
    setSearchMessage('✓ Path copied!');
    setTimeout(() => setSearchMessage(''), 1500);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col items-center mb-3">
        <div
          className={`px-5 py-2.5 rounded-lg font-medium text-sm shadow-md transition-all cursor-pointer hover:shadow-lg ${getNodeColor(type, isHighlighted)} ${
            isHighlighted ? 'ring-2 ring-yellow-500 ring-offset-2' : ''
          }`}
          title={`${path}\n${type === 'primitive' ? formatValue(value) : type}`}
          onClick={handleNodeClick}
        >
          {type === 'primitive' ? formatValue(value) : label}
        </div>
        
        {hasChildren && (
          <div className="w-px h-6 bg-gray-400 dark:bg-gray-500"></div>
        )}
      </div>

      {hasChildren && (
        <div className="relative">
          {children.length > 1 && (
            <div 
              className="absolute bg-gray-400 dark:bg-gray-500"
              style={{
                height: '1px',
                top: '0px',
                left: '50%',
                right: '50%',
                width: `${(children.length - 1) * 160}px`,
                transform: 'translateX(-50%)'
              }}
            ></div>
          )}
          
          <div className="flex gap-3 items-start">
            {children.map((child, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-px h-6 bg-gray-400 dark:bg-gray-500"></div>
                <TreeNode
                  label={child.key}
                  value={child.value}
                  path={child.path}
                  highlightedPath={highlightedPath}
                  setSearchMessage={setSearchMessage}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TreeNode;