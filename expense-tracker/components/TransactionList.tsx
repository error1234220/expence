
import React from 'react';
import { Transaction, DateFormatOption, TransactionListDensity } from '../types';
import TransactionItem from './TransactionItem';
import type { TransactionListProps } from '../types';


const TransactionList: React.FC<TransactionListProps> = ({ 
    transactions, 
    onDeleteTransaction, 
    currencySymbol, 
    dateFormat,
    formatDateFn,
    density = 'normal',
    alwaysShowCurrencySymbol
}) => {
  if (transactions.length === 0) {
    return (
      <section className="p-6 bg-card rounded-xl shadow-card transition-transform-shadow interactive-lift">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-card-foreground text-center">Recent Transactions</h2>
        <p className="text-muted text-center">No transactions yet. Add one above to get started!</p>
      </section>
    );
  }
  
  const listSpacing = {
    compact: 'space-y-2',
    normal: 'space-y-3 sm:space-y-4',
    comfortable: 'space-y-4 sm:space-y-5'
  };

  return (
    <section className="p-4 sm:p-6 bg-card rounded-xl shadow-card transition-transform-shadow interactive-lift">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-card-foreground text-center">Recent Transactions</h2>
      <ul className={`${listSpacing[density]}`}>
        {transactions.map(transaction => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            onDeleteTransaction={onDeleteTransaction}
            currencySymbol={currencySymbol}
            dateFormat={dateFormat}
            formatDateFn={formatDateFn}
            density={density}
            alwaysShowCurrencySymbol={alwaysShowCurrencySymbol}
          />
        ))}
      </ul>
    </section>
  );
};

export default TransactionList;