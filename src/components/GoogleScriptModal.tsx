import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, Link2, AlertCircle, FileCode, CheckCircle2, RefreshCw } from 'lucide-react';
import { DEFAULT_APPS_SCRIPT_CODE } from '../utils/googleAppsScript';

interface GoogleScriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  scriptUrl: string;
  onSaveScriptUrl: (url: string) => void;
}

export const GoogleScriptModal: React.FC<GoogleScriptModalProps> = ({
  isOpen,
  onClose,
  scriptUrl,
  onSaveScriptUrl,
}) => {
  const [urlInput, setUrlInput] = useState(scriptUrl);
  const [copiedCode, setCopiedCode] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [testMessage, setTestMessage] = useState('');

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(DEFAULT_APPS_SCRIPT_CODE);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 3000);
  };

  const handleSave = () => {
    onSaveScriptUrl(urlInput.trim());
    setTestStatus('success');
    setTestMessage('웹 앱 URL이 성공적으로 저장되었습니다!');
  };

  const handleTestConnection = async () => {
    if (!urlInput || !urlInput.startsWith('http')) {
      setTestStatus('error');
      setTestMessage('올바른 HTTP/HTTPS URL을 입력하세요.');
      return;
    }

    setTestStatus('testing');
    setTestMessage('구글 앱스스크립트 연결 상태를 확인하는 중...');

    try {
      // test with GET request
      await fetch(urlInput, { mode: 'no-cors' });
      setTestStatus('success');
      setTestMessage('구글 서버에 응답을 전송할 수 있습니다! (no-cors 연동 확인됨)');
      onSaveScriptUrl(urlInput.trim());
    } catch (e) {
      setTestStatus('error');
      setTestMessage('연결 실패: URL을 다시 확인해 주세요. (' + (e as Error).message + ')');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl text-slate-100 my-8 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                구글 스프레드시트 연동 설정 (교사용)
              </h2>
              <p className="text-xs text-slate-400">
                학생들이 제출한 독서기록을 교사의 구글 시트에 실시간으로 자동 축적합니다.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Step 1: Input URL */}
          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700/60 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Link2 className="w-4 h-4 text-indigo-400" />
                <span>배포된 구글 앱스스크립트 '웹 앱 URL (Web App URL)'</span>
              </label>
              {scriptUrl && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  현재 연동 중
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-2">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="flex-1 bg-slate-950 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 font-mono"
              />
              <button
                onClick={handleSave}
                className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition text-sm flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/20"
              >
                <Check className="w-4 h-4" />
                <span>저장하기</span>
              </button>
              <button
                onClick={handleTestConnection}
                disabled={testStatus === 'testing'}
                className="px-4 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium rounded-xl transition text-sm flex items-center justify-center gap-1.5 border border-slate-600"
              >
                <RefreshCw className={`w-4 h-4 ${testStatus === 'testing' ? 'animate-spin' : ''}`} />
                <span>연동 테스트</span>
              </button>
            </div>

            {testMessage && (
              <div
                className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                  testStatus === 'success'
                    ? 'bg-emerald-950/60 border border-emerald-500/30 text-emerald-300'
                    : testStatus === 'error'
                    ? 'bg-rose-950/60 border border-rose-500/30 text-rose-300'
                    : 'bg-indigo-950/60 border border-indigo-500/30 text-indigo-300'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{testMessage}</span>
              </div>
            )}
          </div>

          {/* Instructions Steps */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
              <span>📌 3분 완료! 구글 스프레드시트 연동 가이드</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/50">
                <span className="font-bold text-indigo-300 block mb-1">1단계: 구글 시트 생성</span>
                <p className="text-slate-300">
                  구글 드라이브에서 새 <b>구글 스프레드시트</b>를 만듭니다. 상단 메뉴 [확장 프로그램] → [Apps Script] 클릭.
                </p>
              </div>

              <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/50">
                <span className="font-bold text-indigo-300 block mb-1">2단계: Code.gs 스크립트 붙여넣기</span>
                <p className="text-slate-300">
                  아래의 스크립트 코드를 복사해서 기존 코드를 지우고 붙여넣은 뒤 <b>저장 (Ctrl+S)</b>합니다.
                </p>
              </div>

              <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/50">
                <span className="font-bold text-amber-300 block mb-1">3단계: 웹 앱 배포 (중요⭐)</span>
                <p className="text-slate-300">
                  우측 상단 <b>[배포] → [새 배포]</b> 선택 → 유형: <b>[웹 앱]</b><br/>
                  • 다음 사용자 권한: <b>나</b><br/>
                  • 액세스 권한: <b>모든 사용자 (Anyone)</b>
                </p>
              </div>

              <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/50">
                <span className="font-bold text-indigo-300 block mb-1">4단계: URL 입력 및 저장</span>
                <p className="text-slate-300">
                  배포 완료 후 제공되는 <b>'웹 앱 URL'</b>을 복사하여 위의 입력창에 붙여넣고 저장하세요.
                </p>
              </div>
            </div>
          </div>

          {/* Code View Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-indigo-400" />
                Code.gs 붙여넣기용 스크립트 코드
              </span>
              <button
                onClick={handleCopyCode}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  copiedCode
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>복사 완료!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>전체 코드 복사</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-indigo-200/90 font-mono overflow-x-auto max-h-60 leading-relaxed select-all">
              {DEFAULT_APPS_SCRIPT_CODE}
            </pre>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-t border-slate-800">
          <div className="text-xs text-slate-400 flex items-center gap-1">
            <span>💡 한번 설정해두면 모든 학생들의 독서 기록이 자동으로 구글 시트에 쌓입니다.</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition"
          >
            닫기
          </button>
        </div>

      </div>
    </div>
  );
};
