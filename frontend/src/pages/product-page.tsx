import { Link, useParams } from "react-router-dom";
import { products } from "../types/products";
import ImageCarousel from "../components/ui/image-carousel";

export default function ProductPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <main className="mx-auto max-w-[1240px] px-4 py-14">
        <p className="text-sacim-blue-dark">Produto não encontrado.</p>
        <Link to="/" className="mt-4 inline-block text-sacim-blue underline">
          Voltar para a loja
        </Link>
      </main>
    );
  }

  return (
    <main className="px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-[1240px]">
        <Link
          to="/store"
          className="mb-6 inline-block text-xs font-bold uppercase tracking-[0.14em] text-sacim-blue hover:underline"
        >
          ← Voltar para a loja
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          <ImageCarousel images={product.images} alt={product.name} />

          <div className="flex flex-col">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-sacim-blue-dark/70">
              {product.category}
            </p>
            <h1 className="text-3xl text-sacim-blue-dark sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-2xl font-extrabold text-sacim-blue-dark">
              {product.price}
            </p>

            {product.soldOut ? (
              <button
                type="button"
                className="mt-6 bg-sacim-yellow px-6 py-3 text-xs font-bold uppercase tracking-wide text-sacim-blue-dark transition-colors hover:bg-sacim-blue-dark hover:text-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
              >
                Demonstrar interesse
              </button>
            ) : (
              <button
                type="button"
                className="mt-6 bg-sacim-yellow px-6 py-3 text-xs font-bold uppercase tracking-wide text-sacim-blue-dark transition-colors hover:bg-sacim-blue-dark hover:text-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
              >
                Adicionar ao carrinho
              </button>
            )}

            <p className="mt-8 text-sm leading-relaxed text-sacim-blue-dark/80">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}