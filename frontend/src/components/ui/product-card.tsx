import productExampleImage from "../../assets/camisa-exemplo-loja.png";

type ProductCardProps = {
  category: string;
  name: string;
  price: string;
  soldOut?: boolean;
  href?: string;
};

function ProductCard({ category, name, price, soldOut = false, href = "#" }: ProductCardProps) {
  return (
    <article className="group min-w-0 overflow-hidden bg-transparent text-sacim-blue-dark transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative aspect-[4/5] bg-sacim-gray/30">
        <img
          className={`size-full object-cover object-center ${soldOut ? "grayscale" : ""}`}
          src={productExampleImage}
          alt={name}
        />
        {soldOut && (
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-sacim-blue-dark/90 px-3 py-2 text-center">
            <span className="font-display text-lg uppercase tracking-wide text-sacim-yellow">
              Esgotado
            </span>
          </div>
        )}

        <a
          href={href}
          className="absolute bottom-0 right-0 bg-sacim-yellow px-4 py-2 text-xs font-extrabold text-sacim-blue-dark transition-colors group-hover:bg-sacim-blue-dark group-hover:text-sacim-yellow group-focus-within:bg-sacim-blue-dark group-focus-within:text-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
        >
          Ver produto
        </a>
      </div>

      <div className="flex items-center justify-between gap-3 bg-transparent px-4 py-3">
        <div className="min-w-0">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-sacim-blue-dark/70">
            {category}
          </p>
          <p className="truncate font-extrabold text-sacim-blue-dark">{name}</p>
        </div>
        <span className="shrink-0 text-sm font-extrabold">{price}</span>
      </div>
    </article>
  );
}

export default ProductCard;