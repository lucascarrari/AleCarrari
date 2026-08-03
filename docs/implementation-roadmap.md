# Roadmap de Implementacao - Ale Carrari

Este roadmap foi montado a partir do prompt inicial do projeto e do estado atual do codigo. A ideia e seguir em etapas funcionais, sempre deixando cada bloco utilizavel antes de passar para o proximo.

## Estado Atual

### Concluido

- [x] Projeto Next.js com App Router
- [x] React, TypeScript e Tailwind CSS
- [x] PostgreSQL local configurado
- [x] Prisma ORM configurado
- [x] Schema Prisma com os modelos principais
- [x] Migracao inicial aplicada
- [x] Seed inicial com categorias, cores, depoimentos, FAQs, produtos e imagens locais
- [x] Autenticacao administrativa com e-mail e senha
- [x] Senhas com Argon2id
- [x] 2FA TOTP obrigatorio
- [x] QR Code e chave manual para configurar 2FA
- [x] Codigos de recuperacao com hash
- [x] Sessao administrativa em cookie HttpOnly
- [x] OWNER inicial criado por comando seguro
- [x] Painel `/admin` protegido
- [x] Auditoria inicial para login, falha de login, logout e 2FA
- [x] Identidade visual verde/dourada aplicada
- [x] Home publica
- [x] Catalogo publico
- [x] Pagina de detalhes de produto
- [x] 8 bolsas cadastradas no banco
- [x] 19 imagens de bolsas cadastradas no banco
- [x] Layout administrativo real com sidebar, header, breadcrumbs e logout
- [x] Navegacao administrativa com visibilidade por papel
- [x] Controle de permissao no backend para paginas e actions administrativas
- [x] Dashboard administrativo com contagens reais e atividades recentes
- [x] CRUD administrativo de categorias
- [x] CRUD administrativo de cores
- [x] Auditoria de categorias e cores
- [x] Testes automatizados iniciais para permissoes, slug, validacoes e bloqueio de exclusao

### Parcial

- [ ] Dashboard administrativo: base real concluida; graficos e listas operacionais de encomendas/contatos entram nas etapas 9 e 10.
- [ ] Catalogo: possui busca, categoria e ordenacao, mas faltam filtro por cor, faixa de preco, destaque, paginacao/carregamento progressivo e loading states.
- [ ] Pagina de produto: exibe dados e imagens, mas falta galeria interativa, miniaturas clicaveis, ampliacao, selecao obrigatoria de cor, quantidade e produtos relacionados.
- [ ] Auditoria: login, 2FA, categorias e cores registrados; faltam produtos, uploads, encomendas, contatos e configuracoes futuras.
- [ ] Permissoes: aplicadas na base admin, categorias e cores; faltam os modulos futuros.

## Etapa 3 - Base Administrativa Real

Objetivo: transformar o painel em uma ferramenta de gestao, protegida por permissoes.

- [x] Criar layout administrativo com sidebar
- [x] Criar navegacao interna do painel
- [x] Aplicar controle de permissao no backend
- [x] Criar helper `requirePermission`
- [x] Registrar auditoria para acoes administrativas
- [x] Melhorar dashboard com cards reais
- [x] Criar estados vazios, erro e sucesso

Entrega da etapa: painel organizado, com base segura para CRUDs.

## Etapa 4 - Categorias e Cores

Objetivo: permitir gerenciar as bases necessarias para cadastrar bolsas.

- [x] CRUD de categorias
- [x] Criar categoria
- [x] Editar categoria
- [x] Ativar/desativar categoria
- [x] Ordenar categoria
- [x] Imagem de capa da categoria
- [x] Bloquear exclusao de categoria em uso
- [x] CRUD de cores
- [x] Criar cor
- [x] Editar cor
- [x] Ativar/desativar cor
- [x] Definir hexadecimal
- [x] Imagem/amostra opcional
- [x] Ordenar cores
- [x] Bloquear exclusao de cor em uso
- [x] Auditoria de categorias e cores

Entrega da etapa: categorias e cores administraveis pelo painel.

## Etapa 5 - Cadastro de Bolsas

Objetivo: permitir que o OWNER/ADMIN/EDITOR cadastre e publique produtos sem editar codigo.

- [ ] Listagem administrativa de bolsas
- [ ] Busca e filtros administrativos
- [ ] Criar bolsa
- [ ] Editar bolsa
- [ ] Duplicar bolsa
- [ ] Visualizar bolsa
- [ ] Previa antes de publicar
- [ ] Publicar/despublicar
- [ ] Ativar/desativar
- [ ] Marcar como destaque
- [ ] Arquivar
- [ ] Excluir com confirmacao
- [ ] Slug automatico e editavel
- [ ] Campos SEO
- [ ] Editor seguro para descricao
- [ ] Associar categorias
- [ ] Associar cores
- [ ] Definir acrescimo por cor
- [ ] Definir disponibilidade por cor
- [ ] Auditoria de produtos

Entrega da etapa: produtos completos gerenciados pelo painel.

## Etapa 6 - Upload e Cloudinary

Objetivo: substituir imagens locais por upload real, seguro e persistido.

- [ ] Criar camada de storage substituivel
- [ ] Integrar Cloudinary no servidor
- [ ] Upload multiplo
- [ ] Arrastar e soltar
- [ ] Preview antes de salvar
- [ ] Validar MIME type
- [ ] Verificar conteudo real do arquivo
- [ ] Limitar tamanho por arquivo
- [ ] Limitar quantidade por produto
- [ ] Bloquear SVG e executaveis
- [ ] Gerar nome seguro
- [ ] Remover metadados desnecessarios
- [ ] Converter/otimizar para WebP quando possivel
- [ ] Salvar URL, public ID, largura, altura, formato, tamanho e alt text
- [ ] Reordenar imagens
- [ ] Escolher imagem principal
- [ ] Associar imagem a cor
- [ ] Excluir imagem tambem no Cloudinary
- [ ] Auditoria de upload/remocao

Entrega da etapa: fotos administradas diretamente pelo site.

## Etapa 7 - Produto Publico Completo

Objetivo: fechar a experiencia de visualizacao antes da encomenda.

- [ ] Galeria interativa
- [ ] Miniaturas clicaveis
- [ ] Ampliacao da imagem
- [ ] Navegacao mobile
- [ ] Selecionar cor
- [ ] Atualizar galeria por cor
- [ ] Atualizar preco por acrescimo de cor
- [ ] Escolher quantidade
- [ ] Produtos relacionados
- [ ] Breadcrumbs
- [ ] Dados estruturados de produto sob encomenda

Entrega da etapa: pagina de produto pronta para iniciar encomenda.

## Etapa 8 - Encomenda e WhatsApp

Objetivo: salvar a solicitacao no banco antes de abrir o WhatsApp.

- [ ] Formulario/modal de encomenda
- [ ] Nome da cliente
- [ ] Telefone com mascara
- [ ] Cidade e estado
- [ ] Produto preenchido automaticamente
- [ ] Cor obrigatoria quando houver variacoes
- [ ] Quantidade
- [ ] Personalizacao
- [ ] Observacoes
- [ ] Aceite da politica de privacidade
- [ ] Validacao Zod no frontend e backend
- [ ] Criar/atualizar Customer
- [ ] Criar OrderRequest
- [ ] Criar OrderRequestItem
- [ ] Gerar codigo unico
- [ ] Montar mensagem WhatsApp no formato solicitado
- [ ] Usar `NEXT_PUBLIC_WHATSAPP_NUMBER`
- [ ] Redirecionar para WhatsApp
- [ ] Registrar consentimento LGPD
- [ ] Estado de sucesso/erro

Entrega da etapa: fluxo de encomenda funcional ponta a ponta.

## Etapa 9 - Gestao de Encomendas

Objetivo: permitir atendimento e acompanhamento pelo painel.

- [ ] Lista de solicitacoes
- [ ] Busca por cliente, telefone e codigo
- [ ] Filtro por status
- [ ] Filtro por periodo
- [ ] Filtro por produto
- [ ] Filtro por cor
- [ ] Detalhe da solicitacao
- [ ] Alterar status
- [ ] Adicionar notas internas
- [ ] Abrir conversa no WhatsApp
- [ ] Registrar valor final
- [ ] Registrar forma de pagamento
- [ ] Registrar prazo combinado
- [ ] Registrar codigo de rastreamento
- [ ] Exportar CSV
- [ ] Registrar historico a cada alteracao
- [ ] Auditoria de encomendas

Entrega da etapa: painel de atendimento operacional.

## Etapa 10 - Conteudo, Contato e Configuracoes

Objetivo: administrar o site sem mexer no codigo.

- [ ] Pagina "Como encomendar"
- [ ] Pagina "Sobre a Ale Carrari"
- [ ] Pagina de contato
- [ ] Formulario de contato com protecao antispam
- [ ] Salvar mensagens no banco
- [ ] Gerenciar mensagens no painel
- [ ] Marcar contato como lido/respondido/arquivado
- [ ] Configuracoes gerais do site
- [ ] Editar WhatsApp, Instagram, e-mail e horarios
- [ ] Editar banner
- [ ] Editar texto sobre a marca
- [ ] Editar politica de privacidade
- [ ] Editar termos de uso
- [ ] Editar FAQs
- [ ] Auditoria de configuracoes

Entrega da etapa: conteudo institucional e contato administraveis.

## Etapa 11 - Seguranca, LGPD e SEO

Objetivo: fechar requisitos transversais para producao.

- [ ] Recuperacao de senha
- [ ] Redefinicao segura de senha
- [ ] Visualizacao de sessoes ativas
- [ ] Revogar uma sessao
- [ ] Encerrar todas as sessoes
- [ ] Regenerar codigos de recuperacao
- [ ] Alterar/remover 2FA com nova autenticacao
- [ ] Rate limit para formularios publicos
- [ ] CSRF em actions administrativas mutaveis
- [ ] Sanitizacao de conteudo rico
- [ ] Politica de privacidade completa
- [ ] Termos de uso
- [ ] Sitemap
- [ ] Canonical URL
- [ ] Open Graph
- [ ] Twitter Cards
- [ ] JSON-LD de produto
- [ ] Bloqueio completo de indexacao de areas internas

Entrega da etapa: base segura e preparada para indexacao publica correta.

## Etapa 12 - Testes e Producao

Objetivo: garantir que os fluxos criticos nao quebrem e preparar Vercel.

- [x] Configurar framework de testes
- [ ] Testes de login
- [ ] Testes de 2FA
- [x] Testes de permissoes
- [ ] Testes de protecao de rotas
- [ ] Testes de CRUD de produto
- [ ] Testes de upload
- [ ] Testes de selecao de cor
- [ ] Testes de envio de encomenda
- [ ] Testes de mensagem WhatsApp
- [ ] Testes de status/historico
- [ ] Revisar README completo
- [ ] Documentar Cloudinary
- [ ] Documentar Vercel
- [ ] Documentar backup do banco
- [ ] Validar build final
- [ ] Revisar variaveis de ambiente de producao

Entrega da etapa: projeto pronto para deploy e evolucao.

## Criterios Finais de Conclusao

- [ ] Criar primeiro OWNER por comando seguro
- [ ] Entrar com e-mail e senha
- [ ] Configurar 2FA
- [ ] Entrar usando senha e TOTP
- [ ] Acessar painel protegido
- [x] Cadastrar categorias
- [x] Cadastrar cores
- [ ] Cadastrar uma bolsa
- [ ] Enviar fotos pelo painel
- [ ] Escolher foto principal
- [ ] Associar fotos a cores
- [ ] Editar e publicar uma bolsa
- [ ] Visualizar bolsa no catalogo
- [ ] Selecionar cor
- [ ] Preencher formulario
- [ ] Salvar solicitacao no banco
- [ ] Abrir WhatsApp com mensagem correta
- [ ] Visualizar solicitacao no painel
- [ ] Alterar status
- [ ] Consultar historico
- [ ] Impedir acesso administrativo sem autenticacao
- [x] Impedir acoes sem permissao
- [x] Registrar acoes administrativas na auditoria
- [ ] Executar localmente seguindo apenas o README
