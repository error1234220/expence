
import React from 'react';

interface TagsSettingsTabProps {
  uniqueTags: string[];
}

const TagsSettingsTab: React.FC<TagsSettingsTabProps> = ({ uniqueTags }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium leading-6 text-slate-900">Manage Tags</h3>
        <p className="mt-1 text-sm text-slate-600">Tags are added via the transaction form. This section lists all currently used tags.</p>
        <p className="mt-1 text-xs text-slate-500 italic">Advanced tag management (e.g., renaming, merging, deleting from all transactions) is not yet implemented.</p>
      </div>

      <div>
        <h4 className="text-md font-medium text-slate-800 mb-2">Currently Used Tags:</h4>
        {uniqueTags.length === 0 ? (
          <p className="text-sm text-slate-500 px-3 py-2 bg-slate-50 rounded-md">No tags used yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-md">
            {uniqueTags.map(tag => (
              <span key={tag} className="px-2.5 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TagsSettingsTab;