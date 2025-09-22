
export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export enum TransactionCategory {
  FOOD = 'Food',
  LUNCH = 'Lunch', 
  FUEL = 'Fuel', 
  GROCERIES = 'Groceries', 
  BILLS = 'Bills', 
  QUICK_BILL = 'Quick Bill', 
  TEA = 'Tea', 
  TRANSPORT = 'Transport',
  SALARY = 'Salary',
  ENTERTAINMENT = 'Entertainment',
  SHOPPING = 'Shopping',
  HEALTH = 'Health',
  EDUCATION = 'Education',
  GIFTS = 'Gifts',
  TRAVEL = 'Travel',
  SAVINGS = 'Savings',
  INVESTMENTS = 'Investments',
  OTHER = 'Other',
}

export interface Transaction {
  id: string;
  description: string;
  amount: number; 
  type: TransactionType;
  date: string; 
  category: TransactionCategory | string; 
  tags?: string[]; 
}

export interface WishlistItem {
  id: string;
  name: string;
  targetPrice: number;
  imageUrl?: string; 
  dateAdded: string; 
}


export interface CustomCategory {
  id: string;
  name: string;
}

export enum SettingsTab {
  PROFILE = 'Profile',
  GENERAL = 'General',
  DASHBOARD = 'Dashboard',
  CATEGORIES = 'Categories',
  TAGS = 'Tags',
  BUDGET_ALERTS = 'Budget/Alerts',
  SAVINGS_GOAL = 'Savings Goal',
  DATA = 'Data',
}

export interface ProfileSettings {
  avatar?: string; 
  displayName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  location: string;
  bio: string;
  notificationPreference: 'none' | 'email' | 'app'; 
  socialLinks: {
    twitter: string;
    linkedin: string;
  };
}

export type DateFormatOption = 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY-MM-DD';
export type ThemeOption = 'light' | 'dark' | 'oceanic' | 'sunset' | 'minty' | 'rosegold' | 'system';
export type TransactionListDensity = 'compact' | 'normal' | 'comfortable';

export interface GeneralSettings {
  currencySymbol: string;
  dateFormat: DateFormatOption;
  transactionListDensity: TransactionListDensity;
  theme: ThemeOption;
  valueAnimations: boolean;
  currencySymbolDisplayAlways: boolean; 
  defaultTransactionType: TransactionType;
  amountFieldFocus: boolean;
  clearFormAfterAdd: boolean;
  recurringTransactionSuggestion: boolean;
  gamification: {
    spendingRanksDisplay: boolean;
  };
  defaultReportTimespan: '7days' | '30days' | '90days' | 'allTime' | 'currentMonth' | 'lastMonth';
}

export interface DashboardSettings {
  showRecentTransactions: { visible: boolean; itemCount: number };
  showTopExpenses: { visible: boolean; itemCount: number };
  showTopIncomeSource: { visible: boolean; itemCount: number };
  showAvgDailySpend: boolean;
  showSavingsGoal: boolean; 
  showQuickStats: boolean;
  showWishlistSummary: boolean;
}

export interface CategoryAlertRule {
  id: string;
  category: TransactionCategory | string;
  limit: number;
}
export interface BudgetAlertSettings {
  monthlyBudget: { amount: number; warningThresholdPercent: number }; 
  categorySpendingAlerts: CategoryAlertRule[];
}

export interface SavingsGoalSettings {
  goalName: string;
  targetAmount: number;
  startDate: string;
  enableTracking: boolean;
}

export interface AppSettings {
  profile: ProfileSettings;
  general: GeneralSettings;
  dashboard: DashboardSettings;
  customCategories: CustomCategory[];
  budgetAlerts: BudgetAlertSettings;
  savingsGoal: SavingsGoalSettings;
  
}


export interface AppBackupData {
  transactions: Transaction[];
  wishlistItems: WishlistItem[];
  settings: AppSettings;
}


export interface OverallBalanceDisplayProps {
  balance: number;
  currencySymbol: string;
  rankEnabled: boolean;
}

export interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
  currencySymbol: string;
  dateFormat: DateFormatOption;
  formatDateFn: (dateString: string, format?: DateFormatOption) => string;
  density: TransactionListDensity;
  alwaysShowCurrencySymbol: boolean;
}

export interface TransactionItemProps {
  transaction: Transaction;
  onDeleteTransaction: (id: string) => void;
  currencySymbol: string;
  dateFormat: DateFormatOption;
  formatDateFn: (dateString: string, format?: DateFormatOption) => string;
  density: TransactionListDensity;
  alwaysShowCurrencySymbol: boolean;
}

export interface TransactionFormProps {
  onAddTransaction: (
    description: string,
    amount: number,
    type: TransactionType,
    category: TransactionCategory | string,
    date: string,
    tags: string
  ) => boolean;
  defaultType: TransactionType;
  autoFocusAmount: boolean;
  clearFormAfterAdd: boolean;
  categories: (TransactionCategory | string)[];
  currencySymbol: string;
  fetchCategorySuggestion: (description: string) => Promise<void>;
  suggestedCategory: string | null;
  isSuggestionLoading: boolean;
  applySuggestedCategory: () => void;
  transactions: Transaction[]; 
}

export interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: AppSettings;
  onSaveSettings: (settings: AppSettings) => void;
  activeTab: SettingsTab;
  setActiveTab: (tab: SettingsTab) => void;
  onBackup: () => void;
  onRestore: (file: File) => void;
  onClearWishlist: () => void;
  onResetSettings: () => void;
  onClearAllData: () => void;
  uniqueTags: string[];
  onAddCustomCategory: (name: string) => boolean;
  onDeleteCustomCategory: (id: string) => void;
  allCategories: (TransactionCategory | string)[]; 
}