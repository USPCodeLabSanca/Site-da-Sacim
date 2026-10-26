import { useState } from "react";
import Input from "../components/ui/input";

function AdminPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("A autenticação ainda não está configurada.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
      <section
        className="w-full max-w-[440px] rounded-2xl border-[3px] border-sacim-blue-dark bg-white px-7 py-10 shadow-[3px_5px_0_rgb(25_20_100_/_24%)] sm:px-10 sm:py-12"
        aria-labelledby="admin-login-title"
      >
        <p className="mb-2 text-center text-xs font-extrabold uppercase tracking-[0.2em] text-sacim-blue">
          Área restrita
        </p>
        <h1
          id="admin-login-title"
          className="mb-10 text-center text-3xl uppercase text-sacim-blue-dark sm:text-4xl"
        >
          Login
        </h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="admin-email">
            Email
          </label>
          <Input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="Email"
            aria-label="Email"
            variant="rounded"
            required
            icon={
              <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m4 7 8 6 8-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />

          <label className="sr-only" htmlFor="admin-password">
            Senha
          </label>
          <Input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Senha"
            aria-label="Senha"
            variant="rounded"
            required
            icon={
              <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="4"
                  y="10"
                  width="16"
                  height="11"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M8 10V7a4 4 0 0 1 8 0v3"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="15.5" r="1" fill="currentColor" />
              </svg>
            }
          />

          <button
            className="mt-5 min-h-11 w-full bg-sacim-yellow px-5 py-3 font-sans text-sm font-extrabold text-sacim-blue-dark transition-colors hover:bg-sacim-yellow/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-blue disabled:cursor-not-allowed motion-reduce:transition-none"
            type="submit"
          >
            Entrar
          </button>
          {message && (
            <p className="text-center text-sm font-semibold text-sacim-blue-dark" role="status">
              {message}
            </p>
          )}
        </form>

        <div className="mt-4 text-right">
          <a
            className="text-sm font-semibold text-sacim-blue-dark underline-offset-4 transition-colors hover:text-sacim-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange"
            href="mailto:sacim.caaso@gmail.com?subject=Recupera%C3%A7%C3%A3o%20de%20senha%20do%20admin"
          >
            Esqueceu a senha?
          </a>
        </div>
      </section>
    </main>
  );
}

export default AdminPage;
