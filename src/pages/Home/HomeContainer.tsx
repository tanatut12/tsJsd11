import { useState, useEffect } from "react";
import HomeScreen from "./HomeScreen";
import { PRODUCT_CATEGORY } from "../../constants/enum/product.enum";
import { productMockData } from "../../constants/data/product.mock.data";
import { IProduct } from "../../interfaces/product.interface";

const HomeContainer = () => {
  const [filter, setFilter] = useState<PRODUCT_CATEGORY | null>(null);

  const [activeFilter, setActiveFilter] = useState<boolean>(true);
  const [products, setProducts] = useState<IProduct[]>([]);

  const handleFilter = (filter: PRODUCT_CATEGORY) => {
    setFilter(filter);
  };

  const handleActiveFilter = (active: boolean) => {
    setActiveFilter(active);
  };

  const filterProducts = () => {
    const filtered = productMockData.filter((product) => {
      const matchCategory = filter === null || product.category === filter;
      const matchActive = product.isActive === activeFilter;
      return matchCategory && matchActive;
    });
    setProducts(filtered);
  };

  useEffect(() => {
    filterProducts();
  }, [filter, activeFilter]);

  return (
    <HomeScreen
      products={products}
      handleFilter={handleFilter}
      handleActiveFilter={handleActiveFilter}
      currentFilter={filter}
      currentActiveFilter={activeFilter}
    />
  );
};

export default HomeContainer;
