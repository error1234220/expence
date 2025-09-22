
import React from 'react';

interface IncomeExpenseSummaryCardsProps {
  income: number;
  expenses: number;
  currencySymbol: string;
}

const SummaryCard: React.FC<{ title: string; amount: number; colorClass: string; icon: React.ReactNode, currencySymbol: string }> = 
    ({ title, amount, colorClass, icon, currencySymbol }) => (
  <div className={`p-5 rounded-xl shadow-card transition-transform-shadow interactive-lift ${colorClass} text-primary-foreground`}>
    <div className="flex items-center justify-between mb-1">
      <h3 className="text-sm font-medium uppercase tracking-wider">{title}</h3>
      <div className="w-6 h-6">{icon}</div>
    </div>
    <p className="text-2xl sm:text-3xl font-bold">
      {currencySymbol} {amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </p>
  </div>
);

const ArrowUpCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m15 11.25-3-3m0 0-3 3m3-3v7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const ArrowDownCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);


const IncomeExpenseSummaryCards: React.FC<IncomeExpenseSummaryCardsProps> = ({ income, expenses, currencySymbol }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
      <SummaryCard 
        title="Total Income" 
        amount={income} 
        colorClass="bg-gradient-to-br from-green-500 to-emerald-600" 
        icon={<ArrowUpCircleIcon className="w-full h-full opacity-80"/>}
        currencySymbol={currencySymbol}
      />
      <SummaryCard 
        title="Total Expense" 
        amount={expenses} 
        colorClass="bg-gradient-to-br from-red-500 to-rose-600"
        icon={<ArrowDownCircleIcon className="w-full h-full opacity-80"/>}
        currencySymbol={currencySymbol}
      />
    </section>
  );
};

export default IncomeExpenseSummaryCards;