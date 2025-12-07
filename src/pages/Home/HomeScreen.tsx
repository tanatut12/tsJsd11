import { FC } from "react";
import { IProduct } from "../../interfaces/product.interface";
import { PRODUCT_CATEGORY } from "../../constants/enum/product.enum";
import ProductCard from "../../components/Cards/ProductCard";

interface IProps {
  products: IProduct[];
  handleFilter: (filter: PRODUCT_CATEGORY) => void;
  handleActiveFilter: (active: boolean) => void;
  currentFilter: PRODUCT_CATEGORY | null;
  currentActiveFilter: boolean;
}

const HomeScreen: FC<IProps> = ({
  products,
  handleFilter,
  handleActiveFilter,
  currentFilter,
  currentActiveFilter,
}) => {
  const categories = Object.values(PRODUCT_CATEGORY);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          Product <span className="text-cyan-400">Catalog</span>
        </h1>
        <p className="text-gray-400">
          Browse our amazing collection of products
        </p>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto mb-8 space-y-4">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleFilter(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                currentFilter === category
                  ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Active Filter */}
        <div className="flex gap-2">
          <button
            onClick={() => handleActiveFilter(true)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              currentActiveFilter
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                : "bg-white/10 text-gray-300 hover:bg-white/20"
            }`}
          >
            ✓ Active
          </button>
          <button
            onClick={() => handleActiveFilter(false)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              !currentActiveFilter
                ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
                : "bg-white/10 text-gray-300 hover:bg-white/20"
            }`}
          >
            ✗ Inactive
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Product Count */}
      <div className="max-w-7xl mx-auto mt-8 text-center">
        <p className="text-gray-500">
          Showing{" "}
          <span className="text-cyan-400 font-semibold">{products.length}</span>{" "}
          products
        </p>
      </div>
    </div>
  );
};

export default HomeScreen;
