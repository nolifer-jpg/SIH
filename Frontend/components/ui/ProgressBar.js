import React from 'react';

const ProgressBar = ({ percentage, color = "blue", height = "h-2" }) => {
  const colorClasses = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    yellow: "bg-yellow-600",
    red: "bg-red-600"
  };

  return (
    <div className={`w-full bg-gray-200 rounded-full ${height}`}>
      <div 
        className={`${height} rounded-full ${colorClasses[color] || colorClasses.blue}`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
