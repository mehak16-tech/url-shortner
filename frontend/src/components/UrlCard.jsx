import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, Check, Trash2, BarChart3, ExternalLink, Calendar } from 'lucide-react';
import Button from './Button';

const UrlCard = ({ url, onDelete, onDeleteLoading }) => {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  // The backend shortCode redirects go to http://localhost:3000/:shortCode
  const shortUrl = `${import.meta.env.VITE_BACKEND_URL}/${url.shortCode}`;
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="relative group overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 p-5 backdrop-blur-sm shadow-sm dark:shadow-none transition-all duration-300 hover:border-indigo-500/30 hover:bg-slate-50 dark:hover:bg-slate-900/60">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* URL Information */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-bold text-indigo-650 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors flex items-center gap-1 group/link"
            >
              {url.shortCode}
              <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover/link:opacity-100 transition-opacity" />
            </a>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium transition-colors">
              Alias
            </span>
          </div>

          <p className="text-sm text-slate-500 truncate max-w-xl mb-3" title={url.originalUrl}>
            {url.originalUrl}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
              {formatDate(url.createdAt)}
            </span>
            <span className="h-3 w-px bg-slate-200 dark:bg-slate-800 hidden sm:inline"></span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-555 dark:bg-emerald-500 animate-pulse"></span>
              <strong className="text-slate-850 dark:text-slate-200">{url.clicks}</strong> clicks
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="!p-2.5 rounded-xl border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 bg-white hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-900 transition-all duration-200"
            title="Copy Short URL"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-555 dark:text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors" />
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(`/analytics/${url.id}`)}
            className="!p-2.5 rounded-xl border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 bg-white hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-900 transition-all duration-200"
            title="View Analytics"
          >
            <BarChart3 className="w-4 h-4 text-slate-400 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(url.id)}
            loading={onDeleteLoading}
            className="!p-2.5 rounded-xl border-slate-200 dark:border-slate-850 hover:border-rose-900/30 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-200 group/trash"
            title="Delete URL"
          >
            <Trash2 className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover/trash:text-rose-500 dark:group-hover/trash:text-rose-400 transition-colors" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UrlCard;
