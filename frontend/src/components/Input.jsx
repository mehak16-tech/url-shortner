import React from 'react';

const Input = ({
  label,
  id,
  type = 'text',
  error,
  description,
  icon: Icon,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="input-label text-xs font-semibold text-slate-550 dark:text-slate-400 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon className="absolute left-3.5 w-5 h-5 text-slate-400 dark:text-slate-500 pointer-events-none" />
        )}
        <input
          id={id}
          type={type}
          className={`input-field w-full py-2.5 bg-white dark:bg-slate-900/60 border rounded-lg text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 ${
            Icon ? 'pl-11 pr-3.5' : 'px-3.5'
          } ${
            error ? 'border-rose-500 focus:ring-rose-500/30' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/30'
          }`}
          {...props}
        />
      </div>
      {error && <span className="text-xs text-rose-500 dark:text-rose-455 font-medium">{error}</span>}
      {description && !error && <span className="input-description text-xs text-slate-500 dark:text-slate-500">{description}</span>}
    </div>
  );
};

export default Input;
