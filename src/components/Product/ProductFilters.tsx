import React from 'react';
import { X, Filter } from 'lucide-react';

export interface FilterState {
  sortBy: string;
  category: string;
  subcategory: string;
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
}

interface ProductFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: Partial<FilterState>) => void;
  onClearFilters: () => void;
  isOpen: boolean;
  onToggle: () => void;
  totalProducts: number;
}

const NAVBAR_TOP = 'top-16'; // 64px tall header
const SIDEBAR_HEIGHT = 'h-[calc(100vh-4rem)]'; // viewport height minus 4rem (header)
const SIDEBAR_WIDTH = 'w-80'; // sidebar width matching ml-80 content indent

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  isOpen,
  onToggle,
  totalProducts,
}) => {
  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'men', label: 'Men' },
    { value: 'women', label: 'Women' },
    { value: 'kids', label: 'Kids' }
  ];
  const subcategories = [
    { value: '', label: 'All Items' },
    { value: 'jackets', label: 'Jackets' },
    { value: 'dresses', label: 'Dresses' },
    { value: 't-shirts', label: 'T-Shirts' },
    { value: 'pants', label: 'Pants' },
    { value: 'tops', label: 'Tops' },
    { value: 'sweaters', label: 'Sweaters' }
  ];
  const sizes = ['XS','S','M','L','XL','XXL','28','30','32','34','36','38','2-3Y','4-5Y','6-7Y','8-9Y','10-11Y'];
  const colors = ['Black','White','Blue','Red','Green','Yellow','Pink','Grey','Navy','Beige','Khaki','Light Blue','Cream'];
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'popular', label: 'Most Popular' }
  ];

  const handlePriceChange = (index: number, value: string) => {
    const newPriceRange = [...filters.priceRange] as [number, number];
    newPriceRange[index] = parseInt(value) || 0;
    onFiltersChange({ priceRange: newPriceRange });
  };

  const handleSizeToggle = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    onFiltersChange({ sizes: newSizes });
  };

  const handleColorToggle = (color: string) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color];
    onFiltersChange({ colors: newColors });
  };

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={onToggle}
          className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <Filter className="w-4 h-4" />
          <span>Filters</span>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {totalProducts}
          </span>
        </button>
      </div>
      {/* Sidebar (fixed below header) */}
      <div className={`
        fixed left-0 z-50 ${SIDEBAR_WIDTH} bg-white shadow-lg transition-transform duration-300
        ${NAVBAR_TOP} ${SIDEBAR_HEIGHT}
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="p-6 h-full overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Filters</h2>
            <div className="flex items-center space-x-2">
              <button onClick={onClearFilters} className="text-sm text-blue-600 hover:text-blue-800">
                Clear All
              </button>
              <button
                onClick={onToggle}
                className="lg:hidden p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="mb-6 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              Showing <span className="font-medium">{totalProducts}</span> products
            </p>
          </div>
          <div className="mb-6">
            <h3 className="font-medium mb-3">Sort By</h3>
            <select
              value={filters.sortBy}
              onChange={e => onFiltersChange({ sortBy: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <div className="mb-6">
            <h3 className="font-medium mb-3">Category</h3>
            <div className="space-y-2">
              {categories.map(category => (
                <label key={category.value} className="flex items-center">
                  <input
                    type="radio"
                    name="category"
                    value={category.value}
                    checked={filters.category === category.value}
                    onChange={(e) => onFiltersChange({ category: e.target.value })}
                    className="mr-2"
                  />
                  <span className="text-sm">{category.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="mb-6">
            <h3 className="font-medium mb-3">Type</h3>
            <div className="space-y-2">
              {subcategories.map(subcategory => (
                <label key={subcategory.value} className="flex items-center">
                  <input
                    type="radio"
                    name="subcategory"
                    value={subcategory.value}
                    checked={filters.subcategory === subcategory.value}
                    onChange={e => onFiltersChange({ subcategory: e.target.value })}
                    className="mr-2"
                  />
                  <span className="text-sm">{subcategory.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="mb-6">
            <h3 className="font-medium mb-3">Price Range</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.priceRange[0] || ''}
                  onChange={e => handlePriceChange(0, e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded"
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.priceRange[1] || ''}
                  onChange={e => handlePriceChange(1, e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {[{label:'Under ₹1000', range:[0,1000]},{label:'₹1000-₹2000',range:[1000,2000]},{label:'₹2000-₹3000',range:[2000,3000]},{label:'Above ₹3000',range:[3000,10000]}].map(preset => (
                  <button
                    key={preset.label}
                    onClick={() => onFiltersChange({ priceRange: preset.range as [number, number] })}
                    className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full"
                  >{preset.label}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="mb-6">
            <h3 className="font-medium mb-3">Sizes</h3>
            <div className="flex flex-wrap gap-2">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => handleSizeToggle(size)}
                  className={`px-3 py-1 text-sm border rounded ${
                    filters.sizes.includes(size)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-600'
                  }`}
                >{size}</button>
              ))}
            </div>
          </div>
          <div className="mb-6">
            <h3 className="font-medium mb-3">Colors</h3>
            <div className="flex flex-wrap gap-2">
              {colors.map(color => (
                <button
                  key={color}
                  onClick={() => handleColorToggle(color)}
                  className={`px-3 py-1 text-sm border rounded ${
                    filters.colors.includes(color)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-600'
                  }`}
                >{color}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* MOBILE OVERLAY */}
      {isOpen && (
        <div
          className={`fixed left-0 right-0 bottom-0 z-40 bg-black bg-opacity-50 lg:hidden ${NAVBAR_TOP}`}
          onClick={onToggle}
        />
      )}
    </>
  );
};

export default ProductFilters;
