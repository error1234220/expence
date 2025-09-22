
import React, { useState } from 'react';
import { CustomCategory } from '../../../types';

interface CategoriesSettingsTabProps {
  customCategories: CustomCategory[];
  onAddCategory: (name: string) => boolean; 
  onDeleteCategory: (id: string) => void; 
  setLocalCustomCategories: (categories: CustomCategory[]) => void; 
}

const TrashIconMini: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" {...props}>
        <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.58.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clipRule="evenodd" />
    </svg>
);

const CategoriesSettingsTab: React.FC<CategoriesSettingsTabProps> = ({ 
    customCategories, 
    onAddCategory, 
    onDeleteCategory,
    setLocalCustomCategories
}) => {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAdd = () => {
    setError(null);
    if (!newCategoryName.trim()) {
      setError("Category name cannot be empty.");
      return;
    }
    
    if (customCategories.find(c => c.name.toLowerCase() === newCategoryName.trim().toLowerCase())) {
      setError("This category name already exists.");
      return;
    }
    
    
    
    const success = onAddCategory(newCategoryName.trim());
    if (success) {
        setNewCategoryName('');
    } else {
        
        
    }
  };

  const handleDelete = (id: string) => {
    
    onDeleteCategory(id);
  };


  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium leading-6 text-slate-900">Manage Categories</h3>
        <p className="mt-1 text-sm text-slate-600">Predefined categories cannot be deleted. Add your own custom categories below.</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="newCategoryName" className="block text-sm font-medium text-slate-700">Add New Custom Category</label>
        <div className="flex space-x-2">
          <input
            type="text"
            id="newCategoryName"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Category Name"
            className="flex-grow mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-md shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            + Add
          </button>
        </div>
        {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
      </div>

      <div>
        <h4 className="text-md font-medium text-slate-800 mb-2">Your Custom Categories:</h4>
        {customCategories.length === 0 ? (
          <p className="text-sm text-slate-500 px-3 py-2 bg-slate-50 rounded-md">No custom categories.</p>
        ) : (
          <ul className="space-y-2">
            {customCategories.map(category => (
              <li key={category.id} className="flex items-center justify-between p-2.5 bg-slate-100 rounded-md">
                <span className="text-sm text-slate-700">{category.name}</span>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="text-red-500 hover:text-red-700 p-1 rounded-full focus:outline-none focus:ring-1 focus:ring-red-500"
                  title={`Delete category "${category.name}"`}
                >
                  <TrashIconMini />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CategoriesSettingsTab;