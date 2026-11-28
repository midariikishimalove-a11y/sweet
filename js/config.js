/* =====================================================================
   PERSONALIZAÇÃO — mude textos, datas, imagens e músicas só neste arquivo.
   ===================================================================== */
window.SITE = {
  // Data inicial do contador, no formato AAAA-MM-DDTHH:MM (horário local)
  inicio: "2026-10-21T00:00",
  inicioRotulo: "desde 21 de outubro de 2026",

  intro: { titulo: ["Sab", "&", "Sweet"], frase: "Em todas as vidas, eu escolheria você.", botao: "Entre no nosso universo ♡" },

  universo: {
    texto: "Um lugar pequeno no meio de tudo, onde o roxo e o dourado sempre se encontram.",
    sab: "assets/sab-busto.webp", sweet: "assets/sweet-busto.webp"
  },

  almas: {
    sab: { nome: "Sab", epiteto: "a noite que abraça", imagem: "assets/sab-alma.webp",
      texto: "Roxo de céu quando escurece. Guardo você bem perto, onde é quente e ninguém alcança." },
    sweet: { nome: "Sweet", epiteto: "a luz que fica", imagem: "assets/sweet-alma.webp",
      texto: "Dourado de fim de tarde. Onde você está, tudo fica mais claro e mais calmo." },
    juntas: { imagem: "assets/f10.webp", texto: "e quando se encontram, viram uma coisa só" }
  },

  // Galeria: adicione ou remova linhas. "nota" aparece na visão ampliada.
  memorias: [
    { img: "assets/f3.webp",  legenda: "meu lugar favorito", nota: "Nos seus braços eu fecho os olhos,\nvocê me olha como quem achou um lar;\num coraçãozinho escapa no ar\nporque nem ele quis disfarçar." },
    { img: "assets/f10.webp", legenda: "cafuné sem pressa", nota: "Travesseiros, um ursinho, sua mão\nfazendo cafuné devagar;\nvocê faz um V pra câmera,\neu só penso em não acordar." },
    { img: "assets/f2.webp",  legenda: "anjinho & diabinha", nota: "Você de asas, toda inocente,\neu de vermelho, a observar;\nde mãos dadas, céu e travessura\ndescobriram como combinar." },
    { img: "assets/f5.webp",  legenda: "placar de beijos", nota: "Primeiro é você, carimbada de batom,\ncorada, sem saber onde se esconder;\ndepois sou eu, rindo, toda marcada:\nnessa guerra ninguém quer vencer." },
    { img: "assets/f7.webp",  legenda: "guardada pertinho", nota: "Pequenininha, você pegou no sono\nno cantinho mais quente que encontrou;\neu finjo que estou concentrada,\nmas meu mundo inteiro ali ficou." },
    { img: "assets/f4.webp",  legenda: "arf!", nota: "Você levanta o dedo, brava e linda,\ncom laço, babado e razão;\neu me abaixo e respondo: arf!\nObedeço, mas só de coração." },
    { img: "assets/f8.webp",  legenda: "hora extra", nota: "Eu juro que tenho trabalho,\nvocê se senta e diz só: hm;\na planilha que espere um pouco,\nhoje eu não termino nenhum." },
    { img: "assets/f1.webp",  legenda: "não saio daqui", nota: "No seu abraço cor-de-rosa\nmeu rosto esquenta devagar;\nseguro firme o seu braço,\nque é pra você não soltar." },
    { img: "assets/f9.webp",  legenda: "beijo surpresa", nota: "Na grade, um beijo sem aviso,\nseus olhos arregalados de susto;\na plateia grita do outro lado,\ne eu acho o preço muito justo." },
    { img: "assets/f6.webp",  legenda: "gritando pro mundo", nota: "Você suspira, toda boba,\neu grito pro mundo escutar:\nde mãos dadas, sem vergonha,\namar assim é pra anunciar." }
  ],
  bilhetes: ["você é o meu assunto preferido", "me conta mais?"],

  // Linha do tempo. Preencha data e texto; "img" é opcional.
  historia: [
    { data: "21 de outubro", titulo: "Onde a contagem começa", texto: "O dia que marca o nosso tempo.", img: "assets/historia-tigres.webp" },
  ],

  poema: { titulo: "Minha coisinha rosa", versos: [
    ["Tem um rosa que mora em você,", "na ponta das orelhas, no nariz,", "nas bochechas que acendem sem querer", "e me deixam boba de feliz."],
    ["Bonitinha de um jeito sem cuidado,", "de franzir o rosto e de sorrir,", "um docinho de cabelo dourado", "que eu não canso nunca de assistir."],
    ["Se o céu quiser ficar da sua cor,", "que treine muito até aprender:", "não há flor, nem tarde, nem pôr do sol", "tão rosa e tão bonito quanto você."]
  ], assinatura: "da sua Sab" },

  cartas: [
    { selo: "S", titulo: "Para quando quiser sorrir", assinatura: "com amor, Sab",
      texto: ["Minha Sweet,", "eu queria encontrar um jeito bonito de te dizer o quanto estou feliz por ter você ao meu lado.", "Não precisa de data especial. Deu vontade, e isso já é motivo."] },
    { selo: "♡", titulo: "Sobre a sua voz", assinatura: "sua Sab",
      texto: ["Sweet,", "uma das coisas que eu mais amo é poder te escutar falando.", "Eu podia passar horas assim, só ouvindo, e ainda ia querer saber o resto.", "Continua falando. Eu estou aqui."] },
    { selo: "✦", titulo: "Para uma noite difícil", assinatura: "sempre, Sab",
      texto: ["Meu bem,", "se hoje pesar, respira e lembra que você não precisa carregar nada sozinha.", "Me chama. Eu quero ouvir, mesmo que seja só o silêncio."] }
  ],

  constelacao: [
    "Gosto de você no seu jeito inteiro.", "Sua voz é meu som preferido.", "Penso em você sem precisar de motivo.",
    "Ao seu lado eu fico em paz.", "Quero ouvir todas as suas histórias.", "Você deixa meus dias mais dourados.",
    "Meu lugar é pertinho de você.", "Eu escolheria você de novo.", "Que sorte a minha.", "Te amo, Sweet."
  ],

  // Para adicionar músicas: coloque o arquivo em assets/ e crie uma linha nova.
  musicas: [
    { titulo: "Out of Touch", artista: "Daryl Hall & John Oates", arquivo: "assets/musica.mp3", capa: "assets/capa-vinil.webp" }
  ],

  segredo: { titulo: "Você achou meu coração", imagem: "assets/f7.webp",
    texto: ["Ele estava escondido, mas sempre foi seu.", "Se você chegou até aqui procurando, saiba que eu também te procuraria em qualquer lugar.", "Fica com ele."],
    assinatura: "toda sua, Sab" },

  final: { imagem: "assets/f3.webp", frase: "Se existissem mil universos, em cada um deles eu encontraria uma maneira de amar você." },

  declaracoes: [
    "Você é a parte mais bonita do meu dia.", "Eu gosto de existir ao mesmo tempo que você.",
    "Se eu pudesse, guardava o som da sua risada.", "Todo roxo meu procura o seu dourado.",
    "Fica mais um pouquinho. E depois mais um.", "Amar você é a coisa mais calma que eu sinto."
  ],
  beijos: ["beijo entregue", "mais um, porque um é pouco", "esse foi na testa", "cuidado, deixou marca de batom"]
};
