import { Link } from "react-router-dom";
import { useCart } from "../context/cart-context";
import { formatPrice, products } from "../types/products";

export default function CartPage() {
  const { items, totalPrice, removeItem, updateQuantity } = useCart();

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.slug === item.slug);
    return product ? [{ item, product }] : [];
  });

  return (
    <main className="px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-[1240px]">
        <Link
          to="/store"
          className="mb-6 inline-block text-xs font-bold uppercase tracking-[0.14em] text-sacim-blue hover:underline"
        >
          ← Continuar comprando
        </Link>
        <h1 className="mb-8 text-3xl text-sacim-blue-dark sm:text-4xl">Carrinho</h1>

        {lines.length === 0 ? (
          <p className="text-sacim-blue-dark">Seu carrinho está vazio.</p>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <ul className="grid gap-4">
              {lines.map(({ item, product }) => (
                <li
                  key={`${item.slug}-${item.size}`}
                  className="flex flex-wrap items-center gap-4 bg-[#E5E5E8] p-4"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-24 w-24 shrink-0 object-cover"
                  />
                  <div className="min-w-40 flex-1 text-sacim-blue-dark">
                    <p className="text-lg font-bold">{product.name}</p>
                    {item.size && <p className="text-sm">Tamanho: {item.size}</p>}
                    <p className="text-sm">{formatPrice(product.price)}</p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug, item.size)}
                      className="mt-2 text-xs font-bold uppercase text-sacim-blue underline"
                    >
                      Remover
                    </button>
                  </div>
                  <div className="flex items-center bg-white text-sacim-blue-dark">
                    <button
                      type="button"
                      aria-label="Diminuir quantidade"
                      disabled={item.quantity <= 1}
                      onClick={() => updateQuantity(item.slug, item.size, item.quantity - 1)}
                      className="h-9 w-9 font-bold hover:bg-sacim-blue hover:text-white disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-sacim-blue-dark"
                    >
                      −
                    </button>
                    <span className="w-9 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Aumentar quantidade"
                      onClick={() => updateQuantity(item.slug, item.size, item.quantity + 1)}
                      className="h-9 w-9 font-bold hover:bg-sacim-blue hover:text-white"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <aside
              className="rounded-lg border border-sacim-gray p-5 text-sacim-blue-dark"
              aria-label="Resumo do pedido"
            >
              <h2 className="mb-4 text-xl">Resumo da compra</h2>
              <ul className="grid gap-2 text-sm">
                {lines.map(({ item, product }) => (
                  <li
                    key={`${item.slug}-${item.size}`}
                    className="flex justify-between gap-3"
                  >
                    <span>
                      {item.quantity}× {product.name}
                      {item.size ? ` (${item.size})` : ""}
                    </span>
                    <span className="shrink-0">
                      {formatPrice(product.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex justify-between border-t border-sacim-blue-dark/30 pt-4 text-lg font-extrabold">
                <span>Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              
              <Link
                to="/checkout"
                className="mt-6 block w-full bg-sacim-yellow px-6 py-3 text-center text-xs font-bold uppercase tracking-wide text-sacim-blue-dark transition-colors hover:bg-sacim-blue-dark hover:text-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
              >
                Finalizar compra
              </Link><br></br>
              <p className="mt-2 text-sm text-sacim-blue-dark/80">
                OBS: a forma de pagamento é via PIX e a retirada do produto é feita na sala da SACIM (ou será informada posteriormente).
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
