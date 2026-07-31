# ✨ Dona Lingerie — Website Premium + Painel Administrativo

E-commerce de luxo para a marca **Dona Lingerie**, com loja virtual completa, serviço exclusivo de
atendimento domiciliar com consultora, consultoria personalizada e um painel administrativo
completo — tudo pronto para produção.

> _"Experimente elegância, conforto e exclusividade sem sair de casa."_

---

## 🛠 Stack

| Área | Tecnologia |
|---|---|
| Framework | **Next.js 15** (App Router) + **TypeScript** |
| Estilo | **Tailwind CSS** + design system próprio (ouro, champanhe, noir) |
| Animações | **Framer Motion**, **GSAP ScrollTrigger**, **Lenis Smooth Scroll** |
| Backend/DB | **Supabase** (PostgreSQL + Auth + RLS) |
| Imagens | **Cloudinary** (nenhuma imagem de produto fica no projeto) |
| Pagamentos | **Mercado Pago** (Preference API + Webhook) |
| Mensagens | **WhatsApp** (deep links `wa.me` personalizados) |
| Deploy | **Vercel** |

## ✨ Funcionalidades

### Site público
- **Hero cinematográfico** — entrada animada com GSAP + Framer Motion, parallax, seda champagne e brilhos dourados
- **Seção diferencial** — "Uma Boutique de Lingerie na Sua Casa" em 5 passos animados
- **Loja virtual** — 7 categorias, filtros por categoria/tamanho, ordenação, busca
- **Página de produto** — galeria com zoom + lightbox, tabela de medidas, avaliações com moderação, favoritos, compartilhamento, JSON-LD
- **Carrinho + Favoritos** — persistentes (localStorage), drawer em glassmorphism
- **Checkout** — cupons de desconto, pagamento via Mercado Pago ou pedido pelo WhatsApp
- **Agendamento de visita** — formulário completo → salva no Supabase → mensagem automática de WhatsApp
- **Consultoria personalizada** — quiz de 5 etapas com recomendações automáticas de produtos
- **Depoimentos** — carrossel elegante com autoplay
- **Instagram, Clube VIP, botão flutuante WhatsApp** em todas as páginas
- **Modo Férias** — aviso em todo o site quando ativado

### Painel administrativo (`/admin`)
- Login seguro via **Supabase Auth** + middleware + recuperação de senha
- **Dashboard** — produtos, agendamentos, faturamento, mais vistos, últimos pedidos
- **Produtos** — CRUD completo com upload de fotos direto para o **Cloudinary**
- **Banners & Home** — troque imagens, textos e botões da Home sem código
- **Agendamentos** — filtros por status (pendente/confirmado/concluído/cancelado)
- **Depoimentos** — adicionar, editar, aprovar/ocultar, vincular a produtos
- **Cupons** — percentual ou valor fixo, com validade
- **Configurações** — WhatsApp, redes sociais, endereço, horários e **Modo Férias ON/OFF**

---

## 🚀 Setup (10 minutos)

### 1. Instalar dependências

```bash
npm install
cp .env.example .env.local
```

### 2. Supabase

1. Crie um projeto gratuito em [supabase.com](https://supabase.com)
2. Abra **SQL Editor** e execute o conteúdo de [`supabase/schema.sql`](supabase/schema.sql)
3. Em **Authentication → Users → Add user**, crie a administradora (e-mail + senha)
4. Cadastre-a como admin (SQL Editor):

```sql
insert into public.admins (email) values ('seu-email@dominio.com');
```

5. Copie as chaves em **Settings → API** para o `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

> 💡 Sem o Supabase configurado, o site **funciona em modo demonstração** com conteúdo de exemplo —
> ideal para testar o visual antes de conectar o banco.

### 3. Cloudinary

1. Crie uma conta em [cloudinary.com](https://cloudinary.com)
2. Em **Dashboard**, copie:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=seu-cloud-name
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
CLOUDINARY_FOLDER=dona-lingerie
```

As fotos enviadas pelo painel (`/admin/produtos`) vão direto para o Cloudinary.

### 4. Mercado Pago

1. Em [mercadopago.com.br/developers](https://www.mercadopago.com.br/developers), copie seu **Access Token** de produção:

```env
MP_ACCESS_TOKEN=APP_USR-...
```

2. Após o deploy, o webhook já está pronto em:
   `https://SEU-DOMINIO/api/webhooks/mercadopago`

> O cliente também pode sempre finalizar pelo **WhatsApp**, sem depender do gateway.

### 5. Rodar

```bash
npm run dev      # desenvolvimento → http://localhost:3000
npm run build    # build de produção
npm start        # servidor de produção
```

- Site: `http://localhost:3000`
- Admin: `http://localhost:3000/admin/login`

---

## ☁️ Deploy na Vercel

1. Suba o repositório para o GitHub
2. **Import Project** na [Vercel](https://vercel.com) — a configuração é automática (framework Next.js detectado)
3. Em **Environment Variables**, cole todas as variáveis do `.env.local`
4. Defina `NEXT_PUBLIC_SITE_URL=https://seu-dominio.com.br` (usada em SEO, sitemap e callbacks do Mercado Pago)
5. Deploy ✅

Nenhuma dependência local: banco no Supabase, imagens no Cloudinary, tudo serverless.

---

## 🗂 Estrutura

```
├── supabase/schema.sql          # Banco completo: tabelas + RLS + seeds
├── public/images/               # Apenas assets de marca (hero, og)
└── src/
    ├── middleware.ts            # Proteção /admin + sessão Supabase
    ├── actions/                 # Server Actions (CRUD, agendamentos, cupons...)
    ├── lib/
    │   ├── supabase/            # Clients (browser, server, admin, middleware)
    │   ├── data.ts              # Camada de dados com fallback p/ demo
    │   ├── constants.ts         # Marca, categorias, textos padrão
    │   └── ...                  # cloudinary, mercadopago, utils, types
    ├── components/
    │   ├── layout/              # Navbar, Footer, CartDrawer, WhatsAppFloat
    │   ├── home/                # Hero, Diferenciais, VIP, Depoimentos...
    │   ├── shop/                # Cards, galeria, filtros, reviews
    │   └── admin/               # Sidebar, formulários, tabelas
    └── app/
        ├── (site)/              # Todas as páginas públicas
        ├── admin/               # Login + painel protegido (route group)
        ├── api/                 # checkout (MP), webhook, upload Cloudinary
        ├── sitemap.ts robots.ts # SEO
        └── layout.tsx           # Fontes, metadata, providers
```

## 🔐 Segurança

- **Row Level Security** em todas as tabelas (leitura pública restrita, escrita só admin)
- Função `is_admin()` via `security definer` — checagem pela tabela `admins`
- Cupons nunca são expostos: validação via RPC `validate_coupon`
- Painel protegido por **middleware** + verificação server-side em cada Server Action
- `SUPABASE_SERVICE_ROLE_KEY` e segredos usados **apenas no servidor**

## 🎯 Performance & SEO

- Fontes auto-hospedadas via `next/font` (Playfair Display, Cormorant Garamond, Inter, Poppins)
- `next/image` em todas as imagens; ISR de 60s nas páginas de catálogo
- Open Graph + Twitter Cards, `sitemap.xml`, `robots.txt`, `manifest`, JSON-LD (Organization, Store, Product)
- Animações com `transform`/`opacity` (GPU) e `prefers-reduced`-friendly
- Bundle inicial compartilhado: **~102 kB**

---

## 📱 Fluxos principais

**Agendamento:** cliente preenche o formulário → salvo no Supabase (`appointments`) →
tela de confirmação com botão que abre o WhatsApp com mensagem automática →
admin confirma/gerencia em `/admin/agendamentos`.

**Compra:** carrinho → checkout com dados + cupom → **Mercado Pago** (webhook marca como pago)
ou **WhatsApp** (pedido registrado como pendente) → tudo visível no Dashboard.

**Modo férias:** toggle em `/admin/configuracoes` → site exibe aviso e substitui o
formulário de agendamento pela mensagem + botão de WhatsApp.

---

Feito com elegância para a **Dona Lingerie** 🤍
