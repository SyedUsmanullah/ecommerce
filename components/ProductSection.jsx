import ProductCard from './ProductCard';

// Reusable titled product grid (Bridals / Formals / New In).
export default function ProductSection({ id, title, products, showViewAll = true }) {
  return (
    <section id={id} className="mx-auto max-w-8xl px-3 pt-16 md:px-6 md:pt-20">
      <h2 className="section-title mb-8 md:mb-10">{title}</h2>

      <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-5 md:gap-y-8">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>

      {showViewAll && (
        <div className="mt-10 flex justify-center">
          <a href="#" className="btn-ink">
            View All
          </a>
        </div>
      )}
    </section>
  );
}
