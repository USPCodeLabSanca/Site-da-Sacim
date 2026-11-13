import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import Input from "../components/ui/input";
import { products } from "../types/products";
import { EMAIL_ERROR, isValidEmail } from "../utils/validators";

export default function InterestPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [emailError, setEmailError] = useState<string>();

  if (!product) {
    return (
      <main className="mx-auto max-w-[1240px] px-4 py-14">
        <p className="text-sacim-blue-dark">Produto não encontrado.</p>
        <Link to="/store" className="mt-4 inline-block text-sacim-blue underline">
          Voltar para a loja
        </Link>
      </main>
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setEmailError(EMAIL_ERROR);
      return;
    }
    // TODO: enviar { name, product: product.name, email } para o backend
    setSent(true);
  }

  const labelClass =
    "grid gap-1.5 text-[10px] font-bold uppercase tracking-wide text-sacim-blue-dark";

  return (
    <main className="px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-xl">
        <Link
          to={`/produto/${product.slug}`}
          className="mb-6 inline-block text-xs font-bold uppercase tracking-[0.14em] text-sacim-blue hover:underline"
        >
          ← Voltar para o produto
        </Link>
        <h1 className="mb-2 text-3xl text-sacim-blue-dark sm:text-4xl">
          Demonstrar interesse
        </h1>
        <p className="mb-8 text-sm text-sacim-blue-dark/80">
          Deixe seus dados e avisaremos quando este produto estiver disponível.
        </p>

        {sent ? (
          <div className="bg-[#E5E5E8] rounded-md p-5 text-sacim-blue-dark" role="status">
            <p className="font-bold">Interesse registrado!</p>
            <p className="mt-1 text-sm">
              Se tivemos atualizações sobre o produto, entraremos em contato pelo e-mail informado.
            </p>
            <Link to="/store" className="mt-4 inline-block text-sm text-sacim-blue underline">
              Voltar para a loja
            </Link>
          </div>
        ) : (
          <form className="grid gap-5 rounded-md bg-[#E5E5E8] p-4 sm:p-5" onSubmit={handleSubmit}>
            <label className={labelClass}>
              Nome
              <Input
                name="nome"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className={labelClass}>
              Produto
              <Input name="produto" value={product.name} readOnly />
            </label>
            <label className={labelClass}>
              E-mail de contato
              <Input
                type="email"
                name="email"
                required
                value={email}
                aria-invalid={!!emailError}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError(undefined);
                }}
              />
              {emailError && (
                <span className="text-xs font-normal normal-case tracking-normal text-red-600" role="alert">
                  {emailError}
                </span>
              )}
            </label>
            <button
              type="submit"
              className="mt-2 bg-sacim-yellow px-6 py-3 text-xs font-bold uppercase tracking-wide text-sacim-blue-dark transition-colors hover:bg-sacim-blue-dark hover:text-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
            >
              Enviar
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
