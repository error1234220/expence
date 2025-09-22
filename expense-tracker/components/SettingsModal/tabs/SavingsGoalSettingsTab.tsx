
import React from 'react';
import { SavingsGoalSettings } from '../../../types';

interface SavingsGoalSettingsTabProps {
  settings: SavingsGoalSettings;
  onFieldChange: <F extends keyof SavingsGoalSettings>(field: F, value: SavingsGoalSettings[F]) => void;
}

const SavingsGoalSettingsTab: React.FC<SavingsGoalSettingsTabProps> = ({ settings, onFieldChange }) => {
  const inputClass = "mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary";
  const labelClass = "block text-sm font-medium text-slate-700";

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-medium leading-6 text-slate-900">Primary Savings Goal</h3>
        <p className="mt-1 text-sm text-slate-600">Track progress towards one major savings goal. This feature is a placeholder and not yet functional.</p>
        
        <div className="mt-4 grid grid-cols-1 gap-y-4 gap-x-4 md:grid-cols-2">
          <div>
            <label htmlFor="goalName" className={labelClass}>Goal Name</label>
            <input
              type="text"
              id="goalName"
              value={settings.goalName}
              onChange={(e) => onFieldChange('goalName', e.target.value)}
              className={inputClass}
              placeholder="e.g., New Car Fund, Vacation"
            />
          </div>
          <div>
            <label htmlFor="targetAmount" className={labelClass}>Target Amount (Rs.)</label>
            <input
              type="number"
              id="targetAmount"
              value={settings.targetAmount}
              onChange={(e) => onFieldChange('targetAmount', parseFloat(e.target.value) || 0)}
              className={inputClass}
              placeholder="50000"
              min="0"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="startDate" className={labelClass}>Start Tracking Date</label>
            <input
              type="date"
              id="startDate"
              value={settings.startDate}
              onChange={(e) => onFieldChange('startDate', e.target.value)}
              className={inputClass}
            />
            <p className="text-xs text-slate-500 mt-1">Progress uses income/expenses since this date.</p>
          </div>
        </div>
        <div className="mt-4 flex items-center">
            <input
                id="enableGoalTracking"
                name="enableGoalTracking"
                type="checkbox"
                checked={settings.enableTracking}
                onChange={(e) => onFieldChange('enableTracking', e.target.checked)}
                className="h-4 w-4 text-primary border-slate-300 rounded focus:ring-primary"
            />
            <label htmlFor="enableGoalTracking" className="ml-2 block text-sm text-slate-700">
                Enable Goal Tracking
            </label>
        </div>
      </section>
    </div>
  );
};

export default SavingsGoalSettingsTab;