
import React from 'react';

interface MonthSummaryProps {
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyNet: number;
  incomeExpenseRatio: string;
  currencySymbol: string;
}

const CalendarDaysIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-3.75h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
    </svg>
);


const MonthSummaryItem: React.FC<{ label: string; value: string; valueColor?: string, currencySymbol: string }> = 
    ({ label, value, valueColor = "text-card-foreground", currencySymbol }) => (
  <div className="text-center sm:text-left">
    <p className="text-xs text-muted uppercase tracking-wide">{label}</p>
    <p className={`text-lg sm:text-xl font-semibold ${valueColor}`}>{currencySymbol} {value}</p>
  </div>
);

const MonthSummary: React.FC<MonthSummaryProps> = ({
  monthlyIncome,
  monthlyExpenses,
  monthlyNet,
  incomeExpenseRatio,
  currencySymbol,
}) => {
  return (
    <section className="p-6 bg-gradient-to-br from-sky-100 to-blue-100 rounded-xl shadow-card transition-transform-shadow interactive-lift">
      <div className="flex items-center space-x-2 mb-5">
        <CalendarDaysIcon className="h-6 w-6 text-primary" />
        <h2 className="text-xl sm:text-2xl font-semibold text-primary">Month Summary</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
        <MonthSummaryItem label="Monthly Income" value={monthlyIncome.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} valueColor="text-success" currencySymbol={currencySymbol} />
        <MonthSummaryItem label="Monthly Expense" value={monthlyExpenses.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} valueColor="text-danger" currencySymbol={currencySymbol} />
        <MonthSummaryItem label="Monthly Net" value={monthlyNet.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} valueColor={monthlyNet >=0 ? 'text-sky-600' : 'text-rose-600'} currencySymbol={currencySymbol}/>
        <div>
            <p className="text-xs text-muted uppercase tracking-wide text-center sm:text-left">Income/Expense Ratio</p>
            <p className="text-lg sm:text-xl font-semibold text-card-foreground text-center sm:text-left">{incomeExpenseRatio}</p>
        </div>
      </div>
      <div className="text-center sm:text-left space-y-1">
        <p className="text-xs text-muted">(Current data reflects all-time totals)</p>
        <p className="text-xs text-muted">(Forecast: Need historical data for accurate forecasting)</p>
      </div>
    </section>
  );
};

export default MonthSummary;