# Arquitetura Inicial

## Decisões

- A nova aplicação Ale Carrari usa Next.js App Router em `src/`, separada dos arquivos estáticos antigos da raiz.
- PostgreSQL é a fonte de verdade para catálogo, painel, encomendas, contatos e auditoria.
- Prisma concentra o modelo relacional e as migrações versionadas.
- Autenticação administrativa é própria, server-side e obrigatoriamente protegida por TOTP.
- Uploads serão integrados por uma camada de serviço na próxima etapa de imagens, mantendo Cloudinary substituível.

## Fluxo de Autenticação

```mermaid
flowchart TD
  A["Admin informa e-mail e senha"] --> B["Servidor valida senha com Argon2id"]
  B --> C{"2FA já ativo?"}
  C -- "Não" --> D["Cria desafio SETUP_TOTP"]
  D --> E["Gera segredo TOTP criptografado"]
  E --> F["Confirma código de 6 dígitos"]
  F --> G["Gera códigos de recuperação com hash"]
  G --> H["Cria sessão HttpOnly"]
  C -- "Sim" --> I["Cria desafio LOGIN_TOTP"]
  I --> J["Valida TOTP ou recuperação"]
  J --> H
  H --> K["Acesso ao /admin"]
```

## Camadas

- `src/lib/db.ts`: client Prisma singleton.
- `src/lib/auth/session.ts`: criação, leitura, revogação de sessão e CSRF.
- `src/lib/auth/challenge.ts`: desafios temporários de login e setup 2FA.
- `src/lib/auth/login.ts`: validação de credenciais e rate limit inicial.
- `src/lib/security/totp.ts`: geração de segredo, QR Code, validação TOTP e recuperação.
- `src/lib/security/audit.ts`: registro seguro de ações administrativas.
- `src/lib/auth/permissions.ts`: matriz inicial OWNER, ADMIN e EDITOR.

## Banco

O schema inicial inclui todos os modelos exigidos para a evolução:

- Administração: `AdminUser`, `AdminSession`, `AdminLoginChallenge`, `AdminRecoveryCode`, `LoginAttempt`, `PasswordResetToken`, `AuditLog`.
- Catálogo: `Product`, `ProductImage`, `Category`, `Color`, `ProductColor`.
- Encomendas: `Customer`, `OrderRequest`, `OrderRequestItem`, `OrderHistory`.
- Conteúdo: `ContactMessage`, `Testimonial`, `SiteSettings`, `FAQ`.

Valores monetários são armazenados em centavos (`Int`) para evitar ponto flutuante.
