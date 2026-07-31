import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-champagne-light px-6 text-center">
      <p className="overline-luxe">Erro 404</p>
      <h1 className="mt-4 font-serif text-5xl sm:text-6xl">
        Página <span className="gold-text italic">não encontrada</span>
      </h1>
      <p className="mt-5 max-w-md text-noir/55">
        A página que você procura pode ter sido movida ou não existe mais.
      </p>
      <Link
        href="/"
        className="btn-shine mt-9 rounded-full bg-gold-gradient bg-[length:200%_auto] px-9 py-4 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir shadow-gold-soft"
      >
        Voltar ao Início
      </Link>
    </main>
  )
}
