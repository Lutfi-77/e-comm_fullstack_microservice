import FilterPanel from './FilterPanel';
import ProductPanel from './ProductPanel';

function ProductSection() {
  return (
    <section className="products">
      <div className="flex gap-3 relative items-start">
        <FilterPanel />
        <ProductPanel />
      </div>
    </section>
  );
}

export default ProductSection;
