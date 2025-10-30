export const getNodeType = (value) => {
  if (Array.isArray(value)) return 'array';
  if (value !== null && typeof value === 'object') return 'object';
  return 'primitive';
};

export const formatValue = (value) => {
  if (value === null) return 'null';
  if (typeof value === 'boolean') return String(value);
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string') {
    return value.length > 20 ? value.substring(0, 20) + '...' : value;
  }
  return '';
};

export const getNodeColor = (type, isHighlighted) => {
  if (isHighlighted) return 'bg-yellow-400 text-gray-900';
  if (type === 'object') return 'bg-indigo-500 text-white';
  if (type === 'array') return 'bg-teal-500 text-white';
  return 'bg-orange-500 text-white';
};

export const SAMPLE_JSON = {
  "user": {
    "id": 1,
    "name": "Santosh Kumar Sahoo",
    "address": {
      "city": "Pottangi",
      "country": "India"
    },
    "tech-stack": [
      { "name": "Java" },
      { "name": "React" }
    ]
  }
};