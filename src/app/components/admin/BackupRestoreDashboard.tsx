"use client"
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Text } from '@radix-ui/themes';
import { Calendar, CheckCircle, Clock, Database, Download, RefreshCw, Upload } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import BackupRestoreContent from './BackupRestoreContent';

interface BackupSchedule {
  id: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  time: string;
  isActive: boolean;
  lastRun?: string;
  nextRun?: string;
}

interface ExportHistory {
  id: string;
  type: string;
  filename: string;
  size: string;
  createdAt: string;
  status: 'completed' | 'failed' | 'in-progress';
}

interface BackupRestoreDashboardProps {
  refreshKey?: number;
  onRefresh?: () => void;
}

export default function BackupRestoreDashboard({ refreshKey, onRefresh }: BackupRestoreDashboardProps) {
  const [loading, setLoading] = useState(true);
  const [error] = useState<string | null>(null);
  const [internalRefreshKey, setInternalRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState<'export' | 'backup' | 'restore'>('export');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [backupSchedules, setBackupSchedules] = useState<BackupSchedule[]>([]);
  const [exportHistory, setExportHistory] = useState<ExportHistory[]>([]);
  
  const [stats, setStats] = useState({
    totalBackups: 0,
    activeSchedules: 0,
    totalExports: 0,
    successfulBackups: 0,
    successfulRestores: 0,
    totalSchedules: 0
  });

  const fetchStats = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);
      
      // Fetch all data in parallel
      const [schedulesResponse, historyResponse, backupResponse] = await Promise.all([
        fetch('/api/admin/backup-restore/schedules'),
        fetch('/api/admin/backup-restore/export'),
        fetch('/api/admin/backup-restore/backup')
      ]);

      // Process schedules
      let schedules: BackupSchedule[] = [];
      if (schedulesResponse.ok) {
        const schedulesData = await schedulesResponse.json();
        if (schedulesData.success && Array.isArray(schedulesData.schedules)) {
          schedules = schedulesData.schedules.map((schedule: {
            id: string;
            name: string;
            frequency: 'daily' | 'weekly' | 'monthly';
            time: string;
            isActive: boolean;
            lastRun?: string;
            nextRun?: string;
          }) => ({
            id: schedule.id,
            name: schedule.name,
            frequency: schedule.frequency,
            time: schedule.time,
            isActive: schedule.isActive,
            lastRun: schedule.lastRun ? new Date(schedule.lastRun).toLocaleString() : undefined,
            nextRun: schedule.nextRun ? new Date(schedule.nextRun).toLocaleString() : undefined
          }));
          setBackupSchedules(schedules);
        }
      }

      // Process export history
      let history: ExportHistory[] = [];
      if (historyResponse.ok) {
        const historyData = await historyResponse.json();
        if (historyData.success && Array.isArray(historyData.history)) {
          history = historyData.history.map((item: {
            id: string;
            type: string;
            filename: string;
            size: string;
            createdAt: string;
            status: 'completed' | 'failed' | 'in-progress';
          }) => ({
            id: item.id,
            type: item.type,
            filename: item.filename,
            size: item.size,
            createdAt: new Date(item.createdAt).toLocaleString(),
            status: item.status
          }));
          setExportHistory(history);
        }
      }

      // Process backup history
      let totalBackups = 0;
      let successfulBackups = 0;
      if (backupResponse.ok) {
        const backupData = await backupResponse.json();
        if (backupData.success && Array.isArray(backupData.backups)) {
          totalBackups = backupData.backups.length;
          successfulBackups = backupData.backups.filter((b: { status: string }) => b.status === 'completed').length;
        }
      }

      // Calculate and set stats
      setStats({
        totalBackups,
        activeSchedules: schedules.filter(s => s.isActive).length,
        totalExports: history.length,
        successfulBackups,
        successfulRestores: 0, // This would need to be fetched from restore history
        totalSchedules: schedules.length
      });
    } catch (err) {
      console.error('Failed to fetch backup restore stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(() => {
    setInternalRefreshKey(prev => prev + 1);
    fetchStats();
    if (onRefresh) {
      onRefresh();
    }
  }, [fetchStats, onRefresh]);

  useEffect(() => {
    fetchStats();
  }, [refreshKey, internalRefreshKey, fetchStats]);

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Database className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Backup & Restore
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <button
            onClick={() => fetchStats()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  const statCards = [
    {
      key: 'totalBackups',
      label: 'Total Backups',
      value: stats.totalBackups,
      icon: Database,
      color: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'activeSchedules',
      label: 'Active Schedules',
      value: stats.activeSchedules,
      icon: Calendar,
      color: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'totalExports',
      label: 'Total Exports',
      value: stats.totalExports,
      icon: Download,
      color: 'bg-purple-500',
      showLoader: true
    },
    {
      key: 'successfulBackups',
      label: 'Successful Backups',
      value: stats.successfulBackups,
      icon: CheckCircle,
      color: 'bg-emerald-500',
      showLoader: true
    },
    {
      key: 'successfulRestores',
      label: 'Successful Restores',
      value: stats.successfulRestores,
      icon: RefreshCw,
      color: 'bg-orange-500',
      showLoader: true
    },
    {
      key: 'totalSchedules',
      label: 'Total Schedules',
      value: stats.totalSchedules,
      icon: Clock,
      color: 'bg-indigo-500',
      showLoader: true
    }
  ];

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header + Stats */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
        <div className="px-6 py-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1 min-w-[240px]">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                <h2 className="text-2xl font-medium text-gray-900 tracking-tight">
                  Backup & <span className="text-blue-600">Restore</span> Management
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Manage database backups, exports, and restore operations from a single place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Active Schedules: {stats.activeSchedules}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {statCards.map((card) => {
              const Icon = card.icon;
              const displayValue = card.showLoader === false
                ? card.value.toLocaleString()
                : statsLoading
                  ? '--'
                  : card.value.toLocaleString();

              return (
                <div
                  key={card.key}
                  className="group bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{card.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{displayValue}</p>
                    </div>
                    <div className={`rounded-lg p-2 shadow-sm ${card.color} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  {statsError && (
                    <p className="text-[11px] text-red-500 mt-2">Stats unavailable</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tabs and Content */}
      <Tabs.Root value={activeTab} onValueChange={(value) => setActiveTab(value as typeof activeTab)} className="w-full">
        <div className="p-6 bg-white">
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            {/* Tabs */}
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center gap-3 flex-wrap">
                <Tabs.List
                  className="inline-flex items-center gap-2"
                  aria-label="Backup and restore operations"
                >
                  <Tabs.Trigger
                    value="export"
                    type="button"
                    className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                      ${activeTab === 'export' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                  >
                    <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                      ${activeTab === 'export' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                      <Download className="h-3.5 w-3.5" />
                    </div>
                    <span>Data Export</span>
                    {!loading && (
                      <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                        ${activeTab === 'export' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                        {exportHistory.length}
                      </span>
                    )}
                  </Tabs.Trigger>

                  <Tabs.Trigger
                    value="backup"
                    type="button"
                    className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                      ${activeTab === 'backup' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                  >
                    <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                      ${activeTab === 'backup' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                      <Database className="h-3.5 w-3.5" />
                    </div>
                    <span>Backup</span>
                    {!loading && (
                      <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                        ${activeTab === 'backup' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                        {backupSchedules.length}
                      </span>
                    )}
                  </Tabs.Trigger>

                  <Tabs.Trigger
                    value="restore"
                    type="button"
                    className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                      ${activeTab === 'restore' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                  >
                    <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                      ${activeTab === 'restore' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                      <Upload className="h-3.5 w-3.5" />
                    </div>
                    <span>Restore</span>
                  </Tabs.Trigger>
                </Tabs.List>
              </div>
            </div>

            {/* Tab Content */}
            <div className="px-5 py-5">
              <Tabs.Content
                value="export"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <BackupRestoreContent 
                  activeTab="export" 
                  onRefresh={refresh}
                  backupSchedules={backupSchedules}
                  exportHistory={exportHistory}
                  onSchedulesChange={setBackupSchedules}
                  onExportHistoryChange={setExportHistory}
                />
              </Tabs.Content>

              <Tabs.Content
                value="backup"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <BackupRestoreContent 
                  activeTab="backup" 
                  onRefresh={refresh}
                  backupSchedules={backupSchedules}
                  exportHistory={exportHistory}
                  onSchedulesChange={setBackupSchedules}
                  onExportHistoryChange={setExportHistory}
                />
              </Tabs.Content>

              <Tabs.Content
                value="restore"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <BackupRestoreContent 
                  activeTab="restore" 
                  onRefresh={refresh}
                  backupSchedules={backupSchedules}
                  exportHistory={exportHistory}
                  onSchedulesChange={setBackupSchedules}
                  onExportHistoryChange={setExportHistory}
                />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>
    </Box>
  );
}

