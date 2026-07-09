import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import urlService from '../services/urlService';
import { useToast } from '../context/ToastContext';
import UrlCard from '../components/UrlCard';
import Loader from '../components/Loader';
import Button from '../components/Button';
import Input from '../components/Input';
import { LayoutDashboard, Link2, BarChart3, Search, Plus, RefreshCw } from 'lucide-react';

const Dashboard = () => {
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [urls, setUrls] = useState([]);
  const [stats, setStats] = useState({ totalUrls: 0, totalClicks: 0 });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchData = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    else setRefreshing(true);

    try {
      const [urlsData, statsData] = await Promise.all([
        urlService.getMyUrls(),
        urlService.getDashboardStats(),
      ]);

      setUrls(urlsData);
      setStats(statsData);
    } catch (error) {
      console.error(error);
      addToast('Failed to load dashboard data', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this shortened URL?')) {
      return;
    }

    setDeletingId(id);
    try {
      await urlService.deleteUrl(id);
      addToast('URL deleted successfully', 'success');
      // Update local state
      setUrls((prev) => prev.filter((url) => url.id !== id));
      // Re-fetch dashboard stats
      const statsData = await urlService.getDashboardStats();
      setStats(statsData);
    } catch (error) {
      console.error(error);
      const errMsg = error.response?.data?.message || 'Failed to delete URL';
      addToast(errMsg, 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredUrls = urls.filter(
    (url) =>
      url.originalUrl.toLowerCase().includes(searchTerm.toLowerCase()) ||
      url.shortCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Dashboard Title Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5 transition-colors duration-200">
            <LayoutDashboard className="w-8 h-8 text-indigo-500" />
            Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-200">Manage and monitor your shortened links in real-time</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchData(true)}
            loading={refreshing}
            className="border-slate-200 dark:border-slate-800 bg-white hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/')}
            icon={Plus}
          >
            Shorten New
          </Button>
        </div>
      </div>

      {/* Stats Widget */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {/* Stat 1 */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 backdrop-blur-sm shadow-sm dark:shadow-none transition-all duration-200">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl"></div>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 border border-indigo-500/10 text-indigo-600 dark:text-indigo-400 transition-colors duration-200">
              <Link2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-550 dark:text-slate-500 uppercase tracking-wider block transition-colors duration-200">
                Total Short Links
              </span>
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1 block transition-colors duration-200">
                {stats.totalUrls}
              </span>
            </div>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 backdrop-blur-sm shadow-sm dark:shadow-none transition-all duration-200">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl"></div>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-500/10 text-emerald-600 dark:text-emerald-400 transition-colors duration-200">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-550 dark:text-slate-500 uppercase tracking-wider block transition-colors duration-200">
                Total Click Aggregates
              </span>
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1 block transition-colors duration-200">
                {stats.totalClicks}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 relative">
        <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400 dark:text-slate-500" />
        <input
          type="text"
          placeholder="Search by short alias or destination URL..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 shadow-sm dark:shadow-none transition-all duration-200"
        />
      </div>

      {/* URLs List Container */}
      <div className="space-y-4">
        {filteredUrls.length > 0 ? (
          filteredUrls.map((url) => (
            <UrlCard
              key={url.id}
              url={url}
              onDelete={handleDelete}
              onDeleteLoading={deletingId === url.id}
            />
          ))
        ) : (
          <div className="text-center py-16 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/10 backdrop-blur-sm shadow-sm dark:shadow-none transition-colors duration-200">
            <Link2 className="w-12 h-12 text-slate-400 dark:text-slate-550 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-350 transition-colors duration-200">No matching URLs found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-500 max-w-sm mx-auto mt-1 mb-6 transition-colors duration-200">
              {urls.length === 0
                ? "You haven't shortened any URLs yet. Get started by shortening your first link!"
                : "Try adjusting your search terms to find what you're looking for."}
            </p>
            {urls.length === 0 && (
              <Button variant="primary" onClick={() => navigate('/')}>
                Shorten a URL
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
