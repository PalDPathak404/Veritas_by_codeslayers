'use client';
import { useState } from 'react';

export function TimeRangeSelector() {
  const [value, setValue] = useState('30d');
  const options = ['7d', '30d', '90d'];
  
  return (
    <div className="time-range-selector" style={{
      display: 'flex',
      gap: '0.25rem',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '0.5rem',
      padding: '0.25rem'
    }}>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => setValue(option)}
          style={{
            padding: '0.375rem 0.75rem',
            borderRadius: '0.375rem',
            fontSize: '0.8125rem',
            fontWeight: value === option ? 600 : 500,
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            background: value === option ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
            color: value === option ? 'white' : 'var(--color-text-muted)',
            minWidth: '2.5rem'
          }}
          onMouseEnter={(e) => {
            if (value !== option) {
              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
              e.target.style.color = 'white';
            }
          }}
          onMouseLeave={(e) => {
            if (value !== option) {
              e.target.style.background = 'transparent';
              e.target.style.color = 'var(--color-text-muted)';
            }
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
