import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import urlService from '../services/urlService';
import Button from '../components/Button';
import Input from '../components/Input';
import { Link2, Sparkles, Copy, Check, LogIn, UserPlus, ArrowRight, ExternalLink } from 'lucide-react';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [loading, setLoading] = useState(false);
  const [shortUrl, setShortUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = root.style.overflow;
    document.body.style.overflow = 'hidden';
    root.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      root.style.overflow = previousRootOverflow;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      addToast('Please login first to shorten URLs', 'warning');
      navigate('/login');
      return;
    }

    if (!originalUrl) {
      addToast('Original URL is required', 'error');
      return;
    }

    // Basic frontend check for protocol
    if (!originalUrl.startsWith('http://') && !originalUrl.startsWith('https://')) {
      addToast('URL must start with http:// or https://', 'error');
      return;
    }

    setLoading(true);
    setShortUrl('');
    try {
      const data = await urlService.shorten(originalUrl, customAlias);
      // Expected backend response: { shortUrl: "http://localhost:3000/shortCode" }
      setShortUrl(data.shortUrl);
      addToast('Short URL generated successfully!', 'success');
      setOriginalUrl('');
      setCustomAlias('');
    } catch (error) {
      console.error(error);
      const errMsg = error.response?.data?.error || 'Failed to shorten URL';
      addToast(errMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      addToast('Copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
      addToast('Failed to copy to clipboard', 'error');
    }
  };

  return (
    <div className="home-screen relative min-h-[calc(100dvh-4rem)] flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="home-content w-full max-w-4xl mx-auto text-center z-10 py-12 md:py-20">
        {/* Badge */}
        <div className="home-badge inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-50 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-650 dark:text-indigo-300 mb-6 backdrop-blur-md transition-colors duration-200">
          <Sparkles className="w-3.5 h-3.5" />
          The Ultimate Link Management Tool
        </div>

        {/* Hero title */}
        <h1 className="home-title text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 transition-colors duration-200">
          Shorten Your Links, <br className="home-title-break" />
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 dark:from-indigo-400 dark:via-violet-400 dark:to-indigo-300 bg-clip-text text-transparent">
            Expand Your Reach.
          </span>
        </h1>

        {/* Hero description */}
        <p className="home-copy text-base md:text-xl text-slate-655 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed transition-colors duration-200">
          Create custom, secure, and lightning-fast short links. Track detailed real-time click statistics like device types and browser metrics.
        </p>

        {/* Action Panel if not logged in */}
        {!isAuthenticated && (
          <div className="home-actions flex flex-wrap items-center justify-center gap-4 mb-14">
            <Link to="/register">
              <Button size="lg" className="shadow-xl shadow-indigo-600/15 group">
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" icon={LogIn}>
                Login to Account
              </Button>
            </Link>
          </div>
        )}

        {/* Form Container */}
        <div className="home-card w-full max-w-2xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/30 p-6 md:p-8 backdrop-blur-md shadow-2xl shadow-slate-200/50 dark:shadow-none transition-colors duration-200">
          <form onSubmit={handleSubmit} className="home-form flex flex-col gap-5 text-left">
            <div className="home-field flex flex-col gap-1">
              <Input
                label="Destination URL"
                id="original-url"
                type="url"
                placeholder="https://example.com/very-long-destination-url-to-shorten"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                description="Must start with http:// or https://"
                required
              />
            </div>

            <div className="home-field flex flex-col gap-1">
              <Input
                label="Custom Alias (Optional)"
                id="custom-alias"
                placeholder="e.g. my-cool-link"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                description="3-30 characters: letters, numbers, hyphens (-) or underscores (_)"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full py-3.5 shadow-lg shadow-indigo-605/10"
              loading={loading}
            >
              {isAuthenticated ? 'Shorten URL' : 'Sign in to Shorten URL'}
            </Button>
          </form>

          {/* Success Shortened Result */}
          {shortUrl && (
            <div className="mt-8 p-4 rounded-xl border border-indigo-500/20 bg-indigo-50/50 dark:bg-indigo-950/20 text-left animate-slide-in transition-colors duration-200">
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block mb-2">
                Your shortened link is ready
              </span>
              <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 transition-colors duration-200">
                <a
                  href={shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5"
                >
                  {shortUrl}
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleCopy}
                  className="shrink-0 shadow-none py-1.5"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
