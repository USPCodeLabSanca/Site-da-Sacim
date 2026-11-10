import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../types/products";
import ImageCarousel from "../components/ui/image-carousel";
import carrinho from "../assets/carrinho.svg";

const sizes = ["P", "M", "G", "GG"];

export default function ProductPage() {
  const { slug } = useParams();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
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

  const isClothing = product.category === "Vestuário";

  return (
    <main className="px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-6 flex w-full items-center justify-between gap-3">
          <Link
            to="/store"
            className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-sacim-blue hover:underline"
          >
            ← Voltar para a loja
          </Link>
          <a href="#">
            <img src={carrinho} alt="Carrinho" className="w-full max-w-[300px] object-contain" />
          </a>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="mx-auto w-full max-w-md">
            <ImageCarousel images={product.images} alt={product.name} />
          </div>

          <div className="flex flex-col">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-sacim-gray/70">
              {product.category}
            </p>
            <h1 className="text-3xl text-sacim-blue-dark sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-8 text-sm leading-relaxed text-sacim-blue-dark/80">
              {product.description}
            </p>
            {isClothing && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-sacim-blue-dark">
                Tamanho
              </p>
              <div className="flex gap-2" role="radiogroup" aria-label="Tamanho">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex h-10 w-10 items-center justify-center border-1  border-sacim-blue-dark text-sm font-bold transition-colors ${
                      selectedSize === size
                        ? "bg-sacim-blue-dark text-white"
                        : "bg-transparent text-sacim-blue-dark"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            )}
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

            
          </div>
        </div>
      </div>
    </main>
  );
}