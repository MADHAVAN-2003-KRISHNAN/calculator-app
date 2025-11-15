
import React from 'react';

interface DisplayProps {
  previousOperand: string | null;
  operation: string | null;
  currentOperand: string;
}

const Display: React.FC<DisplayProps> = ({ previousOperand, operation, currentOperand }) => {
  return (
    <div className="text-white p-4 pb-2 rounded-lg break-words text-right">
      <div className="text-gray-400 text-3xl h-10 font-light">
        {previousOperand} {operation}
      </div>
      <div className="text-6xl font-medium tracking-tight" style={{ minHeight: '64px' }}>
        {currentOperand}
      </div>
    </div>
  );
};

export default Display;
