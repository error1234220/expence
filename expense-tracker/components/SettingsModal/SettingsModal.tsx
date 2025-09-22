
import React, { useState, useEffect, ChangeEvent } from 'react';
import { AppSettings, SettingsTab, ProfileSettings, GeneralSettings, DashboardSettings, CustomCategory, TransactionCategory } from '../../types';
import type { SettingsModalProps } from '../../types'; 
import ProfileSettingsTab from './tabs/ProfileSettingsTab';
import GeneralSettingsTab from './tabs/GeneralSettingsTab';
import DashboardSettingsTab from './tabs/DashboardSettingsTab';
import CategoriesSettingsTab from './tabs/CategoriesSettingsTab';
import TagsSettingsTab from './tabs/TagsSettingsTab';
import BudgetAlertsSettingsTab from './tabs/BudgetAlertsSettingsTab';
import SavingsGoalSettingsTab from './tabs/SavingsGoalSettingsTab';
import DataSettingsTab from './tabs/DataSettingsTab';


const UserCircleIconSM: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
    <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5.5-2.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM10 12a5.99 5.99 0 0 0-4.793 2.39A6.483 6.483 0 0 0 10 16.5a6.483 6.483 0 0 0 4.793-2.11A5.99 5.99 0 0 0 10 12Z" clipRule="evenodd" />
  </svg>
);
const Cog8ToothIconSM: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
  <path fillRule="evenodd" d="M11.09 3.566A7.5 7.5 0 0 0 10 3.004a7.5 7.5 0 0 0-1.09.562L6.94 1.602A.75.75 0 0 0 6 2.206L5.012 5.43A7.53 7.53 0 0 0 3.566 7.41l-2.802.19A.75.75 0 0 0 .206 9l2.008 1.969A7.53 7.53 0 0 0 2.96 13.06l-2.008 1.97a.75.75 0 0 0 .604.966l2.802.19a7.53 7.53 0 0 0 1.446 1.978l.988 3.224a.75.75 0 0 0 .966.604l1.97-2.008A7.53 7.53 0 0 0 9 17.04v2.802a.75.75 0 0 0 .966.604L12.04 18.44a7.53 7.53 0 0 0 2.088-1.446l3.224-.988a.75.75 0 0 0 .604-.966l-2.008-1.97a7.53 7.53 0 0 0-.746-2.088l.19-2.802a.75.75 0 0 0-.966-.604L14.99 10a7.5 7.5 0 0 0-.562-1.09l1.969-2.008a.75.75 0 0 0-.604-.966l-2.802-.746A7.53 7.53 0 0 0 13.06 2.96l1.97-2.008a.75.75 0 0 0-.966-.604L11.09 3.566Zm-1.081 9.44a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" clipRule="evenodd" />
</svg>
);
const Squares2X2IconSM: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
  <path d="M7.75 3A2.25 2.25 0 0 0 5.5 5.25v3.5A2.25 2.25 0 0 0 7.75 11h3.5A2.25 2.25 0 0 0 13.5 8.75v-3.5A2.25 2.25 0 0 0 11.25 3h-3.5ZM9 8.75V5.25h1.25a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1H9Z" />
  <path d="M3 7.75A2.25 2.25 0 0 1 5.25 5.5h3.5A2.25 2.25 0 0 1 11 7.75v3.5A2.25 2.25 0 0 1 8.75 13.5h-3.5A2.25 2.25 0 0 1 3 11.25v-3.5ZM5.25 9H8.5V7.006A1.001 1.001 0 0 0 7.494 6H5.25a1 1 0 0 0-1 1v1.25a1 1 0 0 0 1 1Z" />
  <path d="M7.75 12A2.25 2.25 0 0 0 5.5 14.25v3.5A2.25 2.25 0 0 0 7.75 20h3.5A2.25 2.25 0 0 0 13.5 17.75v-3.5A2.25 2.25 0 0 0 11.25 12h-3.5ZM9 17.75V14.25h1.25a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1H9Z" />
  <path d="M12 7.75A2.25 2.25 0 0 1 14.25 5.5h3.5A2.25 2.25 0 0 1 20 7.75v3.5A2.25 2.25 0 0 1 17.75 13.5h-3.5A2.25 2.25 0 0 1 12 11.25v-3.5ZM14.25 9H17.5V7.006A1.001 1.001 0 0 0 16.494 6H14.25a1 1 0 0 0-1 1v1.25a1 1 0 0 0 1 1Z" />
</svg>
);
const TagIconSM: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
  <path d="M3.5 2A1.5 1.5 0 0 0 2 3.5V6.5A1.5 1.5 0 0 0 3.5 8H5v1.5a1.5 1.5 0 0 0 1.5 1.5H8v1.5A1.5 1.5 0 0 0 9.5 14H11v1.5a1.5 1.5 0 0 0 1.5 1.5H14v1.5a1.5 1.5 0 0 0 1.5 1.5h1.096A1.875 1.875 0 0 0 18 18.125V3.5A1.5 1.5 0 0 0 16.5 2h-13ZM12.5 5a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h2Z" />
</svg>
);
const ShieldCheckIconSM: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
  <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.06 0l4.001-5.493Z" clipRule="evenodd" />
</svg>
);
const BanknotesIconSM: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
  <path d="M10.833 2.003a.75.75 0 0 0-1.666 0L6.52 5.051A3.001 3.001 0 0 0 5.05 7.52L2 10.167a.75.75 0 0 0 0 1.666l3.051 2.646a3.001 3.001 0 0 0 2.47 1.469L7.833 18a.75.75 0 0 0 1.666 0l2.646-3.051a3.001 3.001 0 0 0 1.47-2.47L18 10.167a.75.75 0 0 0 0-1.666l-3.051-2.646a3.001 3.001 0 0 0-2.47-1.469L10.833 2.003ZM8.5 6.5A1.5 1.5 0 1 0 11.5 8 1.5 1.5 0 0 0 8.5 6.5Z" />
  <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
</svg>
);
const CircleStackIconSM: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
  <path d="M3 3.5A1.5 1.5 0 0 1 4.5 2h11A1.5 1.5 0 0 1 17 3.5v1.707a2.25 2.25 0 0 0-.146.531V10A3.5 3.5 0 0 0 13.5 6.5h-7A3.5 3.5 0 0 0 3 10v-.262a2.25 2.25 0 0 0-.146-.531V3.5Z" />
  <path d="M13.5 7.5h-7A2.5 2.5 0 0 0 4 10v.707A2.25 2.25 0 0 0 3.854 11.24V14.5A1.5 1.5 0 0 0 5.354 16h9.292a1.5 1.5 0 0 0 1.5-1.5v-3.26a2.25 2.25 0 0 0-.146-.531V10a2.5 2.5 0 0 0-2.5-2.5Z" />
  <path d="M13.5 11.5h-7A1.5 1.5 0 0 0 5 13v.707A2.25 2.25 0 0 0 4.854 14.24V16.5A1.5 1.5 0 0 0 6.354 18h7.292A1.5 1.5 0 0 0 15.146 16.5v-2.26a2.25 2.25 0 0 0-.146-.531V13a1.5 1.5 0 0 0-1.5-1.5Z" />
</svg>
);
const ListBulletIconSM: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
    <path fillRule="evenodd" d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75ZM2 9.75A.75.75 0 0 1 2.75 9h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 9.75ZM2 14.75A.75.75 0 0 1 2.75 14h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 14.75Z" clipRule="evenodd" />
  </svg>
);


const XMarkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);


const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen, onClose, currentSettings, onSaveSettings,
  activeTab, setActiveTab,
  onBackup, onRestore, onClearWishlist, onResetSettings, onClearAllData,
  uniqueTags, onAddCustomCategory, onDeleteCustomCategory, allCategories
}) => {
  const [localSettings, setLocalSettings] = useState<AppSettings>(JSON.parse(JSON.stringify(currentSettings))); 

  useEffect(() => {
    if (isOpen) {
        setLocalSettings(JSON.parse(JSON.stringify(currentSettings))); 
    }
  }, [currentSettings, isOpen]);

  const handleSave = () => {
    onSaveSettings(localSettings);
    onClose(); 
  };

  const handleFieldChange = <K extends keyof AppSettings, F extends keyof AppSettings[K]>(
    tabKey: K, 
    fieldKey: F, 
    value: AppSettings[K][F]
  ) => {
    setLocalSettings(prev => ({
      ...prev,
      [tabKey]: {
        ...prev[tabKey],
        [fieldKey]: value,
      },
    }));
  };
  
  const handleProfileSocialLinkChange = (platform: keyof ProfileSettings['socialLinks'], value: string) => {
    setLocalSettings(prev => ({
        ...prev,
        profile: {
            ...prev.profile,
            socialLinks: {
                ...prev.profile.socialLinks,
                [platform]: value,
            }
        }
    }));
  };

  const handleDashboardItemChange = (
      key: keyof DashboardSettings,
      subKey: 'visible' | 'itemCount',
      value: boolean | number
    ) => {
        setLocalSettings(prev => {
            const currentItem = prev.dashboard[key];
            let updatedItem;
            
            if (typeof currentItem === 'object' && currentItem !== null && 'visible' in currentItem && 'itemCount' in currentItem) {
                 updatedItem = { ...currentItem, [subKey]: value };
            } 
            
            else if (typeof currentItem === 'boolean' && subKey === 'visible' && typeof value === 'boolean') {
                 updatedItem = value;
            } else {
                updatedItem = currentItem; 
            }
            return {
                ...prev,
                dashboard: {
                    ...prev.dashboard,
                    [key]: updatedItem,
                }
            };
        });
  };

  const handleCustomCategoriesChange = (newCategories: CustomCategory[]) => {
    setLocalSettings(prev => ({ ...prev, customCategories: newCategories }));
  };
  
  const handleBudgetAlertsChange = <F extends keyof AppSettings['budgetAlerts']['monthlyBudget']>(
    field: F, 
    value: AppSettings['budgetAlerts']['monthlyBudget'][F]
  ) => {
    setLocalSettings(prev => ({
      ...prev,
      budgetAlerts: {
        ...prev.budgetAlerts,
        monthlyBudget: {
          ...prev.budgetAlerts.monthlyBudget,
          [field]: value
        }
      }
    }));
  };

  const handleCategoryAlertRulesChange = (rules: AppSettings['budgetAlerts']['categorySpendingAlerts']) => {
    setLocalSettings(prev => ({
        ...prev,
        budgetAlerts: {
            ...prev.budgetAlerts,
            categorySpendingAlerts: rules,
        }
    }));
  };

  const handleSavingsGoalChange = <F extends keyof AppSettings['savingsGoal']>(
    field: F, 
    value: AppSettings['savingsGoal'][F]
  ) => {
    setLocalSettings(prev => ({
      ...prev,
      savingsGoal: {
        ...prev.savingsGoal,
        [field]: value
      }
    }));
  };


  const tabs: { name: SettingsTab; icon: React.ReactNode }[] = [
    { name: SettingsTab.PROFILE, icon: <UserCircleIconSM /> },
    { name: SettingsTab.GENERAL, icon: <Cog8ToothIconSM /> },
    { name: SettingsTab.DASHBOARD, icon: <Squares2X2IconSM /> },
    { name: SettingsTab.CATEGORIES, icon: <ListBulletIconSM /> },
    { name: SettingsTab.TAGS, icon: <TagIconSM /> },
    { name: SettingsTab.BUDGET_ALERTS, icon: <ShieldCheckIconSM /> },
    { name: SettingsTab.SAVINGS_GOAL, icon: <BanknotesIconSM /> },
    { name: SettingsTab.DATA, icon: <CircleStackIconSM /> },
  ];

  if (!isOpen) return null;

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case SettingsTab.PROFILE:
        return <ProfileSettingsTab settings={localSettings.profile} onFieldChange={handleFieldChange} onSocialLinkChange={handleProfileSocialLinkChange} />;
      case SettingsTab.GENERAL:
        return <GeneralSettingsTab settings={localSettings.general} onFieldChange={handleFieldChange} />;
      case SettingsTab.DASHBOARD:
        return <DashboardSettingsTab settings={localSettings.dashboard} onItemChange={handleDashboardItemChange} />;
      case SettingsTab.CATEGORIES:
        return <CategoriesSettingsTab 
                    customCategories={localSettings.customCategories} 
                    onAddCategory={onAddCustomCategory} 
                    onDeleteCategory={onDeleteCustomCategory} 
                    setLocalCustomCategories={handleCustomCategoriesChange} 
               />;
      case SettingsTab.TAGS:
        return <TagsSettingsTab uniqueTags={uniqueTags} />;
      case SettingsTab.BUDGET_ALERTS:
        return <BudgetAlertsSettingsTab 
                    settings={localSettings.budgetAlerts} 
                    onFieldChange={handleBudgetAlertsChange} 
                    onCategoryAlertRulesChange={handleCategoryAlertRulesChange}
                    allCategories={allCategories} 
                />;
      case SettingsTab.SAVINGS_GOAL:
        return <SavingsGoalSettingsTab settings={localSettings.savingsGoal} onFieldChange={handleSavingsGoalChange} />;
      case SettingsTab.DATA:
        return <DataSettingsTab 
                    onBackup={onBackup} 
                    onRestore={onRestore} 
                    onClearWishlist={onClearWishlist}
                    onResetSettings={onResetSettings}
                    onClearAllData={onClearAllData}
                />;
      default:
        return null;
    }
  };

  return (
    <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-300 ease-out"
        role="dialog" aria-modal="true" aria-labelledby="settings-modal-title"
    >
      <div className="bg-card modal-card-bg rounded-xl shadow-modal w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden transform transition-all duration-300 ease-out scale-100 opacity-100">
        <header className="p-4 sm:p-5 border-b border-card-border flex items-center justify-between shrink-0">
          <h2 id="settings-modal-title" className="text-xl sm:text-2xl font-semibold text-card-foreground flex items-center">
            <Cog8ToothIconSM className="w-7 h-7 text-primary mr-2.5" />
            Settings
          </h2>
          <button onClick={onClose} className="text-muted hover:text-card-foreground p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Close settings">
            <XMarkIcon className="w-7 h-7" />
          </button>
        </header>

        <div className="flex flex-1 overflow-y-hidden">
          <nav className="w-1/4 min-w-[180px] sm:min-w-[220px] bg-secondary/40 border-r border-card-border p-3 sm:p-4 space-y-1.5 shrink-0 overflow-y-auto">
            {tabs.map(tab => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`w-full flex items-center space-x-2.5 sm:space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ease-in-out
                  ${activeTab === tab.name ? 'bg-primary text-primary-content shadow-sm' : 'text-secondary-content hover:bg-secondary-focus hover:text-secondary-content'}`}
                aria-current={activeTab === tab.name ? "page" : undefined}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
          <main className="flex-1 p-4 sm:p-6 overflow-y-auto bg-base-100"> 
            {renderActiveTabContent()}
          </main>
        </div>

        <footer className="p-4 border-t border-card-border flex justify-end space-x-3 shrink-0 bg-secondary/40">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-secondary-content bg-secondary border border-card-border rounded-lg shadow-sm hover:bg-secondary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2.5 text-sm font-medium text-primary-content bg-primary rounded-lg shadow-sm hover:bg-primary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
          >
            Save Changes
          </button>
        </footer>
      </div>
    </div>
  );
};

export default SettingsModal;