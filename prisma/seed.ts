import { prisma } from "../src/lib/db";

const categories = [
  ["Bolsa de mao", "bolsa-de-mao", "Modelos elegantes para ocasioes especiais e rotina sofisticada."],
  ["Bolsa transversal", "bolsa-transversal", "Bolsas praticas para usar com liberdade durante o dia."],
  ["Bolsa tote", "bolsa-tote", "Pecas espacosas para acompanhar trabalho, estudos e viagens curtas."],
  ["Mochila", "mochila", "Modelos artesanais com conforto e presenca."],
  ["Carteira", "carteira", "Acessorios compactos para organizar o essencial."],
  ["Necessaire", "necessaire", "Organizadores delicados para beleza, viagem e rotina."]
] as const;

const colors = [
  ["Preto", "preto", "#111111"],
  ["Off-white", "off-white", "#F8F4EC"],
  ["Areia", "areia", "#D9C4A4"],
  ["Nude", "nude", "#CFAE9B"],
  ["Caramelo", "caramelo", "#A86435"],
  ["Marrom claro", "marrom-claro", "#9B7457"],
  ["Cafe", "cafe", "#4A2E23"],
  ["Verde oliva", "verde-oliva", "#4F5B3A"],
  ["Verde salvia", "verde-salvia", "#BFD2C4"],
  ["Palha natural", "palha-natural", "#D9C6A3"]
] as const;

const faqs = [
  ["As bolsas ficam prontas para envio imediato?", "Nao. As pecas da Ale Carrari sao produzidas sob encomenda."],
  ["Como confirmo o prazo?", "O prazo final e combinado pelo atendimento no WhatsApp apos a solicitacao."],
  ["Posso personalizar uma peca?", "Alguns modelos aceitam personalizacao. Informe sua ideia no formulario de encomenda."],
  ["O pagamento e feito pelo site?", "Nao. Pagamento e detalhes finais sao tratados diretamente pelo atendimento."]
] as const;

const imageMeta = {
  "tote-fitness-sage-01.png": [1448, 1086, 1207650],
  "tote-fitness-sage-02.png": [1086, 1448, 1802844],
  "tote-fitness-sage-03.png": [1448, 1086, 2644680],
  "hobo-creme-01.png": [1175, 1338, 1287021],
  "hobo-creme-02.png": [1086, 1448, 1760604],
  "tote-preta-01.png": [1448, 1086, 1440832],
  "tote-preta-02.png": [1024, 1536, 2415477],
  "tote-preta-03.png": [1448, 1086, 2570425],
  "tote-palha-verde-01.png": [1122, 1402, 1957528],
  "tote-palha-verde-02.png": [1122, 1402, 2098185],
  "mochila-caramelo-01.png": [1117, 1408, 2289340],
  "mochila-caramelo-02.png": [1086, 1448, 2053844],
  "mochila-caramelo-03.png": [1023, 1537, 2406838],
  "mochila-canvas-areia-01.png": [1086, 1448, 1707564],
  "mochila-canvas-areia-02.png": [1086, 1448, 2284180],
  "mochila-canvas-areia-03.png": [1448, 1086, 2373491],
  "bolsa-estruturada-caramelo-01.png": [1023, 1537, 2057272],
  "duo-tote-verde-preta-01.png": [1122, 1402, 2009874],
  "duo-tote-verde-preta-02.png": [1536, 1024, 1931922]
} as const;

const products = [
  {
    name: "Tote Fitness Sage",
    slug: "tote-fitness-sage",
    categorySlug: "bolsa-tote",
    colorSlugs: ["verde-salvia"],
    basePriceCents: 34990,
    productionTime: "15 a 25 dias uteis",
    shortDescription: "Tote acolchoada leve, ampla e elegante para academia, trabalho e rotina urbana.",
    fullDescription:
      "Modelo espacoso com acabamento macio, alcas estampadas e interior funcional para notebook, garrafa, necessaire e itens do dia.",
    materials: "Nylon premium acolchoado, forro acetinado, metais dourados e alcas reforcadas.",
    dimensions: "42 x 30 x 18 cm",
    careInstructions: "Limpar com pano macio levemente umedecido. Evitar produtos abrasivos.",
    images: ["tote-fitness-sage-01.png", "tote-fitness-sage-02.png", "tote-fitness-sage-03.png"],
    featured: true
  },
  {
    name: "Hobo Creme Serena",
    slug: "hobo-creme-serena",
    categorySlug: "bolsa-de-mao",
    colorSlugs: ["off-white", "nude"],
    basePriceCents: 28990,
    productionTime: "12 a 20 dias uteis",
    shortDescription: "Bolsa hobo creme com linhas suaves, bolsos frontais e presenca sofisticada.",
    fullDescription:
      "Uma peca versatil para looks claros e elegantes, com textura delicada, zippers frontais e alca de ombro confortavel.",
    materials: "Couro sintetico texturizado, forro tecido e metais niquelados.",
    dimensions: "34 x 30 x 10 cm",
    careInstructions: "Guardar estruturada e longe de umidade direta.",
    images: ["hobo-creme-01.png", "hobo-creme-02.png"],
    featured: true
  },
  {
    name: "Tote Essencial Preta",
    slug: "tote-essencial-preta",
    categorySlug: "bolsa-tote",
    colorSlugs: ["preto"],
    basePriceCents: 32990,
    productionTime: "15 a 25 dias uteis",
    shortDescription: "Tote preta estruturada com bolso vertical e interior amplo para todos os dias.",
    fullDescription:
      "Design minimalista com textura premium, interior claro, ziper superior e bolso externo para acesso rapido.",
    materials: "Couro sintetico texturizado, forro algodao cru e metais niquelados.",
    dimensions: "39 x 32 x 13 cm",
    careInstructions: "Hidratar com produto especifico para sinteticos quando necessario.",
    images: ["tote-preta-01.png", "tote-preta-02.png", "tote-preta-03.png"],
    featured: false
  },
  {
    name: "Tote Riviera Palha Verde",
    slug: "tote-riviera-palha-verde",
    categorySlug: "bolsa-tote",
    colorSlugs: ["verde-salvia", "palha-natural"],
    basePriceCents: 38990,
    productionTime: "18 a 28 dias uteis",
    shortDescription: "Tote com palha natural e verde salvia, feita para um visual fresco e refinado.",
    fullDescription:
      "Com contraste entre textura natural e acabamento verde, e uma bolsa de destaque para producoes leves e elegantes.",
    materials: "Palha sintetica tramada, couro sintetico texturizado e metais niquelados.",
    dimensions: "38 x 31 x 14 cm",
    careInstructions: "Evitar excesso de peso e contato prolongado com agua.",
    images: ["tote-palha-verde-01.png", "tote-palha-verde-02.png"],
    featured: true
  },
  {
    name: "Mochila Caramelo Atelier",
    slug: "mochila-caramelo-atelier",
    categorySlug: "mochila",
    colorSlugs: ["caramelo"],
    basePriceCents: 41990,
    productionTime: "18 a 30 dias uteis",
    shortDescription: "Mochila caramelo com textura artesanal, linhas acolchoadas e metais dourados.",
    fullDescription:
      "Peca com leitura urbana e acabamento premium, ideal para quem prefere carregar com conforto sem abrir mao de elegancia.",
    materials: "Couro sintetico texturizado, zippers metalicos dourados e forro resistente.",
    dimensions: "32 x 36 x 12 cm",
    careInstructions: "Nao dobrar. Guardar em local ventilado.",
    images: ["mochila-caramelo-01.png", "mochila-caramelo-02.png", "mochila-caramelo-03.png"],
    featured: true
  },
  {
    name: "Mochila Canvas Areia",
    slug: "mochila-canvas-areia",
    categorySlug: "mochila",
    colorSlugs: ["areia"],
    basePriceCents: 29990,
    productionTime: "12 a 22 dias uteis",
    shortDescription: "Mochila em canvas areia para rotina leve, estudo e trabalho casual.",
    fullDescription:
      "Modelo utilitario com bolso frontal, laterais expansivas e visual neutro para uso diario.",
    materials: "Canvas encorpado, detalhes sinteticos e zippers claros.",
    dimensions: "30 x 41 x 15 cm",
    careInstructions: "Escovar suavemente e evitar lavagem por imersao.",
    images: ["mochila-canvas-areia-01.png", "mochila-canvas-areia-02.png", "mochila-canvas-areia-03.png"],
    featured: false
  },
  {
    name: "Bolsa Estruturada Caramelo",
    slug: "bolsa-estruturada-caramelo",
    categorySlug: "bolsa-de-mao",
    colorSlugs: ["caramelo"],
    basePriceCents: 45990,
    productionTime: "20 a 30 dias uteis",
    shortDescription: "Bolsa estruturada em caramelo com costuras horizontais e alcas classicas.",
    fullDescription:
      "Um modelo de presenca executiva, com acabamento artesanal, formato elegante e ferragens douradas.",
    materials: "Couro sintetico texturizado, manta estruturante e ferragens douradas.",
    dimensions: "36 x 33 x 14 cm",
    careInstructions: "Guardar com enchimento interno para preservar o formato.",
    images: ["bolsa-estruturada-caramelo-01.png"],
    featured: false
  },
  {
    name: "Duo Tote Verde e Preta",
    slug: "duo-tote-verde-preta",
    categorySlug: "bolsa-tote",
    colorSlugs: ["verde-salvia", "preto", "palha-natural"],
    basePriceCents: 37990,
    productionTime: "18 a 28 dias uteis",
    shortDescription: "Tote com duas opcoes de leitura: verde com palha natural ou preta integral.",
    fullDescription:
      "Um modelo pensado para colecoes com variacao de cor, combinando textura natural e versao urbana em preto.",
    materials: "Palha sintetica tramada, couro sintetico texturizado e metais niquelados.",
    dimensions: "38 x 31 x 14 cm",
    careInstructions: "Evitar exposicao prolongada ao sol e umidade.",
    images: ["duo-tote-verde-preta-01.png", "duo-tote-verde-preta-02.png"],
    featured: false
  }
] as const;

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: "site" },
    update: {
      brandName: "Ale Carrari",
      logoUrl: "/assets/ale-carrari/brand/monogram-ac.png",
      bannerText: "Bolsas feitas para combinar com voce.",
      bannerImageUrl: "/assets/ale-carrari/brand/logo-card-green.png",
      defaultProductionTime: "15 a 25 dias uteis",
      madeToOrderMessage: "Cada bolsa e produzida sob encomenda, com atencao aos detalhes e confirmacao pelo WhatsApp.",
      aboutText:
        "A Ale Carrari cria bolsas sob encomenda com olhar contemporaneo, acabamento artesanal e materiais escolhidos para acompanhar a rotina com elegancia."
    },
    create: {
      id: "site",
      brandName: "Ale Carrari",
      logoUrl: "/assets/ale-carrari/brand/monogram-ac.png",
      bannerText: "Bolsas feitas para combinar com voce.",
      bannerImageUrl: "/assets/ale-carrari/brand/logo-card-green.png",
      defaultProductionTime: "15 a 25 dias uteis",
      madeToOrderMessage: "Cada bolsa e produzida sob encomenda, com atencao aos detalhes e confirmacao pelo WhatsApp.",
      aboutText:
        "A Ale Carrari cria bolsas sob encomenda com olhar contemporaneo, acabamento artesanal e materiais escolhidos para acompanhar a rotina com elegancia."
    }
  });

  await Promise.all(
    categories.map(([name, slug, description], index) =>
      prisma.category.upsert({
        where: { slug },
        update: { name, description, displayOrder: index },
        create: { name, slug, description, displayOrder: index }
      })
    )
  );

  await Promise.all(
    colors.map(([name, slug, hexCode], index) =>
      prisma.color.upsert({
        where: { slug },
        update: { name, hexCode, displayOrder: index },
        create: { name, slug, hexCode, displayOrder: index }
      })
    )
  );

  const [categoryRows, colorRows] = await Promise.all([prisma.category.findMany(), prisma.color.findMany()]);
  const categoryBySlug = new Map(categoryRows.map((category) => [category.slug, category]));
  const colorBySlug = new Map(colorRows.map((color) => [color.slug, color]));

  for (const item of products) {
    const category = categoryBySlug.get(item.categorySlug);

    if (!category) {
      throw new Error(`Categoria nao encontrada: ${item.categorySlug}`);
    }

    const product = await prisma.product.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        shortDescription: item.shortDescription,
        fullDescription: item.fullDescription,
        basePriceCents: item.basePriceCents,
        productionTime: item.productionTime,
        materials: item.materials,
        dimensions: item.dimensions,
        careInstructions: item.careInstructions,
        status: "PUBLISHED",
        isFeatured: item.featured,
        categoryId: category.id,
        publishedAt: new Date(),
        archivedAt: null,
        deletedAt: null,
        seoTitle: `${item.name} sob encomenda`,
        seoDescription: item.shortDescription
      },
      create: {
        name: item.name,
        slug: item.slug,
        shortDescription: item.shortDescription,
        fullDescription: item.fullDescription,
        basePriceCents: item.basePriceCents,
        productionTime: item.productionTime,
        materials: item.materials,
        dimensions: item.dimensions,
        careInstructions: item.careInstructions,
        status: "PUBLISHED",
        isFeatured: item.featured,
        categoryId: category.id,
        publishedAt: new Date(),
        seoTitle: `${item.name} sob encomenda`,
        seoDescription: item.shortDescription
      }
    });

    await prisma.productImage.deleteMany({ where: { productId: product.id } });
    await prisma.productColor.deleteMany({ where: { productId: product.id } });

    for (const [index, colorSlug] of item.colorSlugs.entries()) {
      const color = colorBySlug.get(colorSlug);

      if (!color) {
        throw new Error(`Cor nao encontrada: ${colorSlug}`);
      }

      await prisma.productColor.create({
        data: {
          productId: product.id,
          colorId: color.id,
          isAvailable: true,
          displayOrder: index
        }
      });
    }

    for (const [index, fileName] of item.images.entries()) {
      const [width, height, sizeBytes] = imageMeta[fileName];

      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: `/assets/ale-carrari/products/${fileName}`,
          publicId: `local/ale-carrari/${fileName}`,
          width,
          height,
          format: "png",
          sizeBytes,
          altText: `${item.name} - foto ${index + 1}`,
          displayOrder: index,
          isPrimary: index === 0
        }
      });
    }
  }

  await Promise.all(
    faqs.map(([question, answer], index) =>
      prisma.fAQ.upsert({
        where: { id: `faq-${index + 1}` },
        update: { question, answer, displayOrder: index },
        create: { id: `faq-${index + 1}`, question, answer, displayOrder: index }
      })
    )
  );

  await Promise.all(
    [
      {
        id: "testimonial-1",
        customerName: "Marina A.",
        city: "Sao Paulo",
        quote: "A peca chegou impecavel e com acabamento delicado.",
        displayOrder: 0
      },
      {
        id: "testimonial-2",
        customerName: "Clara M.",
        city: "Curitiba",
        quote: "Gostei de escolher a cor e acompanhar tudo pelo WhatsApp.",
        displayOrder: 1
      },
      {
        id: "testimonial-3",
        customerName: "Renata C.",
        city: "Belo Horizonte",
        quote: "A bolsa tem presenca sem perder a leveza do artesanal.",
        displayOrder: 2
      }
    ].map((testimonial) =>
      prisma.testimonial.upsert({
        where: { id: testimonial.id },
        update: testimonial,
        create: testimonial
      })
    )
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
