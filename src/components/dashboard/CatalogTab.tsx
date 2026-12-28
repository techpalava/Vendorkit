import React, { useState } from 'react';
import { PlanTierId, Product, ShopConfig } from '../../types';
import { Eye, EyeOff, FolderKanban, PlusCircle, Sparkles, Tag, Trash } from 'lucide-react';
import { getPlanById } from '../../data/pricingPlans';
import { BULK_TEMPLATES, STOCK_CREATIVE_IMAGES } from './dashboardConstants';
import { ShowConfirmFn, ShowToastFn } from './dashboardTypes';

interface CatalogTabProps {
  shopConfig: ShopConfig;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  activePlan: PlanTierId;
  onOpenUpgrade: () => void;
  showToast: ShowToastFn;
  showConfirm: ShowConfirmFn;
}

export default function CatalogTab({
  shopConfig,
  products,
  setProducts,
  activePlan,
  onOpenUpgrade,
  showToast,
  showConfirm
}: CatalogTabProps) {
  const currentPlan = getPlanById(activePlan);
  const maxProducts = currentPlan.maxProducts;
  const isAtLimit = maxProducts !== null && products.length >= maxProducts;
  const usagePct = maxProducts ? Math.min(100, Math.round((products.length / maxProducts) * 100)) : 0;
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState('Best Sellers');
  const [newDescription, setNewDescription] = useState('');
  const [newImgIndex, setNewImgIndex] = useState(0);
  const [newStockRemaining, setNewStockRemaining] = useState('10');

  const [inventoryActionTab, setInventoryActionTab] = useState<'single' | 'bulk' | 'snap'>('single');
  const [selectedBulkTemplateId, setSelectedBulkTemplateId] = useState<string>('fashion');
  const [bulkStockQty, setBulkStockQty] = useState<string>('15');

  // Snap-to-Catalog AI states
  const [snapDrafts, setSnapDrafts] = useState<Array<{
    id: string;
    title: string;
    price: number;
    category: string;
    description: string;
    imageUrl: string;
  }>>([]);
  const [isSnappingCatalog, setIsSnappingCatalog] = useState(false);

  const [customCategories, setCustomCategories] = useState<string[]>(() => {
    const defaults = ['Best Sellers', 'New Launch', 'Clearance', 'Preorders'];
    const existing = products.map(p => p.category);
    return Array.from(new Set([...defaults, ...existing])).filter(Boolean);
  });
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [categoryManagementOpen, setCategoryManagementOpen] = useState(false);
  const [newCustomCategoryInput, setNewCustomCategoryInput] = useState('');
  const [editingCategoryName, setEditingCategoryName] = useState<string | null>(null);
  const [editingCategoryValue, setEditingCategoryValue] = useState('');

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newPrice) return;
    if (maxProducts !== null && products.length >= maxProducts) {
      showToast(
        `You've reached the ${maxProducts}-product limit on ${currentPlan.name}. Upgrade to add more!`,
        'error'
      );
      return;
    }

    const freshProd: Product = {
      id: 'prod-' + Math.random().toString(36).substring(2, 9),
      title: newTitle.trim(),
      price: Number(newPrice),
      category: newCategory,
      imageUrl: STOCK_CREATIVE_IMAGES[newImgIndex],
      description: newDescription || 'Genuine item sourced directly, highly rated.',
      inStock: true,
      stockRemaining: newStockRemaining ? Number(newStockRemaining) : 10
    };

    setProducts(prev => [freshProd, ...prev]);

    setNewTitle('');
    setNewPrice('');
    setNewDescription('');
    setNewStockRemaining('10');
    showToast('New product added to your Vendorkit catalog!', 'success');
  };

  const handleBulkAddProducts = () => {
    const template = BULK_TEMPLATES.find(t => t.id === selectedBulkTemplateId);
    if (!template) return;

    if (maxProducts !== null && products.length + template.items.length > maxProducts) {
      const remaining = Math.max(0, maxProducts - products.length);
      showToast(
        `Bulk import needs ${template.items.length} slots, but ${currentPlan.name} has ${remaining} remaining (${products.length}/${maxProducts}). Upgrade to import more.`,
        'error'
      );
      return;
    }

    const qty = Number(bulkStockQty) || 15;
    const newItemsToAdd: Product[] = template.items.map(item => ({
      id: 'prod-' + Math.random().toString(36).substring(2, 9),
      title: item.title,
      price: item.price,
      category: item.category,
      imageUrl: item.imageUrl,
      description: item.description,
      inStock: true,
      stockRemaining: qty
    }));

    const uniqueTemplateCategories = Array.from(new Set(template.items.map(item => item.category)));
    const categoriesToAdd = uniqueTemplateCategories.filter(
      cat => !customCategories.some(existing => existing.toLowerCase() === cat.toLowerCase())
    );

    if (categoriesToAdd.length > 0) {
      setCustomCategories(prev => [...prev, ...categoriesToAdd]);
    }

    setProducts(prev => [...newItemsToAdd, ...prev]);
    showToast(`Imported ${newItemsToAdd.length} products from "${template.name}" into your catalog!`, 'success');
  };

  const handleToggleStock = (id: string) => {
    setProducts(prev => prev.map(p => (p.id === id ? { ...p, inStock: !p.inStock } : p)));
  };

  const handleToggleVisibility = (id: string) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, isVisible: p.isVisible === false ? true : false } : p))
    );
  };

  const handleUpdateStock = (id: string, newStock: number) => {
    setProducts(prev => prev.map(p => (p.id === id ? { ...p, stockRemaining: newStock } : p)));
  };

  const handleDeleteProduct = (id: string) => {
    const product = products.find(p => p.id === id);
    const productName = product ? `"${product.title}"` : 'this product';
    showConfirm({
      message: `Are you sure you want to delete ${productName} from your mobile catalog? This action cannot be undone.`,
      confirmLabel: 'Delete Product',
      onConfirm: () => {
        setProducts(prev => prev.filter(p => p.id !== id));
        showToast(`Deleted ${productName} from catalog.`, 'info');
      }
    });
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCustomCategoryInput.trim();
    if (!clean) return;
    if (customCategories.map(c => c.toLowerCase()).includes(clean.toLowerCase())) {
      showToast('A category with this name already exists!', 'error');
      return;
    }
    setCustomCategories(prev => [...prev, clean]);
    setNewCustomCategoryInput('');
    setNewCategory(clean);
  };

  const handleRenameCategory = (oldName: string) => {
    const clean = editingCategoryValue.trim();
    if (!clean) return;
    if (clean === oldName) {
      setEditingCategoryName(null);
      return;
    }
    if (
      customCategories
        .filter(c => c !== oldName)
        .map(c => c.toLowerCase())
        .includes(clean.toLowerCase())
    ) {
      showToast('Another category already has this name.', 'error');
      return;
    }
    setCustomCategories(prev => prev.map(c => (c === oldName ? clean : c)));
    setProducts(prev => prev.map(p => (p.category === oldName ? { ...p, category: clean } : p)));
    if (newCategory === oldName) {
      setNewCategory(clean);
    }
    if (activeCategoryFilter === oldName) {
      setActiveCategoryFilter(clean);
    }
    setEditingCategoryName(null);
  };

  const handleDeleteCategory = (catToDelete: string) => {
    if (customCategories.length <= 1) {
      showToast('You must have at least one category remaining in your catalog.', 'error');
      return;
    }
    const productCount = products.filter(p => p.category === catToDelete).length;
    const fallback = customCategories.find(c => c !== catToDelete) || 'General';

    const confirmMessage =
      productCount > 0
        ? `Delete "${catToDelete}"? ${productCount} items will be moved to "${fallback}".`
        : `Delete the empty category "${catToDelete}"?`;

    showConfirm({
      message: confirmMessage,
      confirmLabel: 'Delete Category',
      onConfirm: () => {
        setCustomCategories(prev => prev.filter(c => c !== catToDelete));
        setProducts(prev => prev.map(p => (p.category === catToDelete ? { ...p, category: fallback } : p)));
        if (activeCategoryFilter === catToDelete) {
          setActiveCategoryFilter('All');
        }
        showToast(`Category "${catToDelete}" deleted.`, 'info');
      }
    });
  };

  const handleSnapFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsSnappingCatalog(true);

    const selectedFiles = Array.from(files).slice(0, 5);
    const itemsPayload = await Promise.all(
      selectedFiles.map(
        (file) =>
          new Promise<{ filename: string; dataUrl: string }>((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                filename: file.name,
                dataUrl: typeof reader.result === 'string' ? reader.result : STOCK_CREATIVE_IMAGES[0]
              });
            reader.onerror = () => resolve({ filename: file.name, dataUrl: STOCK_CREATIVE_IMAGES[0] });
            reader.readAsDataURL(file);
          })
      )
    );

    try {
      const res = await fetch('/api/snap-to-catalog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shopName: shopConfig.name,
          niche: shopConfig.niche,
          currency: shopConfig.currency,
          items: itemsPayload.map((i) => ({ filename: i.filename }))
        })
      });
      if (!res.ok) throw new Error('Snap endpoint unavailable');
      const data = await res.json();
      if (Array.isArray(data.products) && data.products.length > 0) {
        setSnapDrafts(
          data.products.map((p: any, idx: number) => ({
            id: 'snap-' + Math.random().toString(36).substring(2, 8),
            title: String(p.title || `Catalog Item ${idx + 1}`),
            price: Number(p.price) || 12000,
            category: String(p.category || 'New Launch'),
            description: String(p.description || 'Freshly added via Snap-to-Catalog AI.'),
            imageUrl: itemsPayload[idx]?.dataUrl || STOCK_CREATIVE_IMAGES[idx % STOCK_CREATIVE_IMAGES.length]
          }))
        );
        showToast(`AI extracted ${data.products.length} ready-to-publish items!`, 'success');
        setIsSnappingCatalog(false);
        return;
      }
    } catch {
      // Fallback smart local extraction
    }

    const fallbackDrafts = itemsPayload.map((item, idx) => {
      const cleanName = item.filename
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
      return {
        id: 'snap-' + Math.random().toString(36).substring(2, 8),
        title: cleanName || `Featured Drop #${idx + 1}`,
        price: shopConfig.currency === 'NGN' ? 12500 + idx * 2500 : 25 + idx * 5,
        category: 'New Launch',
        description: `Curated ${shopConfig.niche} piece ready for instant WhatsApp checkout.`,
        imageUrl: item.dataUrl
      };
    });
    setSnapDrafts(fallbackDrafts);
    setIsSnappingCatalog(false);
    showToast(`Extracted ${fallbackDrafts.length} catalog drafts from your photos!`, 'success');
  };

  const handleLoadSampleSnapGallery = () => {
    setIsSnappingCatalog(true);
    setTimeout(() => {
      const samples = [
        {
          id: 'snap-sample-1',
          title: 'Vintage Oversized Graphic Tee',
          price: shopConfig.currency === 'NGN' ? 14500 : 22,
          category: 'New Launch',
          description: 'Heavyweight 100% cotton vintage wash, unisex relaxed fit.',
          imageUrl: STOCK_CREATIVE_IMAGES[5]
        },
        {
          id: 'snap-sample-2',
          title: 'Botanical Vitamin C Glow Serum',
          price: shopConfig.currency === 'NGN' ? 11500 : 18,
          category: 'Best Sellers',
          description: 'Brightening daily serum for even tone and glass-skin hydration.',
          imageUrl: STOCK_CREATIVE_IMAGES[3]
        },
        {
          id: 'snap-sample-3',
          title: 'Classic Suede Street Sneakers',
          price: shopConfig.currency === 'NGN' ? 28000 : 45,
          category: 'New Launch',
          description: 'Clean everyday silhouette with cushioned sole. Sizes 38-45.',
          imageUrl: STOCK_CREATIVE_IMAGES[7]
        }
      ];
      setSnapDrafts(samples);
      setIsSnappingCatalog(false);
      showToast('Snap-to-Catalog AI extracted 3 products from sample gallery!', 'success');
    }, 500);
  };

  const handlePublishSnapDrafts = () => {
    if (snapDrafts.length === 0) return;
    if (maxProducts !== null && products.length + snapDrafts.length > maxProducts) {
      const remaining = Math.max(0, maxProducts - products.length);
      showToast(
        `Publishing ${snapDrafts.length} items exceeds your ${currentPlan.name} limit (${remaining} slots left). Upgrade to publish all!`,
        'error'
      );
      return;
    }

    const newItems: Product[] = snapDrafts.map((d) => ({
      id: 'prod-' + Math.random().toString(36).substring(2, 9),
      title: d.title.trim() || 'Untitled Item',
      price: Number(d.price) || 0,
      category: d.category || 'New Launch',
      imageUrl: d.imageUrl,
      description: d.description,
      inStock: true,
      stockRemaining: 10
    }));

    const newCats = Array.from(new Set(newItems.map((i) => i.category))).filter(
      (cat) => !customCategories.some((existing) => existing.toLowerCase() === cat.toLowerCase())
    );
    if (newCats.length > 0) {
      setCustomCategories((prev) => [...prev, ...newCats]);
    }

    setProducts((prev) => [...newItems, ...prev]);
    setSnapDrafts([]);
    showToast(`Published ${newItems.length} Snap-to-Catalog items live!`, 'success');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Split page layout: Add item + Active items lists */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Product insert form / template bulk add */}
        <div className="lg:col-span-2 bg-slate-50 rounded-xl p-5 border border-slate-100/80">
          <div className="flex border-b border-slate-200/60 mb-4 pb-1 gap-1">
            <button
              type="button"
              onClick={() => setInventoryActionTab('single')}
              className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold pb-2 border-b-2 text-center cursor-pointer transition-all ${
                inventoryActionTab === 'single'
                  ? 'border-emerald-600 text-slate-800'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              📝 Single
            </button>
            <button
              type="button"
              onClick={() => setInventoryActionTab('snap')}
              className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold pb-2 border-b-2 text-center cursor-pointer transition-all ${
                inventoryActionTab === 'snap'
                  ? 'border-emerald-600 text-emerald-700'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              📸 Snap AI
            </button>
            <button
              type="button"
              onClick={() => setInventoryActionTab('bulk')}
              className={`flex-1 text-[10px] uppercase tracking-wider font-extrabold pb-2 border-b-2 text-center cursor-pointer transition-all ${
                inventoryActionTab === 'bulk'
                  ? 'border-emerald-600 text-slate-800'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              ⚡ Bulk
            </button>
          </div>

          {inventoryActionTab === 'single' ? (
            <>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1">
                <PlusCircle className="w-4 h-4 text-emerald-600" />
                Add New Catalog Product
              </h3>

              <form onSubmit={handleAddProduct} className="space-y-3.5">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 uppercase">Item Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Designer Scent 100ml"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase">
                      Price ({shopConfig.currencySymbol})
                    </label>
                    <input
                      type="number"
                      required
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="Price"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase">Category Tag</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer"
                    >
                      {customCategories.map(cat => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 uppercase">
                    Initial Stock Remaining
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={newStockRemaining}
                    onChange={(e) => setNewStockRemaining(e.target.value)}
                    placeholder="e.g. 10"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">
                    Pick High-Quality Stock Image Preset
                  </label>
                  <div className="grid grid-cols-4 gap-1.5 bg-white p-2 border border-slate-100 rounded-lg">
                    {STOCK_CREATIVE_IMAGES.map((url, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setNewImgIndex(index)}
                        className={`aspect-square rounded border-2 overflow-hidden relative ${
                          newImgIndex === index ? 'border-amber-400 scale-105 filter brightness-95' : 'border-transparent'
                        }`}
                      >
                        <img src={url} alt="preset" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 uppercase">
                    Description (Size/Fit/Delivery)
                  </label>
                  <textarea
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="e.g. Fits perfectly, breathable fabric, next day delivery across Abuja"
                    rows={2}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-500/5 cursor-pointer"
                >
                  🚀 Load into Storefront Link
                </button>
              </form>
            </>
          ) : inventoryActionTab === 'snap' ? (
            <div className="space-y-4" id="snap-to-catalog-panel">
              <div className="text-left">
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                  15-Second Snap-to-Catalog AI
                </h3>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Drop raw product photos from your phone—AI writes titles, categories, and descriptions automatically.
                </p>
              </div>

              <label className="block border-2 border-dashed border-emerald-300 bg-emerald-50/40 hover:bg-emerald-50 rounded-xl p-4 text-center cursor-pointer transition-all">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleSnapFiles(e.target.files)}
                  className="hidden"
                />
                <span className="text-xs font-bold text-emerald-800 block">
                  {isSnappingCatalog ? '✨ Extracting catalog details...' : '📷 Tap to Upload 1–5 Product Photos'}
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  JPG, PNG, WebP supported
                </span>
              </label>

              <button
                type="button"
                onClick={handleLoadSampleSnapGallery}
                disabled={isSnappingCatalog}
                className="w-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold py-2 px-3 rounded-xl text-[11px] cursor-pointer transition-all"
              >
                ⚡ Try with 3 Sample Phone Photos
              </button>

              {snapDrafts.length > 0 && (
                <div className="space-y-2.5 pt-1">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    Extracted Drafts ({snapDrafts.length}) — Edit Before Publishing
                  </span>
                  <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
                    {snapDrafts.map((draft) => (
                      <div key={draft.id} className="bg-white border border-slate-200 rounded-xl p-2.5 space-y-2">
                        <div className="flex gap-2 items-center">
                          <img
                            src={draft.imageUrl}
                            alt={draft.title}
                            className="w-10 h-10 rounded-lg object-cover shrink-0 border border-slate-100"
                            referrerPolicy="no-referrer"
                          />
                          <input
                            type="text"
                            value={draft.title}
                            onChange={(e) =>
                              setSnapDrafts((prev) =>
                                prev.map((d) => (d.id === draft.id ? { ...d, title: e.target.value } : d))
                              )
                            }
                            className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-800"
                          />
                          <input
                            type="number"
                            value={draft.price}
                            onChange={(e) =>
                              setSnapDrafts((prev) =>
                                prev.map((d) => (d.id === draft.id ? { ...d, price: Number(e.target.value) || 0 } : d))
                              )
                            }
                            className="w-20 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-mono font-bold text-emerald-700"
                          />
                        </div>
                        <p className="text-[10px] text-slate-500 truncate">{draft.description}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handlePublishSnapDrafts}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2.5 px-4 rounded-xl text-xs cursor-pointer shadow-md transition-all"
                  >
                    🚀 Publish {snapDrafts.length} Items to Storefront
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-left">
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                  Bulk Preset Package Import
                </h3>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Instantly seed your storefront with pre-defined high-quality products categorized by your specific business niche.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Select Niche Template
                  </label>
                  <select
                    value={selectedBulkTemplateId}
                    onChange={(e) => setSelectedBulkTemplateId(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-semibold cursor-pointer"
                  >
                    {BULK_TEMPLATES.map(t => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Initial Stock for Template Products
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={bulkStockQty}
                    onChange={(e) => setBulkStockQty(e.target.value)}
                    placeholder="e.g. 15"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>

                {(() => {
                  const t = BULK_TEMPLATES.find(x => x.id === selectedBulkTemplateId);
                  if (!t) return null;
                  return (
                    <div className="space-y-1.5 pt-2">
                      <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                        Package Items Preview ({t.items.length})
                      </span>
                      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                        {t.items.map((item, idx) => (
                          <div key={idx} className="flex gap-2 p-2 bg-white rounded-xl border border-slate-200/40 text-left">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-9 h-9 rounded-lg object-cover shrink-0 bg-slate-50 border border-slate-100"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex justify-between items-start gap-1">
                                <p className="text-[11px] font-bold text-slate-800 truncate font-sans leading-none">
                                  {item.title}
                                </p>
                                <span className="text-[10px] font-mono font-bold text-emerald-600 shrink-0 leading-none">
                                  {shopConfig.currencySymbol}
                                  {item.price.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-[8px] font-extrabold uppercase px-1 rounded bg-slate-100 text-slate-500 font-sans tracking-wide leading-none shrink-0">
                                  {item.category}
                                </span>
                                <p className="text-[9px] text-slate-400 truncate font-sans leading-none">
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>

              <button
                type="button"
                onClick={handleBulkAddProducts}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-500/10 cursor-pointer mt-2"
              >
                🚀 Bulk Import template Package
              </button>
            </div>
          )}
        </div>

        {/* Active list column */}
        <div className="lg:col-span-3 space-y-4">
          {/* Plan Capacity Bar */}
          <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 space-y-2" id="catalog-plan-capacity-bar">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
              <span className="font-mono font-bold text-slate-700">
                Catalog Usage: {products.length} / {maxProducts === null ? 'Unlimited' : maxProducts} products ({currentPlan.name})
              </span>
              {(isAtLimit || usagePct >= 80) && (
                <button
                  type="button"
                  onClick={onOpenUpgrade}
                  className="text-[10px] font-bold text-emerald-700 hover:text-emerald-800 underline cursor-pointer"
                >
                  Upgrade Plan →
                </button>
              )}
            </div>
            {maxProducts !== null && (
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isAtLimit ? 'bg-rose-500' : usagePct >= 80 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${usagePct}%` }}
                />
              </div>
            )}
          </div>

          <div className="flex justify-between items-center bg-slate-100 p-3 rounded-xl border border-slate-200/50">
            <span className="text-[10px] font-mono font-bold text-slate-700 uppercase">
              LIVE CATALOG ITEMS ({products.length})
            </span>
            <button
              type="button"
              onClick={() => setCategoryManagementOpen(!categoryManagementOpen)}
              className="text-[10px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 cursor-pointer bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs transition-hover"
            >
              <FolderKanban className="w-3.5 h-3.5 shrink-0" />
              <span>Manage Categories</span>
              <span className="bg-emerald-50 text-emerald-800 text-[8px] px-1 rounded font-mono font-black">
                {customCategories.length}
              </span>
            </button>
          </div>

          {/* Inline Category Management Panel */}
          {categoryManagementOpen && (
            <div
              className="bg-emerald-50/30 border border-emerald-100/80 rounded-2xl p-4 space-y-3 animate-fadeIn mb-2"
              id="category-editor-panel"
            >
              <div className="flex justify-between items-center border-b border-emerald-100/50 pb-1.5">
                <div className="flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-emerald-700" />
                  <h4 className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider">
                    Catalog Categories Editor
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setCategoryManagementOpen(false)}
                  className="text-slate-400 hover:text-slate-600 text-[10px] font-bold"
                >
                  ✕ Close
                </button>
              </div>

              {/* Create New Category Form */}
              <form onSubmit={handleCreateCategory} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={newCustomCategoryInput}
                  onChange={(e) => setNewCustomCategoryInput(e.target.value)}
                  placeholder="Add new category (e.g. Shoes, Clothes)..."
                  className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-sans"
                />
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-lg shrink-0 transition-all cursor-pointer whitespace-nowrap active:translate-y-[0.5px]"
                >
                  Add Category
                </button>
              </form>

              {/* Categories List with Editing inline and Deletion */}
              <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                {customCategories.map((cat) => (
                  <div
                    key={cat}
                    className="flex justify-between items-center bg-white p-2 border border-slate-200 rounded-xl text-xs shadow-xs"
                  >
                    {editingCategoryName === cat ? (
                      <div className="flex items-center gap-2 flex-1">
                        <input
                          type="text"
                          value={editingCategoryValue}
                          onChange={(e) => setEditingCategoryValue(e.target.value)}
                          className="flex-1 bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-emerald-500 font-sans font-semibold text-slate-800"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => handleRenameCategory(cat)}
                          className="text-emerald-700 font-extrabold hover:underline text-[10.5px]"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCategoryName(null)}
                          className="text-slate-400 font-bold hover:underline text-[10.5px]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5 font-semibold text-slate-700 font-sans">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>{cat}</span>
                          <span className="text-[9px] text-slate-400 font-normal font-mono">
                            ({products.filter(p => p.category === cat).length} items)
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0 select-none">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCategoryName(cat);
                              setEditingCategoryValue(cat);
                            }}
                            className="text-[10px] text-slate-500 hover:text-emerald-700 hover:underline cursor-pointer font-bold"
                          >
                            Rename
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCategory(cat)}
                            className="text-[10px] text-red-500 hover:text-red-700 cursor-pointer font-bold"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Category Filtering Chips */}
          <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setActiveCategoryFilter('All')}
              className={`px-2.5 py-1 text-[11px] font-extrabold rounded-lg cursor-pointer transition-all ${
                activeCategoryFilter === 'All'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              📂 All ({products.length})
            </button>
            {customCategories.map(cat => {
              const count = products.filter(p => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`px-2.5 py-1 text-[11px] font-extrabold rounded-lg cursor-pointer transition-all flex items-center gap-1 ${
                    activeCategoryFilter === cat
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[9px] px-1 rounded-xs font-mono font-bold ${
                      activeCategoryFilter === cat ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Catalog list viewport */}
          <div className="grid grid-cols-1 gap-2.5 max-h-[400px] overflow-y-auto pr-1">
            {(() => {
              const filtered =
                activeCategoryFilter === 'All'
                  ? products
                  : products.filter(p => p.category === activeCategoryFilter);

              if (filtered.length === 0) {
                return (
                  <div className="text-center py-12 bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-6">
                    <span className="text-2xl block mb-1">🏷️</span>
                    <p className="text-xs font-bold text-slate-600">No items under "{activeCategoryFilter}"</p>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-[220px] mx-auto leading-relaxed">
                      No loaded catalog products match this filter. Create items or change tags to see them here!
                    </p>
                  </div>
                );
              }

              return filtered.map((p) => (
                <div
                  key={p.id}
                  className="bg-white border border-slate-100 p-3 rounded-xl flex justify-between items-center shadow-xs transition-hover hover:border-slate-200"
                >
                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-slate-50 rounded-lg border border-slate-200 overflow-hidden shrink-0 relative">
                      <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs truncate max-w-[160px]">{p.title}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-mono text-[11px] font-semibold text-slate-700">
                          {shopConfig.currencySymbol}
                          {p.price.toLocaleString()}
                        </span>
                        <span className="text-[9px] text-emerald-800 border border-emerald-100 bg-emerald-50 px-1.5 py-0.5 rounded font-bold font-sans">
                          {p.category}
                        </span>
                      </div>

                      {/* Stock Controller & Automated Warning Notification Badge */}
                      <div className="flex items-center flex-wrap gap-2 mt-2">
                        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 gap-2">
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Qty:</span>
                          <button
                            type="button"
                            onClick={() => handleUpdateStock(p.id, Math.max(0, (p.stockRemaining ?? 10) - 1))}
                            className="w-4 h-4 rounded bg-slate-200 hover:bg-slate-300 active:scale-95 text-[10px] font-black flex items-center justify-center cursor-pointer select-none border border-slate-300"
                            title="Reduce stock quantity"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs font-black text-slate-800 min-w-[14px] text-center">
                            {p.stockRemaining ?? 10}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateStock(p.id, (p.stockRemaining ?? 10) + 1)}
                            className="w-4 h-4 rounded bg-slate-200 hover:bg-slate-300 active:scale-95 text-[10px] font-black flex items-center justify-center cursor-pointer select-none border border-slate-300"
                            title="Increase stock quantity"
                          >
                            +
                          </button>
                        </div>

                        {(p.stockRemaining ?? 10) <= 3 && (
                          <span className="inline-flex items-center gap-1.5 bg-amber-500 text-white font-extrabold text-[9px] uppercase px-2 py-0.5 rounded-md tracking-wider animate-pulse border border-amber-600/20 shadow-xs shadow-amber-500/20">
                            ⚠️ Low Stock ({p.stockRemaining ?? 10} left)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1.5 items-center">
                    <button
                      type="button"
                      onClick={() => handleToggleVisibility(p.id)}
                      className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-md cursor-pointer transition-all ${
                        p.isVisible !== false
                          ? 'bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200/50'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200'
                      }`}
                      title={
                        p.isVisible !== false
                          ? 'Visible on storefront - click to hide'
                          : 'Hidden on storefront - click to show'
                      }
                    >
                      {p.isVisible !== false ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-sky-500" />
                          <span>Shown</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleStock(p.id)}
                      className={`text-[10px] font-semibold px-2 py-1 rounded-md cursor-pointer transition-all ${
                        p.inStock
                          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/50'
                          : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200/50'
                      }`}
                    >
                      {p.inStock ? '✓ Live' : '📋 Restocking'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg cursor-pointer"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
