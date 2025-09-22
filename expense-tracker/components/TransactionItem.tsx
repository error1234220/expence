
import React from 'react';
import { Transaction, TransactionType, DateFormatOption, TransactionListDensity } from '../types';
import type { TransactionItemProps } from '../types';

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.56 0c1.153 0 2.24.032 3.287.094M5.25 6H9m11.968-3.21c.08.017.158.034.234.052M5.25 6h3.866a1.125 1.125 0 0 1 1.124.948l.136 1.707M5.25 6H16.5" />
    </svg>
);

const TransactionItem: React.FC<TransactionItemProps> = ({ 
    transaction, 
    onDeleteTransaction, 
    currencySymbol, 
    dateFormat,
    formatDateFn,
    density = 'normal',
    alwaysShowCurrencySymbol
}) => {
  const isIncome = transaction.type === TransactionType.INCOME;
  const amountColor = isIncome ? 'text-success' : 'text-danger';
  const borderColor = isIncome ? 'border-success/70' : 'border-danger/70';
  
  const formattedDate = formatDateFn(transaction.date, dateFormat);

  const formatTime = (dateString: string) => {
     const date = new Date(dateString);
     return date.toLocaleTimeString('en-US', { 
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
     });
  };

  const densityStyles = {
    compact: {
      padding: 'p-2.5',
      descriptionText: 'text-sm',
      metaText: 'text-xs',
      amountText: 'text-md',
      tagPadding: 'px-1.5 py-0.5',
      tagText: 'text-xs',
      iconSize: 'w-4 h-4'
    },
    normal: {
      padding: 'p-3 sm:p-4',
      descriptionText: 'text-md',
      metaText: 'text-xs sm:text-sm',
      amountText: 'text-lg sm:text-xl',
      tagPadding: 'px-2 py-0.5',
      tagText: 'text-xs',
      iconSize: 'w-5 h-5'
    },
    comfortable: {
      padding: 'p-4 sm:p-5',
      descriptionText: 'text-lg',
      metaText: 'text-sm',
      amountText: 'text-xl sm:text-2xl',
      tagPadding: 'px-2.5 py-1',
      tagText: 'text-sm',
      iconSize: 'w-5 h-5'
    }
  };
  const styles = densityStyles[density];

  return (
    <li 
      className={`${styles.padding} bg-secondary/50 rounded-lg shadow-sm border-l-4 ${borderColor} hover:bg-secondary transition-colors duration-200 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0`}
    >
      <div className="flex-grow">
        <div className="flex items-center justify-between sm:justify-start">
            <p className={`font-semibold text-card-foreground ${styles.descriptionText}`}>{transaction.description}</p>
            {transaction.category && (
              <span className={`ml-2 sm:hidden ${styles.tagText} bg-primary/10 text-primary ${styles.tagPadding} rounded-full`}>{transaction.category}</span>
            )}
        </div>
        <div className={`flex items-center space-x-2 ${styles.metaText} text-muted`}>
            <span>{formattedDate}</span>
            <span className="text-slate-400">&bull;</span>
            <span>{formatTime(transaction.date)}</span>
            {transaction.category && (
              <span className={`hidden sm:inline ${styles.tagText} bg-primary/10 text-primary ${styles.tagPadding} rounded-full`}>{transaction.category}</span>
            )}
        </div>
        {transaction.tags && transaction.tags.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {transaction.tags.map(tag => (
              <span key={tag} className={`${styles.tagText} bg-muted/20 text-muted ${styles.tagPadding} rounded-full`}>#{tag}</span>
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between sm:justify-end sm:space-x-2 md:space-x-4 mt-2 sm:mt-0">
        <span className={`${styles.amountText} font-bold ${amountColor}`}>
          {isIncome ? '+' : '-'}{alwaysShowCurrencySymbol ? currencySymbol : ''}{transaction.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
        <button
          onClick={() => onDeleteTransaction(transaction.id)}
          className="text-muted hover:text-danger p-1.5 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-danger/50"
          aria-label="Delete transaction"
        >
          <TrashIcon className={styles.iconSize} />
        </button>
      </div>
    </li>
  );
};

export default TransactionItem;