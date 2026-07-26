import React, { useState, useEffect } from 'react';
import { ReadingRecord } from './types';
import { INITIAL_MOCK_RECORDS } from './data/mockData';
import { getSavedScriptUrl, saveScriptUrl } from './utils/googleAppsScript';
import { Navbar } from './components/Navbar';
import { GoogleScriptModal } from './components/GoogleScriptModal';
import { StudentForm } from './components/StudentForm';
import { MyRecords } from './components/MyRecords';
import { TeacherDashboard } from './components/TeacherDashboard';
import { ReadingKingPodium } from './components/ReadingKingPodium';
import { RecordDetailModal } from './components/RecordDetailModal';

const LOCAL_STORAGE_RECORDS_KEY = 'class_reading_journal_records_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<'submit' | 'myRecords' | 'teacher' | 'podium'>('submit');
  const [records, setRecords] = useState<ReadingRecord[]>([]);
  const [scriptUrl, setScriptUrl] = useState<string>('');
  const [isScriptModalOpen, setIsScriptModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<ReadingRecord | null>(null);

  // Initialize records & script URL on mount
  useEffect(() => {
    // 1. Get Google Apps Script URL
    const savedUrl = getSavedScriptUrl();
    setScriptUrl(savedUrl);

    // 2. Get saved local records or seed initial mock records
    try {
      const savedData = localStorage.getItem(LOCAL_STORAGE_RECORDS_KEY);
      if (savedData) {
        const parsed: ReadingRecord[] = JSON.parse(savedData);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRecords(parsed);
          return;
        }
      }
    } catch (e) {
      console.error('Failed to parse localStorage records:', e);
    }

    // Default seed
    setRecords(INITIAL_MOCK_RECORDS);
    localStorage.setItem(LOCAL_STORAGE_RECORDS_KEY, JSON.stringify(INITIAL_MOCK_RECORDS));
  }, []);

  // Save records to localStorage whenever updated
  const updateRecordsState = (newRecords: ReadingRecord[]) => {
    setRecords(newRecords);
    try {
      localStorage.setItem(LOCAL_STORAGE_RECORDS_KEY, JSON.stringify(newRecords));
    } catch (e) {
      console.error('Failed to save records to localStorage:', e);
    }
  };

  // Add new student record
  const handleAddRecord = (newRecord: ReadingRecord) => {
    const updated = [newRecord, ...records];
    updateRecordsState(updated);
  };

  // Toggle Teacher Verified
  const handleToggleVerify = (id: string) => {
    const updated = records.map((r) =>
      r.id === id ? { ...r, isVerified: !r.isVerified } : r
    );
    updateRecordsState(updated);

    if (selectedRecord && selectedRecord.id === id) {
      setSelectedRecord({ ...selectedRecord, isVerified: !selectedRecord.isVerified });
    }
  };

  // Toggle Featured (우수작)
  const handleToggleFeatured = (id: string) => {
    const updated = records.map((r) =>
      r.id === id ? { ...r, isFeatured: !r.isFeatured } : r
    );
    updateRecordsState(updated);

    if (selectedRecord && selectedRecord.id === id) {
      setSelectedRecord({ ...selectedRecord, isFeatured: !selectedRecord.isFeatured });
    }
  };

  // Save Google Apps Script URL
  const handleSaveScriptUrl = (url: string) => {
    saveScriptUrl(url);
    setScriptUrl(url);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isConnected={Boolean(scriptUrl && scriptUrl.startsWith('http'))}
        onOpenSettings={() => setIsScriptModalOpen(true)}
        totalRecordsCount={records.length}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-16">
        {activeTab === 'submit' && (
          <StudentForm
            onAddRecord={handleAddRecord}
            scriptUrl={scriptUrl}
            onNavigateToMyRecords={() => setActiveTab('myRecords')}
          />
        )}

        {activeTab === 'myRecords' && (
          <MyRecords
            records={records}
            onSelectRecord={(rec) => setSelectedRecord(rec)}
            onNavigateToForm={() => setActiveTab('submit')}
          />
        )}

        {activeTab === 'teacher' && (
          <TeacherDashboard
            records={records}
            onToggleVerify={handleToggleVerify}
            onToggleFeatured={handleToggleFeatured}
            onSelectRecord={(rec) => setSelectedRecord(rec)}
            onOpenSettings={() => setIsScriptModalOpen(true)}
            isConnected={Boolean(scriptUrl && scriptUrl.startsWith('http'))}
          />
        )}

        {activeTab === 'podium' && (
          <ReadingKingPodium records={records} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 space-y-1">
        <p className="font-semibold text-slate-700">
          학급 전자 독서기록장 스마트 에디션 (Google Apps Script 연동)
        </p>
        <p className="text-slate-400">
          초·중·고등학교 학급의 즐거운 독서 문화와 주도적 독서 기록 습관을 지원합니다.
        </p>
      </footer>

      {/* Google Apps Script Modal */}
      <GoogleScriptModal
        isOpen={isScriptModalOpen}
        onClose={() => setIsScriptModalOpen(false)}
        scriptUrl={scriptUrl}
        onSaveScriptUrl={handleSaveScriptUrl}
      />

      {/* Record Detail / Certificate Modal */}
      <RecordDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onToggleVerify={handleToggleVerify}
        onToggleFeatured={handleToggleFeatured}
      />

    </div>
  );
}
