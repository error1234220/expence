
import React, {useState} from 'react';
import { BudgetAlertSettings, CategoryAlertRule, TransactionCategory } from '../../../types';

interface BudgetAlertsSettingsTabProps {
  settings: BudgetAlertSettings;
  onFieldChange: <F extends keyof BudgetAlertSettings['monthlyBudget']>(field: F, value: BudgetAlertSettings['monthlyBudget'][F]) => void;
  onCategoryAlertRulesChange: (rules: CategoryAlertRule[]) => void;
  allCategories: (TransactionCategory | string)[];
}

const TrashIconMini: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
        <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.58.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clipRule="evenodd" />
    </svg>
);

const BudgetAlertsSettingsTab: React.FC<BudgetAlertsSettingsTabProps> = ({ settings, onFieldChange, onCategoryAlertRulesChange, allCategories }) => {
  const inputClass = "mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary";
  const labelClass = "block text-sm font-medium text-slate-700";
  
  const [newAlertCategory, setNewAlertCategory] = useState<TransactionCategory | string>(allCategories[0] || '');
  const [newAlertLimit, setNewAlertLimit] = useState<string>('');

  const handleAddAlertRule = () => {
    const limit = parseFloat(newAlertLimit);
    if (!newAlertCategory || isNaN(limit) || limit <= 0) {
        alert("Please select a category and enter a valid limit.");
        return;
    }
    if (settings.categorySpendingAlerts.find(rule => rule.category === newAlertCategory)) {
        alert("An alert rule for this category already exists.");
        return;
    }
    const newRule: CategoryAlertRule = { id: crypto.randomUUID(), category: newAlertCategory, limit };
    onCategoryAlertRulesChange([...settings.categorySpendingAlerts, newRule]);
    setNewAlertLimit('');
  };

  const handleDeleteAlertRule = (id: string) => {
    onCategoryAlertRulesChange(settings.categorySpendingAlerts.filter(rule => rule.id !== id));
  };


  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-lg font-medium leading-6 text-slate-900">Monthly Budget</h3>
        <div className="mt-4 grid grid-cols-1 gap-y-4 gap-x-4 sm:grid-cols-2">
          <div>
            <label htmlFor="monthlyBudgetAmount" className={labelClass}>Monthly Expense Limit (Rs.)</label>
            <input
              type="number"
              id="monthlyBudgetAmount"
              value={settings.monthlyBudget.amount}
              onChange={(e) => onFieldChange('amount', parseFloat(e.target.value) || 0)}
              className={inputClass}
              placeholder="0"
              min="0"
            />
            <p className="text-xs text-slate-500 mt-1">0 = disabled. This is a placeholder, actual budget tracking is not yet implemented.</p>
          </div>
          <div>
            <label htmlFor="budgetWarningThreshold" className={labelClass}>Budget Warning Threshold (%)</label>
            <input
              type="number"
              id="budgetWarningThreshold"
              value={settings.monthlyBudget.warningThresholdPercent}
              onChange={(e) => onFieldChange('warningThresholdPercent', parseInt(e.target.value,10) || 0)}
              className={inputClass}
              placeholder="80"
              min="0" max="100"
            />
            <p className="text-xs text-slate-500 mt-1">Progress bar turns yellow at this % (0=disable warning). UI not yet implemented.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 pt-6">
        <h3 className="text-lg font-medium leading-6 text-slate-900">Category Spending Alerts</h3>
         <p className="text-xs text-slate-500 mt-1 mb-3 italic">Alerts are placeholders and not yet functional.</p>
        <div className="mt-4 space-y-3">
            <div className="flex items-end space-x-2">
                <div className="flex-grow">
                    <label htmlFor="alertCategory" className={labelClass}>Select Category</label>
                    <select 
                        id="alertCategory" 
                        value={newAlertCategory} 
                        onChange={(e) => setNewAlertCategory(e.target.value as TransactionCategory | string)} 
                        className={inputClass}
                    >
                        {allCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>
                <div className="w-28">
                    <label htmlFor="alertLimit" className={labelClass}>Limit (Rs.)</label>
                    <input 
                        type="number" 
                        id="alertLimit" 
                        value={newAlertLimit}
                        onChange={(e) => setNewAlertLimit(e.target.value)}
                        placeholder="Limit"
                        className={inputClass} 
                        min="1"
                    />
                </div>
                <button
                    onClick={handleAddAlertRule}
                    className="px-4 py-2 h-[38px] bg-primary text-white text-sm font-medium rounded-md shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                    + Add
                </button>
            </div>

            <div>
                <h4 className="text-sm font-medium text-slate-800 mt-4 mb-2">Active Alert Rules:</h4>
                {settings.categorySpendingAlerts.length === 0 ? (
                <p className="text-sm text-slate-500 px-3 py-2 bg-slate-50 rounded-md">No alerts set.</p>
                ) : (
                <ul className="space-y-2">
                    {settings.categorySpendingAlerts.map(rule => (
                    <li key={rule.id} className="flex items-center justify-between p-2.5 bg-slate-100 rounded-md">
                        <span className="text-sm text-slate-700"><strong>{rule.category}</strong>: Alert if spending exceeds Rs. {rule.limit.toLocaleString()}</span>
                        <button
                        onClick={() => handleDeleteAlertRule(rule.id)}
                        className="text-red-500 hover:text-red-700 p-1 rounded-full focus:outline-none focus:ring-1 focus:ring-red-500"
                        title={`Delete alert for ${rule.category}`}
                        >
                        <TrashIconMini />
                        </button>
                    </li>
                    ))}
                </ul>
                )}
            </div>
        </div>
      </section>
    </div>
  );
};

export default BudgetAlertsSettingsTab;