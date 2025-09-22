
import React from 'react';
import { GeneralSettings, DateFormatOption, ThemeOption, TransactionListDensity, TransactionType } from '../../../types';

interface GeneralSettingsTabProps {
  settings: GeneralSettings;
  onFieldChange: (tab: 'general', field: keyof GeneralSettings, value: any) => void;
}

const GeneralSettingsTab: React.FC<GeneralSettingsTabProps> = ({ settings, onFieldChange }) => {
  const inputClass = "mt-1 block w-full px-3 py-2 bg-card border border-card-border rounded-md text-sm shadow-sm placeholder-slate-400 text-card-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:bg-secondary disabled:text-muted disabled:border-slate-200 disabled:shadow-none";
  const labelClass = "block text-sm font-medium text-muted";
  const fieldsetLegendClass = "text-md font-semibold text-card-foreground mb-2";
  const toggleLabelClass = "text-sm text-card-foreground";

  const ToggleSwitch: React.FC<{id: string; checked: boolean; onChange: (checked: boolean) => void; label: string, disabled?: boolean}> = 
    ({ id, checked, onChange, label, disabled = false }) => (
    <div className="flex items-center">
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => !disabled && onChange(!checked)}
        className={`${checked ? 'bg-primary' : 'bg-slate-300'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        disabled={disabled}
      >
        <span className="sr-only">{label}</span>
        <span aria-hidden="true" className={`${checked ? 'translate-x-5' : 'translate-x-0'} inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}/>
      </button>
      <label htmlFor={id} className={`ml-3 ${toggleLabelClass} ${disabled ? 'text-muted' : ''}`}>{label}</label>
    </div>
  );

  const themeOptions: { value: ThemeOption; label: string }[] = [
    { value: 'light', label: 'Light (Default)' },
    { value: 'dark', label: 'Dark Mode' },
    { value: 'oceanic', label: 'Oceanic' },
    { value: 'sunset', label: 'Sunset' },
    { value: 'minty', label: 'Minty Fresh' },
    { value: 'rosegold', label: 'Rose Gold' },
    { value: 'system', label: 'System Preference (coming soon)' },
  ];

  return (
    <div className="space-y-8 text-card-foreground">
      <fieldset>
        <legend className={fieldsetLegendClass}>Display & Format</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <label htmlFor="currencySymbol" className={labelClass}>Currency Symbol</label>
            <input type="text" id="currencySymbol" value={settings.currencySymbol} onChange={(e) => onFieldChange('general', 'currencySymbol', e.target.value)} className={inputClass} placeholder="e.g. $, €, Rs." />
          </div>
          <div>
            <label htmlFor="dateFormat" className={labelClass}>Date Format</label>
            <select id="dateFormat" value={settings.dateFormat} onChange={(e) => onFieldChange('general', 'dateFormat', e.target.value as DateFormatOption)} className={inputClass}>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
          <div>
            <label htmlFor="transactionListDensity" className={labelClass}>Transaction List Density</label>
            <select id="transactionListDensity" value={settings.transactionListDensity} onChange={(e) => onFieldChange('general', 'transactionListDensity', e.target.value as TransactionListDensity)} className={inputClass}>
              <option value="compact">Compact</option>
              <option value="normal">Normal</option>
              <option value="comfortable">Comfortable</option>
            </select>
            
          </div>
          <div>
            <label htmlFor="theme" className={labelClass}>Theme</label>
            <select id="theme" value={settings.theme} onChange={(e) => onFieldChange('general', 'theme', e.target.value as ThemeOption)} className={inputClass}>
              {themeOptions.map(opt => (
                <option key={opt.value} value={opt.value} disabled={opt.value === 'system'}>{opt.label}</option>
              ))}
            </select>
             {settings.theme === 'system' && <p className="text-xs text-muted mt-1">System theme preference not yet fully implemented.</p>}
          </div>
          <div className="col-span-1 md:col-span-2 space-y-2 mt-2">
            <ToggleSwitch id="valueAnimations" label="Enable summary value animations" checked={settings.valueAnimations} onChange={(val) => onFieldChange('general', 'valueAnimations', val)} disabled/>
             <p className="text-xs text-muted ml-14">Animations not yet implemented.</p>
            <ToggleSwitch id="currencySymbolDisplayAlways" label="Always show currency symbol near amounts (e.g., in lists)" checked={settings.currencySymbolDisplayAlways} onChange={(val) => onFieldChange('general', 'currencySymbolDisplayAlways', val)} />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className={fieldsetLegendClass}>Input & Workflow</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <label htmlFor="defaultTransactionType" className={labelClass}>Default Transaction Type</label>
            <select id="defaultTransactionType" value={settings.defaultTransactionType} onChange={(e) => onFieldChange('general', 'defaultTransactionType', e.target.value as TransactionType)} className={inputClass}>
              <option value={TransactionType.EXPENSE}>Expense</option>
              <option value={TransactionType.INCOME}>Income</option>
            </select>
          </div>
          <div>
            <label htmlFor="defaultReportTimespan" className={labelClass}>Default Report Trend Timespan</label>
            <select id="defaultReportTimespan" value={settings.defaultReportTimespan} onChange={(e) => onFieldChange('general', 'defaultReportTimespan', e.target.value)} className={inputClass}>
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
                <option value="currentMonth">Current Month</option>
                <option value="lastMonth">Last Month</option>
                <option value="allTime">All Time</option>
            </select>
          </div>
          <div className="col-span-1 md:col-span-2 space-y-3 mt-2">
            <ToggleSwitch id="amountFieldFocus" label="Auto-focus Amount field when adding" checked={settings.amountFieldFocus} onChange={(val) => onFieldChange('general', 'amountFieldFocus', val)} />
            <ToggleSwitch id="clearFormAfterAdd" label="Clear Form After Add on success" checked={settings.clearFormAfterAdd} onChange={(val) => onFieldChange('general', 'clearFormAfterAdd', val)} />
            <ToggleSwitch id="recurringTransactionSuggestion" label="Enable suggestion text for recurring transactions" checked={settings.recurringTransactionSuggestion} onChange={(val) => onFieldChange('general', 'recurringTransactionSuggestion', val)} disabled/>
            <p className="text-xs text-muted ml-14">Suggestion feature not yet implemented.</p>
          </div>
        </div>
      </fieldset>
      
      <fieldset>
        <legend className={fieldsetLegendClass}>Other</legend>
         <div className="space-y-3">
            <ToggleSwitch id="gamificationRanks" label="Enable spending ranks display" checked={settings.gamification.spendingRanksDisplay} onChange={(val) => onFieldChange('general', 'gamification', { ...settings.gamification, spendingRanksDisplay: val })} />
         </div>
      </fieldset>
    </div>
  );
};

export default GeneralSettingsTab;