
import React, { useState, ChangeEvent, FormEvent } from 'react';

interface AddWishlistItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (name: string, targetPrice: number, imageUrl?: string) => void;
  currencySymbol: string;
}

const XMarkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ShoppingCartPlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);


const AddWishlistItemModal: React.FC<AddWishlistItemModalProps> = ({ isOpen, onClose, onAddItem, currencySymbol }) => {
  const [itemName, setItemName] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const MAX_FILE_SIZE_MB = 1;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setError(`Image size exceeds ${MAX_FILE_SIZE_MB}MB. Please choose a smaller file.`);
        setImageFile(null);
        setImagePreview(null);
        return;
      }
      setError(null);
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImageFile(null);
      setImagePreview(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const price = parseFloat(targetPrice);
    if (!itemName.trim()) {
      setError('Item name is required.');
      return;
    }
    if (isNaN(price) || price <= 0) {
      setError('Valid target price is required.');
      return;
    }

    onAddItem(itemName, price, imagePreview || undefined); 
    handleClose();
  };

  const handleClose = () => {
    setItemName('');
    setTargetPrice('');
    setImageFile(null);
    setImagePreview(null);
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  const formInputClass = "w-full p-3 bg-secondary border border-slate-300 rounded-lg text-card-foreground shadow-input focus:ring-2 focus:ring-primary focus:border-primary transition-shadow";
  const formLabelClass = "block text-sm font-medium text-muted mb-1";

  return (
    <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-300"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-wishlist-item-title"
    >
      <div className="bg-card rounded-xl shadow-modal w-full max-w-md p-6 sm:p-8 transform transition-all duration-300 scale-100 opacity-100">
        <div className="flex items-center justify-between mb-6">
          <h2 id="add-wishlist-item-title" className="text-xl sm:text-2xl font-semibold text-card-foreground flex items-center">
            <ShoppingCartPlusIcon className="w-6 h-6 text-primary mr-2" />
            Add Wishlist Item
          </h2>
          <button
            onClick={handleClose}
            className="text-muted hover:text-card-foreground p-1 rounded-full"
            aria-label="Close modal"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border-l-4 border-danger text-red-700 p-3 rounded-md mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="itemName" className={formLabelClass}>Item Name</label>
            <input
              type="text"
              id="itemName"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g., New Laptop"
              className={formInputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="targetPrice" className={formLabelClass}>Target Price ({currencySymbol})</label>
            <input
              type="number"
              id="targetPrice"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              placeholder="0.00"
              className={formInputClass}
              min="0.01"
              step="0.01"
              required
            />
          </div>
          <div>
            <label htmlFor="itemImage" className={formLabelClass}>Optional Image</label>
            <input
              type="file"
              id="itemImage"
              accept="image/png, image/jpeg, image/gif, image/webp"
              onChange={handleImageChange}
              className={`${formInputClass} file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20`}
            />
            <p className="text-xs text-muted mt-1">Max {MAX_FILE_SIZE_MB}MB. Will be stored locally.</p>
            {imagePreview && (
              <div className="mt-3 border rounded-lg p-2 inline-block">
                <img src={imagePreview} alt="Preview" className="h-24 w-auto rounded" />
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row-reverse sm:space-x-reverse sm:space-x-3 space-y-3 sm:space-y-0 pt-2">
             <button
              type="submit"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2.5 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-card focus:ring-primary"
            >
              + Add Item
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto bg-secondary hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-card focus:ring-slate-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddWishlistItemModal;