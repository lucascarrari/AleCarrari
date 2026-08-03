# Ale Carrari - Catálogo e Encomendas

Sistema em desenvolvimento para catálogo de bolsas sob encomenda da marca **Ale Carrari**. A proposta é funcionar como uma vitrine profissional com solicitação salva no banco antes do envio para WhatsApp, sem checkout ou pagamento online.

Esta primeira etapa entrega a base de arquitetura, banco de dados e autenticação administrativa. Os arquivos HTML/CSS/JS antigos foram preservados temporariamente na raiz como referência histórica, mas a nova aplicação usa Next.js em `src/`.

## Stack

- Next.js com App Router
- React e TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma ORM
- Autenticação administrativa no servidor
- Argon2id para senhas
- TOTP obrigatório para administradores
- Cookies HttpOnly com SameSite
- Zod para validação

## Estrutura

```txt
src/app                  Rotas públicas e administrativas do App Router
src/lib/auth             Sessões, desafios de login, permissões e autenticação
src/lib/security         Hashing, criptografia, TOTP, auditoria e contexto HTTP
src/lib/validations      Schemas Zod
prisma/schema.prisma     Modelo relacional completo
prisma/migrations        Migração inicial PostgreSQL
prisma/seed.ts           Dados iniciais de base
scripts/create-owner.ts  Criação segura do primeiro OWNER
```

## Configuração Local

1. Instale as dependências:

```bash
npm install
```

2. Copie `.env.example` para `.env` e preencha apenas valores locais.

3. Gere uma chave de 32 bytes em base64 para `TOTP_ENCRYPTION_KEY`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

4. Configure `DATABASE_URL` apontando para PostgreSQL.

5. Rode migrações e seed:

```bash
npm run db:migrate
npm run db:seed
```

6. Crie o primeiro proprietário:

```bash
npm run admin:create-owner
```

7. Inicie o projeto:

```bash
npm run dev
```

Depois, acesse `/admin/login`. O primeiro login exige configuração de 2FA antes de liberar o painel.

## Segurança Implementada Nesta Etapa

- Nenhuma senha administrativa fica no código.
- Senhas são armazenadas com Argon2id.
- Login cria apenas um desafio temporário; a sessão real só nasce após TOTP.
- Segredo TOTP é criptografado com AES-256-GCM.
- Códigos de recuperação são armazenados como hash.
- Sessões usam cookie HttpOnly, Secure em produção e SameSite=Lax.
- Tentativas de login são registradas e limitadas.
- Auditoria inicial cobre falha de login, login bem-sucedido, ativação de 2FA, logout e uso de recuperação.
- `/admin` recebe `noindex` e middleware de proteção.
- Headers básicos de segurança e CSP foram configurados.

## Variáveis

Use `.env.example` como referência. Nunca versionar `.env` ou credenciais reais.

Variáveis principais:

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `AUTH_SECRET`
- `TOTP_ENCRYPTION_KEY`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `EMAIL_*`

## Próximas Etapas

1. Controle de permissões aplicado às ações administrativas.
2. CRUD de categorias.
3. CRUD de cores.
4. CRUD de bolsas.
5. Upload Cloudinary com validação servidor.
6. Catálogo público e página de produto.
7. Formulário de encomenda com persistência e WhatsApp.
8. Testes unitários e de integração dos fluxos críticos.
