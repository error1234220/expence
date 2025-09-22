
import React from 'react';
import type { OverallBalanceDisplayProps } from '../types'; 

const OverallBalanceDisplay: React.FC<OverallBalanceDisplayProps> = ({ balance, currencySymbol, rankEnabled }) => {
  const balanceColor = balance >= 0 ? 'text-success' : 'text-danger';
  
  const rank = balance > 100000 ? "Budget Master" : balance > 50000 ? "Budget Pro" : balance > 10000 ? "Budget Regular" : balance > 0 ? "Budget Novice" : "Budget Beginner";

  return (
    <section className="bg-card p-6 rounded-xl shadow-card text-center transition-transform-shadow interactive-lift">
      <h2 className="text-sm font-medium text-muted uppercase tracking-wider mb-1">Overall Balance</h2>
      <p className={`text-4xl sm:text-5xl font-bold ${balanceColor} mb-1`}>
        {currencySymbol} {balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      {rankEnabled && <p className="text-xs text-muted">(Rank: {rank})</p>}
    </section>
  );
};

export default OverallBalanceDisplay;