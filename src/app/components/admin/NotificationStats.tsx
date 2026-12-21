"use client"
import { Bell, Loader2, Mail, RefreshCw, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatData {
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
}

interface StatsResponse {
  totalNotifications: StatData;
  unreadNotifications: StatData;
  readNotifications: StatData;
  recentlyCreated: StatData;
}

const statConfig = [
  {
    key: 'totalNotifications' as keyof StatsResponse,
    name: 'Total Notifications',
    icon: Bell,
    color: 'bg-blue-500'
  },
  {
    key: 'unreadNotifications' as keyof StatsResponse,
    name: 'Unread',
    icon: Mail,
    color: 'bg-red-500'
  },
  {
    key: 'readNotifications' as keyof StatsResponse,
    name: 'Read',
    icon: Mail,
    color: 'bg-green-500'
  },
  {
    key: 'recentlyCreated' as keyof StatsResponse,
    name: 'Recent',
    icon: TrendingUp,
    color: 'bg-purple-500'
  }
];

export default function NotificationStats() {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/notifications/stats');
      if (!res.ok) throw new Error('Failed to load statistics');
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      } else {
        throw new Error(data.error || 'Failed to load statistics');
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-6 flex items-center justify-center gap-2">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span className="text-sm text-gray-600">Loading notification statistics...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-xs border border-red-200 p-6">
        <div className="text-center space-y-3">
          <p className="text-red-600 text-sm">{error}</p>
          <button
            onClick={fetchStats}
            className="inline-flex items-center px-4 py-2 bg-primary text-white text-sm rounded-md hover:bg-primary/90 transition-colors"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            <span>Retry</span>
          </button>
        </div>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header with gradient similar to main dashboard */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100 px-6 py-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
            <div>
              <h2 className="text-sm font-semibold text-gray-900 tracking-tight uppercase">
                Notification Overview
              </h2>
              <p className="text-xs text-gray-600 mt-0.5">
                Key stats about your recent notifications.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Glassmorphic stats grid to match dashboard cards */}
      <div className="p-6 bg-gradient-to-b from-white to-gray-50/40">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statConfig.map((cfg) => {
            const statData = stats[cfg.key];
            const Icon = cfg.icon;

            return (
              <div
                key={cfg.key as string}
                className="group rounded-md border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden"
                style={{
                  background: 'rgba(255, 255, 255, 0.7)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                }}
              >
                {/* Left accent border */}
                <div
                  className={`absolute left-0 top-1/2 -translate-y-1/2 ${cfg.color}`}
                  style={{
                    width: '2px',
                    height: '66.67%',
                    borderRadius: '0 2px 2px 0',
                  }}
                />

                {/* Subtle hover overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cfg.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      {cfg.name}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">{statData.value}</p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-white/60 border border-gray-200 shadow-sm group-hover:scale-105 transition-transform">
                    <Icon className={`h-4 w-4 text-gray-700`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


