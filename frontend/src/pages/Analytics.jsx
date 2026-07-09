import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import urlService from '../services/urlService';
import { useToast } from '../context/ToastContext';
import Loader from '../components/Loader';
import Button from '../components/Button';
import { BarChart3, ArrowLeft, Calendar, ExternalLink, Globe, Laptop, RefreshCw } from 'lucide-react';

const Analytics = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAnalytics = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    else setRefreshing(true);

    try {
      const analyticsData = await urlService.getUrlAnalytics(id);
      setData(analyticsData);
    } catch (error) {
      console.error(error);
      const errMsg = error.response?.data?.error || 'Failed to load analytics data';
      addToast(errMsg, 'error');
      // If URL not found or unauthorized, redirect back to dashboard
      if (error.response?.status === 404 || error.response?.status === 401) {
        navigate('/dashboard');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [id]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        <Loader size="lg" />
      </div>
    );
  }

  if (!data) return null;

  // Calculate sum of events for percentages
  const totalBrowserClicks = Object.values(data.browserStats || {}).reduce((a, b) => a + b, 0);
  const totalDeviceClicks = Object.values(data.deviceStats || {}).reduce((a, b) => a + b, 0);
  const totalClicksMetric = data.clicks;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Back & Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <button
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5 transition-colors duration-200">
            <BarChart3 className="w-8 h-8 text-indigo-500" />
            URL Analytics
          </h1>
          <p className="text-slate-550 dark:text-slate-400 mt-1 transition-colors duration-200">Detailed traffic and source metrics for alias: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{data.shortCode}</span></p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchAnalytics(true)}
            loading={refreshing}
            className="border-slate-200 dark:border-slate-800 bg-white hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* URL Info Widget */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20 p-6 mb-8 backdrop-blur-sm shadow-sm dark:shadow-none transition-colors duration-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
              Destination URL
            </span>
            <a
              href={data.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-bold text-indigo-650 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors inline-flex items-center gap-1.5 break-all"
            >
              {data.originalUrl}
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
              Created On
            </span>
            <span className="text-slate-850 dark:text-slate-200 text-sm font-medium flex items-center gap-1.5 mt-0.5 transition-colors duration-200">
              <Calendar className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              {formatDate(data.createdAt)}
            </span>
          </div>
        </div>
      </div>

      {/* Main Stats Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Clicks Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 backdrop-blur-sm shadow-sm dark:shadow-none flex flex-col justify-between transition-colors duration-200">
          <div>
            <span className="text-xs font-semibold text-slate-550 dark:text-slate-500 uppercase tracking-wider block">
              Total Clicks
            </span>
            <span className="text-5xl font-black text-indigo-600 dark:text-indigo-400 mt-4 block transition-colors duration-200">
              {totalClicksMetric}
            </span>
          </div>
          <div className="text-xs text-slate-500 mt-6 border-t border-slate-100 dark:border-slate-800/80 pt-4">
            Aggregated sum of all successful short URL redirects.
          </div>
        </div>

        {/* Browser Stats Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 backdrop-blur-sm shadow-sm dark:shadow-none transition-colors duration-200">
          <span className="text-xs font-semibold text-slate-550 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-5">
            <Globe className="w-4 h-4 text-indigo-500" />
            Browser Distribution
          </span>

          <div className="space-y-4">
            {Object.keys(data.browserStats || {}).length > 0 ? (
              Object.entries(data.browserStats).map(([browser, count]) => {
                const percentage = totalBrowserClicks > 0 ? Math.round((count / totalBrowserClicks) * 100) : 0;
                return (
                  <div key={browser} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-800 dark:text-slate-300 transition-colors duration-200">{browser}</span>
                      <span className="text-slate-500 dark:text-slate-400 transition-colors duration-200">{count} clicks ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-200/50 dark:border-slate-900 transition-colors duration-200">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-indigo-650 h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-xs text-slate-500 font-medium">
                No browser statistics recorded yet
              </div>
            )}
          </div>
        </div>

        {/* Device Stats Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 backdrop-blur-sm shadow-sm dark:shadow-none transition-colors duration-200">
          <span className="text-xs font-semibold text-slate-550 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-5">
            <Laptop className="w-4 h-4 text-indigo-500" />
            Device Distribution
          </span>

          <div className="space-y-4">
            {Object.keys(data.deviceStats || {}).length > 0 ? (
              Object.entries(data.deviceStats).map(([device, count]) => {
                const percentage = totalDeviceClicks > 0 ? Math.round((count / totalDeviceClicks) * 100) : 0;
                return (
                  <div key={device} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-800 dark:text-slate-300 transition-colors duration-200">{device}</span>
                      <span className="text-slate-500 dark:text-slate-400 transition-colors duration-200">{count} clicks ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-200/50 dark:border-slate-900 transition-colors duration-200">
                      <div
                        className="bg-gradient-to-r from-violet-500 to-violet-650 h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-xs text-slate-500 font-medium">
                No device statistics recorded yet
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Visits Section */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 backdrop-blur-sm shadow-sm dark:shadow-none transition-colors duration-200">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 transition-colors duration-200">Recent Visits</h3>
        <div className="rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-slate-950 p-6 text-center transition-colors duration-200">
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg mx-auto transition-colors duration-200">
            Detailed recent visits logs are not returned by the existing backend API endpoint. The backend analytics schema records client details, but the dashboard analytics controller aggregates them immediately into browser and device metrics.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
