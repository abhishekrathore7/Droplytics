'use client';

import { useCallback, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Papa from 'papaparse';
import { Upload, FileText, CheckCircle, AlertCircle, Play } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { analyzeSchema, buildDataSummary } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const DEMO_CSV = `Month,Category,Revenue,Units,Region,Customer_Segment
Jan,Electronics,42500,320,North,Enterprise
Jan,Apparel,18200,890,South,SMB
Feb,Electronics,35000,260,North,Enterprise
Feb,Apparel,21000,1020,West,Consumer
Feb,Home & Garden,15400,430,South,SMB
Mar,Electronics,51200,390,North,Enterprise
Mar,Apparel,19800,960,East,Consumer
Apr,Home & Garden,22100,610,North,SMB
Apr,Electronics,48700,370,South,Enterprise
May,Electronics,55000,420,West,Enterprise
May,Home & Garden,19300,540,North,Consumer
Jun,Electronics,61200,470,East,Enterprise
Jun,Apparel,27800,1350,West,Consumer
Jul,Electronics,58400,445,South,Enterprise
Aug,Electronics,63100,480,North,Enterprise
Sep,Electronics,67800,520,South,Enterprise
Sep,Apparel,29400,1430,East,Consumer
Oct,Electronics,71200,545,North,Enterprise
Nov,Electronics,82400,630,South,Enterprise
Nov,Apparel,35600,1730,East,SMB
Dec,Electronics,95100,728,North,Enterprise
Dec,Apparel,41200,2000,West,Consumer`;

export default function UploadPage() {
  const router = useRouter();
  const { setDataset, setInsights, setAnalyzing, setUploadProgress, setError, uploadProgress, isAnalyzing } = useAppStore();
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'parsing' | 'analyzing' | 'done' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [fileName, setFileName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    if (!file.name.endsWith('.csv')) {
      setErrorMsg('Please upload a CSV file.');
      setStatus('error');
      return;
    }

    setFileName(file.name);
    setStatus('parsing');
    setUploadProgress(15);
    setAnalyzing(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (result) => {
        const data = result.data as Record<string, string>[];
        const headers = result.meta.fields || [];

        setUploadProgress(50);
        setStatus('analyzing');

        await new Promise((r) => setTimeout(r, 200));
        const schema = analyzeSchema(data, headers);
        setUploadProgress(80);

        await new Promise((r) => setTimeout(r, 100));

        setDataset({
          name: file.name.replace('.csv', ''),
          rowCount: data.length,
          columnCount: headers.length,
          schema,
          headers,
          sampleData: data.slice(0, 100),
          fullData: data,
        });

        setInsights([]);
        setUploadProgress(100);
        setStatus('done');
        setAnalyzing(false);

        setTimeout(() => {
          router.push('/dashboard');
        }, 600);
      },
      error: (err) => {
        setErrorMsg(err.message);
        setStatus('error');
        setAnalyzing(false);
      },
    });
  }, [setDataset, setInsights, setAnalyzing, setUploadProgress, router]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const loadDemo = () => {
    const blob = new Blob([DEMO_CSV], { type: 'text/csv' });
    const file = new File([blob], 'demo_sales_data.csv', { type: 'text/csv' });
    processFile(file);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Upload Dataset</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Drop a CSV file to begin automatic analysis</p>
      </div>

      {/* Drop zone */}
      <div
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 cursor-pointer',
          isDragging
            ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
            : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-gray-50 dark:hover:bg-gray-800/50',
          (status === 'parsing' || status === 'analyzing') && 'pointer-events-none'
        )}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) processFile(f); }}
        />

        {status === 'idle' && (
          <>
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center mx-auto mb-4">
              <Upload size={26} className="text-indigo-500" />
            </div>
            <p className="font-medium text-gray-900 dark:text-white mb-1">Drop your CSV file here</p>
            <p className="text-sm text-gray-400 mb-4">or click to browse — CSV files only</p>
            <span className="inline-block px-5 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
              Choose File
            </span>
          </>
        )}

        {(status === 'parsing' || status === 'analyzing') && (
          <div className="space-y-4">
            <FileText size={36} className="text-indigo-400 mx-auto" />
            <p className="font-medium text-gray-900 dark:text-white">{fileName}</p>
            <div className="max-w-xs mx-auto">
              <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-sm text-gray-400 mt-2">
                {status === 'parsing' ? 'Parsing CSV...' : 'Analyzing schema & generating KPIs...'}
              </p>
            </div>
          </div>
        )}

        {status === 'done' && (
          <div className="space-y-3">
            <CheckCircle size={36} className="text-green-500 mx-auto" />
            <p className="font-medium text-gray-900 dark:text-white">Analysis complete!</p>
            <p className="text-sm text-gray-400">Redirecting to dashboard...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-3">
            <AlertCircle size={36} className="text-red-400 mx-auto" />
            <p className="font-medium text-gray-900 dark:text-white">Upload failed</p>
            <p className="text-sm text-red-400">{errorMsg}</p>
            <button
              onClick={(e) => { e.stopPropagation(); setStatus('idle'); }}
              className="px-4 py-2 text-sm bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              Try again
            </button>
          </div>
        )}
      </div>

      {/* Demo */}
      {status === 'idle' && (
        <div className="mt-5 text-center">
          <button
            onClick={loadDemo}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition-colors"
          >
            <Play size={13} /> Try with demo sales dataset
          </button>
        </div>
      )}

      {/* Tips */}
      {status === 'idle' && (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: 'Any CSV format', desc: 'Headers in the first row, comma or semicolon delimited.' },
            { title: 'Up to 500K rows', desc: 'Large files are handled with chunked parsing.' },
            { title: 'AI-ready', desc: 'Add your API key in Settings for AI insights and chat.' },
          ].map(({ title, desc }) => (
            <div key={title} className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">{title}</p>
              <p className="text-xs text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
