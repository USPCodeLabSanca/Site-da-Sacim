import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Input from "../components/ui/input";
import { useCart } from "../context/cart-context";
import {
  EMAIL_ERROR,
  PHONE_ERROR,
  isValidEmail,
  isValidPhone,
} from "../utils/validators";
import { formatPrice } from "../types/products";
import qrPix from "../assets/qr-pix-placeholder.svg";

// Valores placeholder: substituir pelos dados reais da conta
const pixAccount = {
  holder: "Nome do Titular da Conta",
  bank: "Nome do Banco",
  qrcode: qrPix,
};

const labelClass =
  "grid gap-1.5 text-[10px] font-bold uppercase tracking-wide text-sacim-blue-dark";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = {
      email: isValidEmail(email) ? undefined : EMAIL_ERROR,
      phone: isValidPhone(phone) ? undefined : PHONE_ERROR,
    };
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.phone) return;
    // TODO: enviar { name, email, phone, items, totalPrice } + arquivo "comprovante" (new FormData(event.currentTarget)) para o backend
    clearCart();
    setSent(true);
  }

  return (
    <main className="px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-xl">
        <Link
          to={sent ? "/store" : "/cart"}
          className="mb-6 inline-block text-xs font-bold uppercase tracking-[0.14em] text-sacim-blue hover:underline"
        >
          {sent ? "← Voltar para a loja" : "← Voltar ao carrinho"}
        </Link>

        <div className="rounded-lg border-2 border-sacim-yellow bg-sacim-white p-4 shadow-[-6px_6px_12px_rgba(0,0,0,0.15)] p-5 pt-10">
          <h1 className="mb-6 text-3xl text-sacim-blue-dark sm:text-4xl text-center">
            Finalizar compra
          </h1>

          {items.length === 0 && !sent ? (
            <p className="text-sacim-blue-dark">
              Seu carrinho está vazio.{" "}
              <Link to="/store" className="text-sacim-blue underline">
                Ir para a loja
              </Link>
            </p>
          ) : sent ? (
            <div className="text-sacim-blue-dark" role="status">
              <p className="font-bold">Compra enviada!</p>
              <p className="mt-1 text-sm">
                Acompanhe o site e as redes sociais da SACIM para acompanhar a entrega do produto.
              </p>
              <Link to="/store" className="mt-4 inline-block text-sm text-sacim-blue underline">
                Voltar para a loja
              </Link>
            </div>
          ) : (
            <>
              <section
                className="mb-6 flex flex-col items-center gap-3 text-center text-sacim-blue-dark"
                aria-label="Pagamento via Pix"
              >
                <h2 className="text-xl">Pague com Pix</h2>
                <img
                  src={pixAccount.qrcode}
                  alt="QR Code Pix (placeholder)"
                  className="h-48 w-48"
                />
                <p className="text-sm">
                  <span className="font-bold">Titular:</span> {pixAccount.holder}
                </p>
                <p className="text-sm">
                  <span className="font-bold">Banco:</span> {pixAccount.bank}
                </p>
              </section>

              <form className="grid gap-5 p-6" onSubmit={handleSubmit}>
                <label className={labelClass}>
                  Nome
                  <Input
                    variant="rounded"
                    name="nome"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className={labelClass}>
                  E-mail de contato
                  <Input
                    variant="rounded"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={email}
                    aria-invalid={!!errors.email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                  />
                  {errors.email && (
                    <span className="text-xs font-normal normal-case tracking-normal text-red-600" role="alert">
                      {errors.email}
                    </span>
                  )}
                </label>
                <label className={labelClass}>
                  Telefone de contato
                  <Input
                    variant="rounded"
                    type="tel"
                    name="telefone"
                    required
                    autoComplete="tel"
                    placeholder="(00) 00000-0000"
                    value={phone}
                    aria-invalid={!!errors.phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                  />
                  {errors.phone && (
                    <span className="text-xs font-normal normal-case tracking-normal text-red-600" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </label>
                <label className={labelClass}>
                  Valor total
                  <Input variant="rounded" name="total" value={formatPrice(totalPrice)} readOnly />
                </label>
                <label className={labelClass}>
                  Comprovante de pagamento
                  <Input
                    variant="rounded"
                    type="file"
                    name="comprovante"
                    required
                    accept="image/*,application/pdf"
                    className="cursor-pointer file:mr-3 file:border-0 file:bg-transparent file:text-xs file:font-bold file:text-sacim-blue-dark"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-2 bg-sacim-yellow px-6 py-3 text-xs font-bold uppercase tracking-wide text-sacim-blue-dark transition-colors hover:bg-sacim-blue-dark hover:text-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark"
                >
                  Confirmar pedido
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
