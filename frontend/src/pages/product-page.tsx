import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatPrice, products } from "../types/products";
import ImageCarousel from "../components/ui/image-carousel";
import carrinho from "../assets/carrinho.svg";
import { useCart } from "../context/cart-context";

const sizes = ["P", "M", "G", "GG"];

export default function ProductPage() {
  const { slug } = useParams();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem, totalItems } = useCart();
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
  const canAdd = !isClothing || selectedSize !== null;

  function handleAddToCart() {
    if (!product || !canAdd) return;
    addItem(product.slug, isClothing ? selectedSize : null, quantity);
    setQuantity(1);
    setAdded(true);
  }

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
          <Link
            to="/cart"
            className="relative inline-block"
            aria-label={`Carrinho, ${totalItems} ${totalItems === 1 ? "item" : "itens"}`}
          >
            <img src={carrinho} alt="" className="h-8 w-8 object-contain" />
            {totalItems > 0 && (
              <span className="absolute -right-2 -bottom-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-sacim-blue px-1 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="mx-auto w-full max-w-md">
            <ImageCarousel images={product.images} alt={product.name} />
          </div>

          <div className="flex flex-col">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-sacim-gray-dark/70">
              {product.category}
            </p>
            <h1 className="text-3xl text-sacim-blue-dark sm:text-4xl">
              {product.name}
              {product.soldOut && (
                <span className="ml-3 text-sacim-blue-dark"><br></br>(ESGOTADO)</span>
              )}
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
                    onClick={() => {
                      setSelectedSize(size);
                      setAdded(false);
                    }}
                    className={`flex h-10 w-10 items-center justify-center border-2 rounded-xs text-sm font-bold transition-colors ${
                      selectedSize === size
                        ? "border-sacim-blue-dark bg-sacim-blue-dark text-white"
                        : "border-sacim-gray bg-transparent text-sacim-blue-dark hover:bg-sacim-blue-dark hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            )}
            {product.soldOut ?(<p></p>): (<p className="mt-4 text-2xl font-extrabold text-sacim-blue-dark">
              {formatPrice(product.price)}
            </p> )}
            

            {product.soldOut ? (
              <Link
                to={`/interesse/${product.slug}`}
                className="mt-6 self-start bg-sacim-yellow px-6 py-3 text-xs font-bold uppercase tracking-wide text-sacim-blue-dark transition-colors hover:bg-sacim-blue-dark hover:text-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
              >
                Demonstrar interesse
              </Link>
            ) : (
              <>
                <div className="mt-6 flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-sacim-blue-dark">
                    Quantidade
                  </span>
                  <div className="flex items-center border border-sacim-gray rounded-xs text-sacim-blue-dark">
                    <button
                      type="button"
                      aria-label="Diminuir quantidade"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="h-10 w-10 text-lg font-bold hover:bg-sacim-blue-dark hover:text-white disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-sacim-blue-dark"
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-sm font-bold" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Aumentar quantidade"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="h-10 w-10 text-lg font-bold hover:bg-sacim-blue-dark hover:text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!canAdd}
                  onClick={handleAddToCart}
                  className="mt-4 self-start bg-sacim-yellow px-6 py-3 text-xs font-bold uppercase tracking-wide text-sacim-blue-dark transition-colors hover:bg-sacim-blue-dark hover:text-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-sacim-yellow disabled:hover:text-sacim-blue-dark"
                >
                  Adicionar ao carrinho
                </button>
                {!canAdd && (
                  <p className="mt-2 text-xs text-sacim-blue-dark/70">
                    Selecione um tamanho para adicionar.
                  </p>
                )}
                {added && (
                  <p className="mt-2 text-sm font-bold text-sacim-blue-dark" role="status">
                    Adicionado ao carrinho!{" "}
                    <Link to="/cart" className="underline">
                      Ver carrinho
                    </Link>
                  </p>
                )}
              </>
            )}

            
          </div>
        </div>
      </div>
    </main>
  );
}