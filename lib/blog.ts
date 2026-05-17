export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  date: string
  cover: string
  author: { name: string; role: string }
  content: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: "melhor-altura-visitar-sao-tome-principe",
    title: "Quando é a melhor altura para visitar São Tomé e Príncipe?",
    excerpt:
      "Da estação seca gravana às janelas de avistamento de baleias — como planear a sua viagem para a experiência que quer ter.",
    category: "Guia de Viagem",
    readTime: "6 min de leitura",
    date: "2026-03-12",
    cover: "/images/city.webp",
    author: { name: "Mariana Espírito Santo", role: "Especialista em Viagens" },
    content: [
      "São Tomé e Príncipe fica mesmo no equador, por isso as 'estações' aqui são muito diferentes do que está habituado. As temperaturas mantêm-se entre os 24°C e os 30°C durante todo o ano. O que muda é a chuva — e é isso que molda a viagem.",
      "A época mais popular para visitar é a gravana — a estação seca e ligeiramente mais fresca, de junho a setembro. Os céus estão limpos, os trilhos de caminhada estão firmes e a Praia Banana parece uma fotografia de postal. É quando chegam a maioria dos viajantes internacionais.",
      "De dezembro a fevereiro é mais quente e húmido, com aguaceiros à tarde que raramente duram mais de uma hora. A visibilidade subaquática é incrível — os mergulhadores preferem ativamente esta janela.",
      "O avistamento de baleias é outro fator decisivo. As jubarte passam entre Príncipe e São Tomé de julho a outubro. O pico é em agosto, quando os avistamentos são quase garantidos.",
    ],
  },
  {
    slug: "historia-cacau-sao-tome",
    title: "Da roça ao chocolate: a história do cacau que só existe em STP",
    excerpt:
      "Porque é que São Tomé produz um dos chocolates de origem única mais refinados do mundo — e quais as plantações que pode visitar.",
    category: "Cultura",
    readTime: "8 min de leitura",
    date: "2026-02-27",
    cover: "/images/cocoa-history.webp",
    author: { name: "João Bandeira", role: "Editor Cultural" },
    content: [
      "São Tomé foi outrora o maior exportador mundial de cacau. Hoje a sua produção é pequena — mas a qualidade é lendária. Produtores de chocolate de especialidade de Paris a Tóquio obtêm grãos de origem única de STP.",
      "O que torna especial? Solo vulcânico, humidade equatorial e um processo de fermentação lenta que não mudou há 100 anos. Numa visita à roça, pode partir uma vagem, provar a polpa branca em volta dos grãos e vê-los a secar ao sol.",
      "Três plantações que recomendamos: Roça Diogo Vaz pelo workshop de bean-to-bar; Roça Sundy no Príncipe para uma estadia de luxo rodeado de cacau; Roça Agostinho Neto pela atmosfera histórica e arquitetura colonial.",
    ],
  },
  {
    slug: "tartarugas-marinhas-sao-tome",
    title: "Tartarugas marinhas em São Tomé: um espetáculo da natureza",
    excerpt:
      "Entre julho e outubro, a costa de São Tomé transforma-se num dos santuários de desova de tartarugas mais importantes de África.",
    category: "Natureza",
    readTime: "7 min de leitura",
    date: "2026-01-18",
    cover: "/images/tartarugas.webp",
    author: { name: "Filipa Andrade", role: "Escritora de Natureza" },
    content: [
      "A Praia Jalé, no sul de São Tomé, é um dos lugares mais importantes de África para a desova de tartarugas marinhas. Cada ano, centenas de tartarugas de couro e verdes emergem do oceano durante a noite para depositar os seus ovos na areia.",
      "O melhor período para assistir à desova é entre julho e outubro. Os guardas florestais locais organizam saídas noturnas guiadas, respeitando as distâncias para não perturbar os animais.",
      "Para além da desova, é possível observar tartarugas a nadar nas águas cristalinas da ilha durante todo o ano. Uma experiência que fica para sempre na memória.",
    ],
  },
  {
    slug: "principe-3-dias-roteiro",
    title: "Príncipe em 3 dias: o roteiro perfeito para uma escapadela",
    excerpt:
      "Se só tem um fim de semana longo, aqui está como aproveitar ao máximo a menor reserva da biosfera da UNESCO.",
    category: "Roteiro",
    readTime: "5 min de leitura",
    date: "2025-12-04",
    cover: "/images/praia-banana.webp",
    author: { name: "Tomás Quaresma", role: "Especialista em Príncipe" },
    content: [
      "Príncipe é a irmã mais pequena e selvagem de São Tomé — e toda a ilha é uma Reserva da Biosfera da UNESCO. Três dias chegam para ficar rendido.",
      "Dia 1: Chegue a Príncipe, transfira-se para a Roça Sundy. Banho de tarde na praia abaixo do lodge. Cocktails ao pôr do sol na varanda.",
      "Dia 2: Dia de barco — Praia Banana de manhã, almoço na Praia Salgada, snorkeling em Boi Cavalo. Regresso para uma tarde calma.",
      "Dia 3: Trilho com guia santomense pela floresta tropical até um miradouro do Pico do Papagaio. Almoço numa roça, voo de regresso a São Tomé.",
    ],
  },
]

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug)
}
