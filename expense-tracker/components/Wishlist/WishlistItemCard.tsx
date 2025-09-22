
import React from 'react';
import { WishlistItem } from '../../types';

interface WishlistItemCardProps {
  item: WishlistItem;
  onDelete: (id: string) => void;
  currencySymbol: string;
}

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.56 0c1.153 0 2.24.032 3.287.094M5.25 6H9m11.968-3.21c.08.017.158.034.234.052M5.25 6h3.866a1.125 1.125 0 0 1 1.124.948l.136 1.707M5.25 6H16.5" />
    </svg>
);

const ImageIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
);


const WishlistItemCard: React.FC<WishlistItemCardProps> = ({ item, onDelete, currencySymbol }) => {
  return (
    <li className="bg-secondary/70 p-4 rounded-lg shadow-sm flex items-start space-x-4 hover:bg-secondary transition-colors duration-200">
      {item.imageUrl ? (
        <img src={item.imageUrl} alt={item.name} className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-md border border-slate-300" />
      ) : (
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-slate-200 rounded-md flex items-center justify-center border border-slate-300">
          <ImageIcon className="w-10 h-10 text-slate-400" />
        </div>
      )}
      <div className="flex-grow">
        <h3 className="text-md sm:text-lg font-semibold text-card-foreground mb-1">{item.name}</h3>
        <p className="text-primary text-lg sm:text-xl font-bold">
          {currencySymbol} {item.targetPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        <p className="text-xs text-muted mt-0.5">Added: {new Date(item.dateAdded).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
      </div>
      <button
        onClick={() => onDelete(item.id)}
        className="text-muted hover:text-danger p-1.5 rounded-full transition-colors duration-200 self-start"
        aria-label={`Delete wishlist item ${item.name}`}
      >
        <TrashIcon className="w-5 h-5" />
      </button>
    </li>
  );
};

export default WishlistItemCard;