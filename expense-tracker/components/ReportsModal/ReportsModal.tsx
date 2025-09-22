
import React from 'react';

const XMarkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ChartBarSquareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
</svg>
);


interface ReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportTimeSpan: string; 
}

const ReportsModal: React.FC<ReportsModalProps> = ({ isOpen, onClose, reportTimeSpan }) => {
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-300 ease-out"
        role="dialog" aria-modal="true" aria-labelledby="reports-modal-title"
    >
      <div className="bg-card rounded-xl shadow-modal w-full max-w-3xl h-[80vh] flex flex-col overflow-hidden transform transition-all duration-300 ease-out scale-100 opacity-100">
        <header className="p-4 sm:p-5 border-b border-secondary flex items-center justify-between shrink-0">
          <h2 id="reports-modal-title" className="text-xl sm:text-2xl font-semibold text-card-foreground flex items-center">
            <ChartBarSquareIcon className="w-7 h-7 text-primary mr-2.5" />
            Reports & Analysis
          </h2>
          <button onClick={onClose} className="text-muted hover:text-card-foreground p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Close reports">
            <XMarkIcon className="w-7 h-7" />
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
          <section>
            <h3 className="text-lg font-semibold text-card-foreground mb-1">Spending & Income Trend</h3>
            <p className="text-xs text-muted mb-3">(Timespan based on settings: {reportTimeSpan})</p>
            <div className="h-64 bg-secondary rounded-lg flex items-center justify-center">
              <p className="text-muted">Generating trend chart...</p>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-card-foreground mb-3">Basic Spending Patterns</h3>
            <div className="h-48 bg-secondary rounded-lg flex items-center justify-center">
              <p className="text-muted">Analyzing spending patterns...</p>
            </div>
          </section>
          
          
        </main>

        <footer className="p-4 border-t border-secondary flex justify-end space-x-3 shrink-0 bg-secondary/40">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
};

export default ReportsModal;