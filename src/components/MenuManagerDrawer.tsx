import { useEffect, useState } from 'react';
import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/brandConfig';
import {
  MENU_CATEGORIES,
  type MenuCategory,
  type MenuItem,
} from '../data/menuData';

interface MenuManagerDrawerProps {
  isOpen: boolean;
  items: MenuItem[];
  onClose: () => void;
  onUpdateItems: (next: MenuItem[]) => void;
  onResetDefaults: () => void;
}

export function MenuManagerDrawer({
  isOpen,
  items,
  onClose,
  onUpdateItems,
  onResetDefaults,
}: MenuManagerDrawerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftCategory, setDraftCategory] = useState<MenuCategory>('Momos');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftPrice, setDraftPrice] = useState('');
  const [draftImage, setDraftImage] = useState<string>(IMAGE_ASSETS.heroMomos);
  const [draftAvailable, setDraftAvailable] = useState(true);
  const [draftSignature, setDraftSignature] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const startNewItem = () => {
    setEditingId('__new__');
    setDraftName('');
    setDraftCategory('Momos');
    setDraftDescription('');
    setDraftPrice('');
    setDraftImage(IMAGE_ASSETS.heroMomos);
    setDraftAvailable(true);
    setDraftSignature(false);
  };

  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setDraftName(item.name);
    setDraftCategory(item.category);
    setDraftDescription(item.description);
    setDraftPrice(item.price);
    setDraftImage(item.image);
    setDraftAvailable(item.available);
    setDraftSignature(item.isSignature);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = draftName.trim();
    if (!trimmedName) return;

    if (editingId === '__new__') {
      const created: MenuItem = {
        id: `custom-${Date.now()}`,
        name: trimmedName,
        category: draftCategory,
        description:
          draftDescription.trim() ||
          'Confirm current dish details and availability directly with the kitchen.',
        price: draftPrice.trim(),
        available: draftAvailable,
        isSignature: draftSignature,
        image: draftImage.trim() || IMAGE_ASSETS.heroMomos,
      };
      onUpdateItems([...items, created]);
    } else if (editingId) {
      onUpdateItems(
        items.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: trimmedName,
                category: draftCategory,
                description: draftDescription.trim(),
                price: draftPrice.trim(),
                available: draftAvailable,
                isSignature: draftSignature,
                image: draftImage.trim() || item.image,
              }
            : item
        )
      );
    }

    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    onUpdateItems(items.filter((item) => item.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const handleToggleAvailable = (id: string) => {
    onUpdateItems(
      items.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item
      )
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Manage menu highlights"
      className="fixed inset-0 z-50 flex justify-end bg-[#120A07]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[540px] flex-col bg-[#241711] text-[#F7EBDD] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F7EBDD]/12 px-6 py-5">
          <div>
            <h2 className="font-editorial text-xl font-bold text-[#F7EBDD]">
              Editable Menu Manager
            </h2>
            <p className="mt-0.5 text-xs text-[#CBB9A7]">
              Changes are saved locally in your browser preview.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu manager"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[#CBB9A7] hover:bg-[#F7EBDD]/10 hover:text-[#F7EBDD]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 border-b border-[#F7EBDD]/10 px-6 py-3.5">
          <button
            type="button"
            onClick={startNewItem}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm bg-[#D7A65B] px-4 py-2 text-xs font-semibold text-[#241711] transition-colors hover:bg-[#E8D4BC]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Dish
          </button>
          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              setEditingId(null);
            }}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#F7EBDD]/18 px-3.5 py-2 text-xs font-medium text-[#CBB9A7] transition-colors hover:border-[#D7A65B] hover:text-[#F7EBDD]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Defaults
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {editingId ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#D7A65B]">
                  {editingId === '__new__' ? 'Add New Dish' : 'Edit Dish'}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="cursor-pointer text-xs text-[#CBB9A7] underline"
                >
                  Cancel
                </button>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E8D4BC]">
                  Dish Name
                </label>
                <input
                  type="text"
                  required
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="e.g., Steamed Veg Momos"
                  className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD] placeholder:text-[#CBB9A7]/50"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#E8D4BC]">
                    Category
                  </label>
                  <select
                    value={draftCategory}
                    onChange={(e) =>
                      setDraftCategory(e.target.value as MenuCategory)
                    }
                    className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD]"
                  >
                    {MENU_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#E8D4BC]">
                    Confirmed Price (optional)
                  </label>
                  <input
                    type="text"
                    value={draftPrice}
                    onChange={(e) => setDraftPrice(e.target.value)}
                    placeholder="Leave blank if unconfirmed"
                    className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD] placeholder:text-[#CBB9A7]/50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E8D4BC]">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={draftDescription}
                  onChange={(e) => setDraftDescription(e.target.value)}
                  className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E8D4BC]">
                  Image Path or URL
                </label>
                <input
                  type="text"
                  value={draftImage}
                  onChange={(e) => setDraftImage(e.target.value)}
                  className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-xs text-[#E8D4BC]"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-1 text-sm text-[#E8D4BC]">
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={draftAvailable}
                    onChange={(e) => setDraftAvailable(e.target.checked)}
                    className="accent-[#D7A65B]"
                  />
                  Available
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={draftSignature}
                    onChange={(e) => setDraftSignature(e.target.checked)}
                    className="accent-[#D7A65B]"
                  />
                  Feature in Signature section
                </label>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="min-h-[44px] w-full cursor-pointer rounded-sm bg-[#D7A65B] px-5 py-2.5 text-sm font-semibold text-[#241711] hover:bg-[#E8D4BC]"
                >
                  Save Dish
                </button>
              </div>
            </form>
          ) : (
            <ul className="divide-y divide-[#F7EBDD]/10">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F7EBDD]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#CBB9A7]">
                      {item.category} ·{' '}
                      {item.price ? item.price : 'Price TBC'} ·{' '}
                      {item.available ? 'Available' : 'Unavailable'}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleAvailable(item.id)}
                      className="cursor-pointer rounded-sm border border-[#F7EBDD]/15 px-2.5 py-1.5 text-[11px] font-medium text-[#E8D4BC] hover:border-[#D7A65B]"
                    >
                      {item.available ? 'Hide' : 'Show'}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="cursor-pointer rounded-sm border border-[#F7EBDD]/15 px-2.5 py-1.5 text-[11px] font-medium text-[#D7A65B] hover:border-[#D7A65B]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${item.name}`}
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[#F7EBDD]/15 text-[#CBB9A7] hover:border-red-400/50 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
