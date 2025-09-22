
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Transaction, TransactionType, TransactionCategory, WishlistItem, AppSettings, SettingsTab, AppBackupData, DateFormatOption, CustomCategory, ThemeOption } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header';
import OverallBalanceDisplay from './components/OverallBalanceDisplay';
import IncomeExpenseSummaryCards from './components/IncomeExpenseSummaryCards';
import MonthSummary from './components/MonthSummary';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import WishlistSection from './components/Wishlist/WishlistSection';
import AddWishlistItemModal from './components/Wishlist/AddWishlistItemModal';
import DashboardStats from './components/Dashboard/DashboardStats';
import SettingsModal from './components/SettingsModal/SettingsModal';
import ReportsModal from './components/ReportsModal/ReportsModal';
import ConfirmationDialog from './components/ConfirmationDialog'; 

const initialSettings: AppSettings = {
  profile: {
    avatar: undefined, 
    displayName: 'User',
    email: '', phone: '', dateOfBirth: '', location: '', bio: '',
    notificationPreference: 'none', socialLinks: { twitter: '', linkedin: '' }
  },
  general: {
    currencySymbol: 'Rs.', dateFormat: 'DD/MM/YYYY', transactionListDensity: 'normal',
    theme: 'light' as ThemeOption, valueAnimations: true, currencySymbolDisplayAlways: true,
    defaultTransactionType: TransactionType.EXPENSE, amountFieldFocus: true, clearFormAfterAdd: true,
    recurringTransactionSuggestion: false, gamification: { spendingRanksDisplay: true },
    defaultReportTimespan: 'allTime',
  },
  dashboard: {
    showRecentTransactions: { visible: true, itemCount: 5 },
    showTopExpenses: { visible: true, itemCount: 5 },
    showTopIncomeSource: { visible: true, itemCount: 3 },
    showAvgDailySpend: true, showSavingsGoal: true, showQuickStats: true, showWishlistSummary: true,
  },
  customCategories: [],
  budgetAlerts: { monthlyBudget: { amount: 0, warningThresholdPercent: 80 }, categorySpendingAlerts: [] },
  savingsGoal: { goalName: '', targetAmount: 0, startDate: '', enableTracking: false },
};

let ai: GoogleGenAI | null = null;
try {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  } else {
    console.warn("API_KEY environment variable not set. Smart features requiring Gemini API will be disabled.");
  }
} catch (e) {
  console.error("Failed to initialize GoogleGenAI:", e);
  ai = null; 
}


const App: React.FC = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('pro-transactions', []);
  const [wishlistItems, setWishlistItems] = useLocalStorage<WishlistItem[]>('pro-wishlist-items', []);
  const [settings, setSettings] = useLocalStorage<AppSettings>('pro-app-settings', initialSettings);
  
  const [error, setError] = useState<string | null>(null);
  const [showAddWishlistModal, setShowAddWishlistModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [activeSettingsTab, setActiveSettingsTab] = useState<SettingsTab>(SettingsTab.PROFILE);

  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  const [confirmationAction, setConfirmationAction] = useState<(() => void) | null>(null);
  const [confirmationMessage, setConfirmationMessage] = useState('');

  const [suggestedCategory, setSuggestedCategory] = useState<string | null>(null);
  const [isSuggestionLoading, setIsSuggestionLoading] = useState(false);


  const allCategories = useMemo(() => {
    const baseCategories = Object.values(TransactionCategory);
    const customCategoryNames = settings.customCategories.map(c => c.name);
    return [...baseCategories, ...customCategoryNames].sort((a,b) => a.localeCompare(b));
  }, [settings.customCategories]);

  const fetchCategorySuggestion = useCallback(async (description: string) => {
    if (!ai || !description.trim()) {
      setSuggestedCategory(null);
      return;
    }
    setIsSuggestionLoading(true);
    setSuggestedCategory(null);
    try {
      const prompt = `Given the transaction description: "${description}" and the available categories: [${allCategories.join(', ')}], suggest the most appropriate category. If unsure, or if it doesn't fit well, respond with "Other". Respond with only the category name.`;
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-preview-04-17', 
        contents: prompt,
      });
      const suggested = response.text.trim();
      if (allCategories.includes(suggested as TransactionCategory) || settings.customCategories.find(c => c.name === suggested) || suggested === TransactionCategory.OTHER) {
        setSuggestedCategory(suggested);
      } else {
        setSuggestedCategory(TransactionCategory.OTHER); 
      }
    } catch (e) {
      console.error("Error fetching category suggestion:", e);
      setSuggestedCategory(null);
    } finally {
      setIsSuggestionLoading(false);
    }
  }, [allCategories, settings.customCategories]);

  const applySuggestedCategory = useCallback(() => {
  }, []); 


  const formatDate = useCallback((dateString: string, format: DateFormatOption = settings.general.dateFormat) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid Date"; 
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    switch (format) {
      case 'MM/DD/YYYY': return `${month}/${day}/${year}`;
      case 'YYYY-MM-DD': return `${year}-${month}-${day}`;
      case 'DD/MM/YYYY':
      default: return `${day}/${month}/${year}`;
    }
  }, [settings.general.dateFormat]);


  const addTransaction = useCallback((
    description: string,
    amount: number,
    type: TransactionType,
    category: TransactionCategory | string,
    date: string, 
    tagsInput: string 
  ) => {
    if (!description.trim()) { setError("Description cannot be empty."); return false; }
    if (amount <= 0) { setError("Amount must be greater than zero."); return false; }
    if (!category) { setError("Please select a category."); return false; }
    if (!date) { setError("Please select a date."); return false; }

    setError(null);
    const tags = tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
    const transactionDate = new Date(date); 
    
    const now = new Date();
    transactionDate.setHours(now.getHours(), now.getMinutes(), now.getSeconds());


    const newTransaction: Transaction = {
      id: crypto.randomUUID(), description, amount, type, category,
      date: transactionDate.toISOString(),
      tags: tags.length > 0 ? tags : undefined,
    };
    setTransactions(prev => [newTransaction, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setSuggestedCategory(null); 
    return true;
  }, [setTransactions]);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, [setTransactions]);

  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    let income = 0; let expenses = 0;
    transactions.forEach(t => {
      if (t.type === TransactionType.INCOME) income += t.amount;
      else expenses += t.amount;
    });
    return { totalIncome: income, totalExpenses: expenses, balance: income - expenses };
  }, [transactions]);

  const monthlyIncome = totalIncome; 
  const monthlyExpenses = totalExpenses; 
  const monthlyNet = balance; 
  const incomeExpenseRatio = totalExpenses > 0 ? (totalIncome / totalExpenses).toFixed(2) : "N/A";

  const handleAddWishlistItem = useCallback((name: string, targetPrice: number, imageUrl?: string) => {
    if (!name.trim() || targetPrice <= 0) { alert("Item name and valid target price are required."); return; }
    const newItem: WishlistItem = {
      id: crypto.randomUUID(), name, targetPrice, imageUrl,
      dateAdded: new Date().toISOString(),
    };
    setWishlistItems(prev => [newItem, ...prev].sort((a,b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()));
    setShowAddWishlistModal(false);
  }, [setWishlistItems]);

  const handleDeleteWishlistItem = useCallback((id: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
  }, [setWishlistItems]);

  const handleSaveSettings = useCallback((newSettings: AppSettings) => {
    setSettings(newSettings);
    setShowSettingsModal(false);
  }, [setSettings]);

  const performBackup = () => {
    const backupData: AppBackupData = { transactions, wishlistItems, settings };
    const jsonString = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `expense-tracker-pro-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
  };

  const performRestore = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonString = event.target?.result as string;
        const backupData = JSON.parse(jsonString) as AppBackupData;
        if (backupData.transactions && backupData.wishlistItems && backupData.settings) {
          setTransactions(backupData.transactions);
          setWishlistItems(backupData.wishlistItems);
          setSettings(backupData.settings);
          alert('Data restored successfully!');
        } else {
          alert('Invalid backup file format.');
        }
      } catch (e) {
        console.error("Restore error:", e);
        alert('Failed to restore data. The file might be corrupted or not a valid backup.');
      }
    };
    reader.readAsText(file);
  };
  
  const confirmAction = (message: string, action: () => void) => {
    setConfirmationMessage(message);
    setConfirmationAction(() => action); 
    setShowConfirmationDialog(true);
  };

  const handleConfirm = () => {
    if (confirmationAction) {
      confirmationAction();
    }
    setShowConfirmationDialog(false);
    setConfirmationAction(null);
  };

  const handleCancelConfirm = () => {
    setShowConfirmationDialog(false);
    setConfirmationAction(null);
  };

  const clearWishlist = () => {
    confirmAction("Are you sure you want to clear all wishlist items? This cannot be undone.", () => {
      setWishlistItems([]);
      alert('Wishlist cleared.');
    });
  };
  
  const resetSettingsToDefault = () => {
     confirmAction("Are you sure you want to reset all settings to their default values? This cannot be undone.", () => {
      setSettings(initialSettings);
      alert('Settings reset to default.');
    });
  };

  const clearAllData = () => {
    confirmAction("ARE YOU SURE you want to clear ALL data (transactions, wishlist, and settings)? This is a full reset and cannot be undone.", () => {
      setTransactions([]);
      setWishlistItems([]);
      setSettings(initialSettings);
      alert('All application data has been cleared.');
    });
  };

  const uniqueTags = useMemo(() => {
    const allTags = transactions.flatMap(t => t.tags || []);
    return Array.from(new Set(allTags)).sort();
  }, [transactions]);

  const addCustomCategory = (name: string): boolean => {
    const trimmedName = name.trim();
    if (!trimmedName) {
        alert("Category name cannot be empty.");
        return false;
    }
    
    const existingPredefined = Object.values(TransactionCategory).some(c => c.toLowerCase() === trimmedName.toLowerCase());
    const existingCustom = settings.customCategories.find(c => c.name.toLowerCase() === trimmedName.toLowerCase());

    if (existingPredefined || existingCustom) {
        alert("Category name already exists.");
        return false;
    }

    const newCategory: CustomCategory = { id: crypto.randomUUID(), name: trimmedName };
    setSettings(prevSettings => ({
        ...prevSettings,
        customCategories: [...prevSettings.customCategories, newCategory]
    }));
    return true;
  };

  const deleteCustomCategory = (id: string) => {
     confirmAction("Are you sure you want to delete this custom category? Transactions using it will retain the category name as plain text.", () => {
        setSettings(prevSettings => ({
            ...prevSettings,
            customCategories: prevSettings.customCategories.filter(c => c.id !== id)
        }));
    });
  };
  

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.general.theme);
  }, [settings.general.theme]);

  return (
    <div className="min-h-screen bg-base-100 text-base-content py-6 sm:py-8 px-4">
      <div className="container mx-auto max-w-3xl space-y-6 sm:space-y-8">
        <Header 
          displayName={settings.profile.displayName}
          avatarUrl={settings.profile.avatar}
          onWishlistClick={() => document.getElementById('wishlist-section')?.scrollIntoView({ behavior: 'smooth' })}
          onReportsClick={() => setShowReportsModal(true)}
          onSettingsClick={() => setShowSettingsModal(true)}
        />

        {error && (
          <div role="alert" className="bg-red-100 border-l-4 border-danger text-red-700 p-4 rounded-md shadow-md flex justify-between items-center">
            <div><p className="font-bold">Error</p><p>{error}</p></div>
            <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700" aria-label="Dismiss error">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        )}

        <OverallBalanceDisplay 
            balance={balance} 
            currencySymbol={settings.general.currencySymbol} 
            rankEnabled={settings.general.gamification.spendingRanksDisplay}
        />
        <IncomeExpenseSummaryCards income={totalIncome} expenses={totalExpenses} currencySymbol={settings.general.currencySymbol} />
        <MonthSummary
          monthlyIncome={monthlyIncome} monthlyExpenses={monthlyExpenses} monthlyNet={monthlyNet}
          incomeExpenseRatio={incomeExpenseRatio.toString()} currencySymbol={settings.general.currencySymbol}
        />
        <TransactionForm 
            onAddTransaction={addTransaction} 
            defaultType={settings.general.defaultTransactionType}
            autoFocusAmount={settings.general.amountFieldFocus}
            clearFormAfterAdd={settings.general.clearFormAfterAdd}
            categories={allCategories}
            currencySymbol={settings.general.currencySymbol}
            fetchCategorySuggestion={fetchCategorySuggestion}
            suggestedCategory={suggestedCategory}
            isSuggestionLoading={isSuggestionLoading}
            applySuggestedCategory={() => {
              if (suggestedCategory) {
              }
            }}
            transactions={transactions}
        />
        
        <WishlistSection 
          items={wishlistItems} 
          onOpenAddModal={() => setShowAddWishlistModal(true)}
          onDeleteItem={handleDeleteWishlistItem}
          currencySymbol={settings.general.currencySymbol}
        />
        {showAddWishlistModal && (
          <AddWishlistItemModal 
            isOpen={showAddWishlistModal}
            onClose={() => setShowAddWishlistModal(false)}
            onAddItem={handleAddWishlistItem}
            currencySymbol={settings.general.currencySymbol}
          />
        )}

        <DashboardStats 
            transactions={transactions} 
            wishlistCount={wishlistItems.length}
            settings={settings.dashboard}
            currencySymbol={settings.general.currencySymbol}
        />
        
        <TransactionList 
            transactions={transactions} 
            onDeleteTransaction={deleteTransaction} 
            currencySymbol={settings.general.currencySymbol}
            dateFormat={settings.general.dateFormat}
            formatDateFn={formatDate}
            density={settings.general.transactionListDensity}
            alwaysShowCurrencySymbol={settings.general.currencySymbolDisplayAlways}
        />
        
        {showSettingsModal && (
          <SettingsModal
            isOpen={showSettingsModal}
            onClose={() => setShowSettingsModal(false)}
            currentSettings={settings}
            onSaveSettings={handleSaveSettings}
            activeTab={activeSettingsTab}
            setActiveTab={setActiveSettingsTab}
            onBackup={performBackup}
            onRestore={performRestore}
            onClearWishlist={clearWishlist}
            onResetSettings={resetSettingsToDefault}
            onClearAllData={clearAllData}
            uniqueTags={uniqueTags}
            onAddCustomCategory={addCustomCategory}
            onDeleteCustomCategory={deleteCustomCategory}
            allCategories={allCategories}
          />
        )}

        {showReportsModal && (
          <ReportsModal
            isOpen={showReportsModal}
            onClose={() => setShowReportsModal(false)}
            reportTimeSpan={settings.general.defaultReportTimespan}
          />
        )}

        {showConfirmationDialog && (
          <ConfirmationDialog
            isOpen={showConfirmationDialog}
            message={confirmationMessage}
            onConfirm={handleConfirm}
            onCancel={handleCancelConfirm}
          />
        )}
        
        <footer className="text-center mt-10 text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} Expense Tracker Pro. Track Wisely. Design Inspired.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;