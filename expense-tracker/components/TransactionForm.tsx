
import React, { useState, FormEvent, useCallback, useEffect, useRef } from 'react';
import { TransactionType, TransactionCategory, Transaction } from '../types';
import type { TransactionFormProps } from '../types'; 

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const LightningBoltIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>
);

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L1.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.25 7.5l.813 2.846a4.5 4.5 0 01-3.09 3.09L12.154 15M18.25 7.5L15.407 9M18.25 7.5L21 5.25l-2.75 2.25z" />
  </svg>
);


interface QuickAddButtonProps {
  label: string;
  category: TransactionCategory; 
  onClick: (category: TransactionCategory, description: string) => void;
}

const QuickAddButton: React.FC<QuickAddButtonProps> = ({ label, category, onClick }) => (
  <button
    type="button"
    onClick={() => onClick(category, label)}
    className="flex-1 sm:flex-none text-xs sm:text-sm bg-secondary hover:bg-slate-200 text-slate-700 font-medium py-2 px-3 rounded-lg shadow-interactive hover:shadow-lifted transition-transform-shadow interactive-lift-button flex items-center justify-center space-x-1"
    title={`Quick add ${label}`}
  >
    <span>{label}</span>
  </button>
);


const TransactionForm: React.FC<TransactionFormProps> = ({ 
    onAddTransaction, 
    defaultType, 
    autoFocusAmount, 
    clearFormAfterAdd,
    categories,
    currencySymbol,
    fetchCategorySuggestion,
    suggestedCategory,
    isSuggestionLoading,
    applySuggestedCategory: appApplySuggestedCategory,
    transactions 
}) => {
  const [description, setDescription] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [type, setType] = useState<TransactionType>(defaultType);
  const [category, setCategory] = useState<TransactionCategory | string>(categories[0] || TransactionCategory.OTHER);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [tags, setTags] = useState<string>('');
  
  const amountInputRef = useRef<HTMLInputElement>(null);
  const descriptionInputRef = useRef<HTMLInputElement>(null);
  const debounceTimeoutRef = useRef<number | null>(null);
  const [suggestedAmount, setSuggestedAmount] = useState<number | null>(null);


  useEffect(() => {
    setType(defaultType);
  }, [defaultType]);

  useEffect(() => {
    if (categories.length > 0 && !categories.includes(category)) {
        setCategory(categories[0] || TransactionCategory.OTHER);
    } else if (categories.length === 0 && category !== TransactionCategory.OTHER) {
        setCategory(TransactionCategory.OTHER);
    }
  }, [categories, category]);

  const resetForm = useCallback(() => {
    if (clearFormAfterAdd) {
        setDescription('');
        setAmount('');
        setType(defaultType);
        setCategory(categories.length > 0 ? categories[0] : TransactionCategory.OTHER);
        setDate(new Date().toISOString().split('T')[0]);
        setTags('');
        setSuggestedAmount(null);
    }
  }, [clearFormAfterAdd, defaultType, categories]);
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    const success = onAddTransaction(description, numericAmount, type, category, date, tags);
    if (success) {
      resetForm();
      if (descriptionInputRef.current) descriptionInputRef.current.focus();
    }
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDescription = e.target.value;
    setDescription(newDescription);
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    debounceTimeoutRef.current = window.setTimeout(() => {
      if (newDescription.trim().length > 3) { 
        fetchCategorySuggestion(newDescription.trim());
      }
    }, 700);
  };
  
  const handleDescriptionBlur = () => {
    if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
    }
    if (description.trim().length > 3) {
        fetchCategorySuggestion(description.trim());
    }
  };

  const applyCatSuggestion = () => {
    if (suggestedCategory) {
      setCategory(suggestedCategory);
      appApplySuggestedCategory(); 
    }
  };

  const calculateAndSetSuggestedAmount = useCallback(() => {
    if (!description.trim() || !category) {
      setSuggestedAmount(null);
      return;
    }
    const similarTransactions = transactions.filter(
      (t) => t.category === category && t.description.toLowerCase().includes(description.trim().toLowerCase().substring(0,15)) 
    );

    if (similarTransactions.length > 0) {
      const amountCounts: { [key: number]: number } = {};
      similarTransactions.forEach((t) => {
        amountCounts[t.amount] = (amountCounts[t.amount] || 0) + 1;
      });
      const mostFrequentAmount = Object.entries(amountCounts).sort((a, b) => b[1] - a[1])[0];
      if (mostFrequentAmount) {
        setSuggestedAmount(parseFloat(mostFrequentAmount[0]));
      } else {
        setSuggestedAmount(null);
      }
    } else {
      setSuggestedAmount(null);
    }
  }, [description, category, transactions]);

  useEffect(() => {
    if (description.trim() && category) {
      calculateAndSetSuggestedAmount();
    } else {
      setSuggestedAmount(null);
    }
  }, [description, category, calculateAndSetSuggestedAmount]);

  const applyAmountSuggestion = () => {
    if (suggestedAmount !== null) {
      setAmount(suggestedAmount.toFixed(2));
    }
  };


  const handleQuickAdd = useCallback((quickCategory: TransactionCategory, quickDescription: string) => {
    setDescription(quickDescription);
    setCategory(quickCategory);
    setType(TransactionType.EXPENSE);
    if (autoFocusAmount && amountInputRef.current) {
      amountInputRef.current.focus();
    }
    fetchCategorySuggestion(quickDescription); 
  }, [autoFocusAmount, fetchCategorySuggestion]);

  const formInputClass = "w-full p-3 bg-card border border-card-border rounded-lg text-card-foreground shadow-input focus:ring-2 focus:ring-primary focus:border-primary transition-shadow";
  const formLabelClass = "block text-sm font-medium text-muted mb-1";
  
  return (
    <section className="p-6 bg-card rounded-xl shadow-card transition-transform-shadow interactive-lift">
      <div className="flex items-center space-x-2 mb-6">
        <PlusIcon className="h-6 w-6 text-primary" />
        <h2 className="text-xl sm:text-2xl font-semibold text-card-foreground">Add Transaction</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="type" className={formLabelClass}>Type</label>
            <select id="type" value={type} onChange={(e) => setType(e.target.value as TransactionType)} className={formInputClass} >
              <option value={TransactionType.EXPENSE}>Expense</option>
              <option value={TransactionType.INCOME}>Income</option>
            </select>
          </div>
          <div>
            <label htmlFor="amount" className={formLabelClass}>Amount ({currencySymbol})</label>
            <input ref={amountInputRef} type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className={formInputClass} min="0.01" step="0.01" required />
            {suggestedAmount !== null && (
              <button type="button" onClick={applyAmountSuggestion} className="mt-1.5 text-xs text-primary hover:underline">
                Commonly: {currencySymbol}{suggestedAmount.toFixed(2)} (Apply)
              </button>
            )}
          </div>
        </div>
        
        <div>
          <label htmlFor="description" className={formLabelClass}>Description</label>
          <input 
            ref={descriptionInputRef}
            type="text" id="description" value={description} 
            onChange={handleDescriptionChange} 
            onBlur={handleDescriptionBlur}
            placeholder="e.g., Lunch with colleagues, Monthly Salary" className={formInputClass} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          <div>
            <label htmlFor="category" className={formLabelClass}>Category</label>
            <select 
              id="category" 
              value={category} 
              onChange={(e) => setCategory(e.target.value as TransactionCategory | string)} 
              className={formInputClass} 
              required 
            >
              {categories.map(cat => (<option key={cat} value={cat}>{cat}</option>))}
              {categories.length === 0 && <option value={TransactionCategory.OTHER}>{TransactionCategory.OTHER}</option>}
            </select>
            {isSuggestionLoading && <p className="mt-1.5 text-xs text-muted flex items-center"><SparklesIcon className="w-3 h-3 mr-1 animate-pulse"/>Fetching suggestion...</p>}
            {suggestedCategory && !isSuggestionLoading && (
              <button type="button" onClick={applyCatSuggestion} className="mt-1.5 text-xs text-primary hover:underline flex items-center">
                 <SparklesIcon className="w-3 h-3 mr-1"/> Suggestion: {suggestedCategory} (Apply)
              </button>
            )}
          </div>
          <div>
            <label htmlFor="date" className={formLabelClass}>Date</label>
            <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className={formInputClass} required />
          </div>
        </div>

        <div>
          <label htmlFor="tags" className={formLabelClass}>Tags (Optional, comma-separated)</label>
          <input type="text" id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="e.g., work, food, projectX" className={formInputClass} />
        </div>

        <button type="submit" className="w-full bg-primary hover:bg-primary-focus text-primary-content font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:scale-[1.01] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-card focus:ring-primary" >
          + Add Transaction
        </button>
      </form>

      <div className="mt-6 pt-4 border-t border-card-border">
        <div className="flex items-center space-x-2 mb-3">
            <LightningBoltIcon className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-muted">Quick Add</h3>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3">
            <QuickAddButton label="Lunch" category={TransactionCategory.LUNCH} onClick={handleQuickAdd} />
            <QuickAddButton label="Fuel" category={TransactionCategory.FUEL} onClick={handleQuickAdd} />
            <QuickAddButton label="Groceries" category={TransactionCategory.GROCERIES} onClick={handleQuickAdd} />
            <QuickAddButton label="Bill" category={TransactionCategory.QUICK_BILL} onClick={handleQuickAdd} />
            <QuickAddButton label="Tea" category={TransactionCategory.TEA} onClick={handleQuickAdd} />
        </div>
      </div>
    </section>
  );
};

export default TransactionForm;