import { useState } from "react";
import Input from "../components/ui/input";
import Pagination from "../components/ui/pagination";
import ProductCard from "../components/ui/product-card";

const products = [
  { category: "Vestuário", name: "Camiseta SACIM", price: "R$ 59,90" },
  { category: "Acessórios", name: "Caneca Oficial", price: "R$ 34,90" },
  { category: "Papelaria", name: "Agenda Acadêmica", price: "R$ 42,00", soldOut: true },
  { category: "Coleção", name: "Kit Bixo", price: "R$ 89,00" },
  { category: "Coleção", name: "Kit Veterano", price: "R$ 89,00" },
  { category: "Vestuário", name: "Camiseta SACIM Azul", price: "R$ 59,90" },
  { category: "Vestuário", name: "Camiseta SACIM Preta", price: "R$ 59,90" },
  { category: "Vestuário", name: "Moletom SACIM", price: "R$ 119,90" },
  { category: "Acessórios", name: "Ecobag SACIM", price: "R$ 24,90" },
  { category: "Acessórios", name: "Garrafa Oficial", price: "R$ 39,90" },
  { category: "Acessórios", name: "Chaveiro SACIM", price: "R$ 12,00" },
  { category: "Acessórios", name: "Boné SACIM", price: "R$ 45,00" },
  { category: "Papelaria", name: "Caderno SACIM", price: "R$ 22,00" },
  { category: "Papelaria", name: "Adesivos SACIM", price: "R$ 8,00" },
  { category: "Papelaria", name: "Marca-página SACIM", price: "R$ 5,00" },
  { category: "Coleção", name: "Kit Calouro", price: "R$ 75,00" },
  { category: "Coleção", name: "Kit Camiseta e Caneca", price: "R$ 84,90" },
  { category: "Acessórios", name: "Caneca Acrílica", price: "R$ 29,90" },
  { category: "Papelaria", name: "Agenda SACIM 2026", price: "R$ 42,00" },
  { category: "Coleção", name: "Kit Adesivos e Chaveiro", price: "R$ 18,00" },
];

const productsPerPage = 16;

function StorePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(products.length / productsPerPage);
  const visibleProducts = products.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage,
  );

  return (
    <main className="min-h-[55vh] px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-[1240px]">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-sacim-blue">
          SACIM
        </p>
        <div className="mb-8 flex w-full items-center justify-between gap-3">
          <h1 className="text-4xl text-sacim-blue-dark sm:text-5xl">Loja</h1>
          <a href="#" className="flex items-center"><img src={carrinho} alt="Carrinho" className="w-full max-w-[302px] object-contain" /></a>
        </div>
        <form
          className="grid gap-5 bg-[#f1f1f4] p-4 sm:p-5 md:grid-cols-[minmax(0,3fr)_minmax(180px,1fr)] md:gap-3"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="grid min-w-0 gap-1.5 text-[10px] font-bold uppercase tracking-wide text-sacim-blue-dark">
            Buscar produto
            <span className="relative">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-sacim-blue-dark/60"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.2 4.2" />
              </svg>
              <Input
                className="pl-9"
                type="search"
                name="produto"
                placeholder="Ex.: camiseta, caneca..."
                aria-label="Buscar produto"
              />
            </span>
          </label>

          <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wide text-sacim-blue-dark">
            Filtrar por categoria
            <select
              className="min-h-11 w-full appearance-none border border-transparent bg-white px-3 py-2 font-sans text-sm font-normal normal-case tracking-normal text-sacim-blue-dark outline-none focus:border-sacim-blue focus-visible:ring-2 focus-visible:ring-sacim-blue/30"
              name="categoria"
              defaultValue="todas"
            >
              <option value="todas">Todos</option>
              <option value="vestuario">Vestuário</option>
              <option value="acessorios">Acessórios</option>
              <option value="papelaria">Papelaria</option>
            </select>
          </label>
        </form>

        <section className="mt-10" aria-labelledby="produtos-destaque">
          <div className="mb-6 flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sacim-blue">
                Coleção SACIM
              </p>
              <h2 id="produtos-destaque" className="mt-2 text-3xl text-sacim-blue-dark">
                Produtos em destaque
              </h2>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.slug}
                category={product.category}
                name={product.name}
                price={product.price}
                image={product.images[0]}
                soldOut={product.soldOut}
                href={`/produto/${product.slug}`}
              />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </section>
      </div>
    </main>
  );
}

export default StorePage;