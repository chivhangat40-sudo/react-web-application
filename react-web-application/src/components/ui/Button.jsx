import React from 'react';

export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const cls = `btn ${variant} ${size} ${className}`.trim();
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

export default Button;
