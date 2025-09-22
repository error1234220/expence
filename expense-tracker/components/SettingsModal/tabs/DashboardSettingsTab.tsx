
import React from 'react';
import { DashboardSettings } from '../../../types';

interface DashboardSettingsTabProps {
  settings: DashboardSettings;
  onItemChange: (key: keyof DashboardSettings, subKey: 'visible' | 'itemCount', value: boolean | number) => void;
}

const ToggleSwitch: React.FC<{id: string; checked: boolean; onChange: (checked: boolean) => void; label: string}> = 
  ({ id, checked, onChange, label }) => (
  <div className="flex items-center justify-between py-2">
    <label htmlFor={id} className="text-sm text-slate-700">{label}</label>
    <button
      type="button"
      id={id}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`${checked ? 'bg-primary' : 'bg-slate-300'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className={`${checked ? 'translate-x-5' : 'translate-x-0'} inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}/>
    </button>
  </div>
);

const ItemCountInput: React.FC<{id: string; value: number; onChange: (value: number) => void; disabled?: boolean}> = 
  ({ id, value, onChange, disabled }) => (
  <div className="ml-4 pl-4 border-l border-slate-200">
    <label htmlFor={id} className="text-xs text-slate-500">Item Count:</label>
    <input 
      type="number" 
      id={id}
      value={value}
      onChange={(e) => onChange(parseInt(e.target.value, 10))}
      min="1" max="10"
      className="w-16 ml-2 px-2 py-1 text-sm border border-slate-300 rounded-md focus:ring-primary focus:border-primary"
      disabled={disabled}
    />
  </div>
);

const DashboardSettingsTab: React.FC<DashboardSettingsTabProps> = ({ settings, onItemChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium leading-6 text-slate-900">Dashboard Panel Visibility</h3>
        <p className="mt-1 text-sm text-slate-600">Control which information panels are displayed on the main dashboard.</p>
      </div>
      <div className="space-y-3 divide-y divide-slate-200">
        <div>
          <ToggleSwitch 
            id="showRecentTransactions" 
            label="Show Recent Transactions" 
            checked={settings.showRecentTransactions.visible} 
            onChange={(val) => onItemChange('showRecentTransactions', 'visible', val)}
          />
          {settings.showRecentTransactions.visible && (
            <ItemCountInput 
              id="recentTransactionsCount"
              value={settings.showRecentTransactions.itemCount}
              onChange={(val) => onItemChange('showRecentTransactions', 'itemCount', val)}
            />
          )}
        </div>
        <div>
          <ToggleSwitch 
            id="showTopExpenses" 
            label="Show Top Expenses" 
            checked={settings.showTopExpenses.visible} 
            onChange={(val) => onItemChange('showTopExpenses', 'visible', val)}
          />
          {settings.showTopExpenses.visible && (
            <ItemCountInput 
              id="topExpensesCount"
              value={settings.showTopExpenses.itemCount}
              onChange={(val) => onItemChange('showTopExpenses', 'itemCount', val)}
            />
          )}
        </div>
        <div>
          <ToggleSwitch 
            id="showTopIncomeSource" 
            label="Show Top Income Source" 
            checked={settings.showTopIncomeSource.visible} 
            onChange={(val) => onItemChange('showTopIncomeSource', 'visible', val)}
          />
          {settings.showTopIncomeSource.visible && (
            <ItemCountInput 
              id="topIncomeSourceCount"
              value={settings.showTopIncomeSource.itemCount}
              onChange={(val) => onItemChange('showTopIncomeSource', 'itemCount', val)}
            />
          )}
        </div>
         <div>
            <ToggleSwitch 
                id="showAvgDailySpend" 
                label="Show Avg Daily Spend" 
                checked={settings.showAvgDailySpend} 
                onChange={(val) => onItemChange('showAvgDailySpend', 'visible', val)} 
            />
        </div>
        <div>
            <ToggleSwitch 
                id="showSavingsGoal" 
                label="Show Savings Goal Summary" 
                checked={settings.showSavingsGoal} 
                onChange={(val) => onItemChange('showSavingsGoal', 'visible', val)} 
            />
        </div>
        <div>
            <ToggleSwitch 
                id="showQuickStats" 
                label="Show Quick Stats" 
                checked={settings.showQuickStats} 
                onChange={(val) => onItemChange('showQuickStats', 'visible', val)} 
            />
        </div>
        <div>
            <ToggleSwitch 
                id="showWishlistSummary" 
                label="Show Wishlist Summary in Quick Stats" 
                checked={settings.showWishlistSummary} 
                onChange={(val) => onItemChange('showWishlistSummary', 'visible', val)} 
            />
        </div>
      </div>
    </div>
  );
};

export default DashboardSettingsTab;