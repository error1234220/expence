
import React, { useRef } from 'react';

interface DataSettingsTabProps {
  onBackup: () => void;
  onRestore: (file: File) => void;
  onClearWishlist: () => void;
  onResetSettings: () => void;
  onClearAllData: () => void;
}

const ArrowDownTrayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);
const ArrowUpTrayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
  </svg>
);
const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.56 0c1.153 0 2.24.032 3.287.094M5.25 6H9m11.968-3.21c.08.017.158.034.234.052M5.25 6h3.866a1.125 1.125 0 0 1 1.124.948l.136 1.707M5.25 6H16.5" />
  </svg>
);


const DataSettingsTab: React.FC<DataSettingsTabProps> = ({ 
    onBackup, onRestore, onClearWishlist, onResetSettings, onClearAllData 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleRestoreClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onRestore(file);
      if(fileInputRef.current) fileInputRef.current.value = ""; 
    }
  };

  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-lg font-medium leading-6 text-slate-900">Backup & Restore</h3>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={onBackup}
            className="w-full flex items-center justify-center px-4 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
            Backup All Data (JSON)
          </button>
          <button
            onClick={handleRestoreClick}
            className="w-full flex items-center justify-center px-4 py-3 bg-amber-500 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
          >
            <ArrowUpTrayIcon className="w-5 h-5 mr-2" />
            Restore All Data (JSON)
          </button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".json" className="hidden" />
        </div>
        <p className="text-xs text-slate-500 mt-2">Restore overwrites existing data. Use with caution.</p>
      </section>

      <section className="border-t border-slate-200 pt-6">
        <h3 className="text-lg font-medium leading-6 text-slate-900">Selective Export (Placeholders)</h3>
        <p className="text-xs text-slate-500 mt-1 mb-3 italic">This functionality is not yet implemented.</p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
           <button disabled className="w-full px-4 py-2 bg-slate-200 text-slate-500 text-sm font-medium rounded-lg cursor-not-allowed">Export Settings Only</button>
           <button disabled className="w-full px-4 py-2 bg-slate-200 text-slate-500 text-sm font-medium rounded-lg cursor-not-allowed">Export Wishlist Only</button>
        </div>
      </section>

      <section className="border-t border-slate-200 pt-6">
        <h3 className="text-lg font-medium leading-6 text-slate-900">Clear Data Sections</h3>
        <p className="text-xs text-slate-500 mt-1">Use with caution. These actions cannot be undone.</p>
        <div className="mt-4 space-y-3">
          <button
            onClick={onClearWishlist}
            className="w-full flex items-center justify-center px-4 py-2.5 bg-white border border-red-500 text-red-500 text-sm font-medium rounded-lg shadow-sm hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-red-500"
          >
            <TrashIcon className="w-5 h-5 mr-2" /> Clear Wishlist Only
          </button>
          <button
            onClick={onResetSettings}
            className="w-full flex items-center justify-center px-4 py-2.5 bg-white border border-orange-500 text-orange-500 text-sm font-medium rounded-lg shadow-sm hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>
            Reset Settings to Default
          </button>
          <button
            onClick={onClearAllData}
            className="w-full flex items-center justify-center px-4 py-2.5 bg-red-600 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-red-600"
          >
            <TrashIcon className="w-5 h-5 mr-2" /> Clear ALL Data (Full Reset)
          </button>
        </div>
      </section>
    </div>
  );
};

export default DataSettingsTab;