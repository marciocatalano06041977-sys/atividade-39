// Catálogo completo Thermospice® — Emagreça Comendo!!!
// Baseado integralmente nos textos, tabelas bioativas, sinergias e Book Menu do projeto original.

window.THERMOSPICE_PALETA = [
    {
        nome: "Verde Vitalidade (Cor Primária)",
        hex: "#5b9e28",
        uso: "Identidade da marca, botões de ação, preços, cabeçalhos de tabela e selos de destaque."
    },
    {
        nome: "Verde Floresta Profundo (Cor Secundária)",
        hex: "#274712",
        uso: "Títulos principais, banners institucionais, rodapé (#1e3310) e contrastes tipográficos."
    },
    {
        nome: "Menta Orgânica (Cor Base Clara)",
        hex: "#f3f9f1",
        uso: "Fundo global das páginas, superfícies suaves (#eaf5e6) e caixas de destaque (#d8f0ce)."
    }
];

window.THERMOSPICE_PRODUTOS = [
    {
        id: "thermo-red-fire",
        nome: "Thermo Red Fire",
        subtitulo: "Base de Pimenta Caiena, Páprica Defumada e Gengibre em pó",
        categoria: "Carnes & Massas",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 100.37,
        intensidade: "Intensa",
        nivelTermogenico: 5,
        cafeina: false,
        horarioIdeal: "Almoço e Jantar (livre de cafeína)",
        destaqueHome: true,
        tag: "Clássico #1",
        imagem: "assets/img/thermo-red-fire.jpg",
        galeria: [
            "assets/img/thermo-red-fire.jpg",
            "assets/img/thermo-red.jpg",
            "assets/img/lasanha1.jpg"
        ],
        principiosAtivos: ["Capsaicina", "Gingerol"],
        ingredientes: [
            "Pimenta Caiena selecionada (Capsaicina)",
            "Páprica Defumada artesanal",
            "Gengibre desidratado em pó (Gingerol)"
        ],
        descricaoCurta: "Base de Pimenta Caiena, Páprica Defumada e Gengibre. Ideal para lasanhas e nhoques com carnes vermelhas.",
        descricaoCompleta: "Desenvolvido para potencializar a Termogênese Ativa nas refeições salgadas principais. A capsaicina da pimenta caiena eleva suavemente a temperatura corporal, auxilia na oxidação de gorduras e favorece o controle do apetite, enquanto o gingerol do gengibre acelera a digestão e o gasto calórico.",
        comoUsar: "Utilize 1 colher de chá (ou até 1/2 colher de chá/dia para paladares sensíveis à pimenta) moída na hora sobre o prato pronto no almoço ou jantar, conforme indicado no Book Menu.",
        harmonizacao: [
            "Lasanha Bolonhesa Funcional com Patinho (Dia 01)",
            "Lasanha Costela ao Molho Barbecue Fit (Dia 14)",
            "Lasanha Carne Seca com Purê de Abóbora (Dia 09)",
            "Nhoque Recheado com Cupim Defumado (Dia 11)"
        ],
        sinergia: "Por ser livre de cafeína, pode ser utilizado no jantar sem interferir na arquitetura do sono. Combine sempre com boa hidratação (mínimo 3 litros/dia na fase inicial).",
        contraindicacoes: "Evitar em casos de gastrite ativa, úlceras gástricas, refluxo gastroesofágico severo, hemorroidas, crianças, gestantes, hipertensos descompensados e uso de anticoagulantes."
    },
    {
        id: "gold-curcuma-boost",
        nome: "Gold Curcuma Boost",
        subtitulo: "Base de Cúrcuma Pura, Pimenta-do-Reino (Piperina) e Mostarda",
        categoria: "Aves & Queijos",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 100.38,
        intensidade: "Moderada-Alta",
        nivelTermogenico: 4,
        cafeina: false,
        horarioIdeal: "Café da Manhã, Almoço e Jantar",
        destaqueHome: true,
        tag: "Sinergia +2000%",
        imagem: "assets/img/gold-curcuma.jpg",
        galeria: [
            "assets/img/gold-curcuma.jpg",
            "assets/img/gold-curcuma-boost.jpg",
            "assets/img/gold-curcuma-boost-2.jpg",
            "assets/img/gold-curcuma-boost-3.jpg"
        ],
        principiosAtivos: ["Curcumina", "Piperina", "Sinigrina"],
        ingredientes: [
            "Cúrcuma pura / Açafrão-da-terra (Curcumina)",
            "Pimenta-do-Reino em grão (Piperina)",
            "Mostarda em pó e grão (Sinigrina)"
        ],
        descricaoCurta: "Base de Cúrcuma pura, Pimenta Preta e Mostarda. Perfeito para frangos, 4 queijos e molhos brancos leves.",
        descricaoCompleta: "Fórmula dourada construída sobre a sinergia bioativa mais famosa da nutrição funcional: a piperina da pimenta-do-reino aumenta em até 2000% a biodisponibilidade da curcumina, enquanto a sinigrina da mostarda estimula a circulação e o gasto digestivo.",
        comoUsar: "Aplique 1 colher de chá em preparações com frango, ovos ou molhos brancos. Para ativação máxima da curcumina, associe a uma gordura boa (azeite, abacate ou óleo de coco).",
        harmonizacao: [
            "Ovos Mexidos Cremosos com Cúrcuma e Pimenta (Dia 01 Livro)",
            "Lasanha Quatro Queijos Magros / Oito Queijos Fit (Dias 03 e 05)",
            "Nhoque Recheado com Frango ao Catupiry Light (Dia 02)",
            "Lasanha Frango Desfiado com Milho (Dia 04)"
        ],
        sinergia: "Cúrcuma + Pimenta-do-Reino + Gordura Boa formam o tripé perfeito de absorção intestinal sem sobrecarregar o sistema nervoso central.",
        contraindicacoes: "Contraindicado para pessoas com obstrução das vias biliares, cálculos na vesícula, úlceras ou irritações intestinais agudas e em período pré-operatório."
    },
    {
        id: "green-herbal-fit",
        nome: "Green Herbal Fit",
        subtitulo: "Base de Alho Desidratado, Alecrim, Chá Verde em pó e Ervas Finas",
        categoria: "Peixes & Vegetarianos",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 100.39,
        intensidade: "Suave-Equilibrada",
        nivelTermogenico: 3,
        cafeina: true,
        horarioIdeal: "Almoço ou até as 15h (contém Chá Verde)",
        destaqueHome: true,
        tag: "Herbal & Leve",
        imagem: "assets/img/green-herbal.jpg",
        galeria: [
            "assets/img/green-herbal.jpg",
            "assets/img/green-herbal-fit.jpg",
            "assets/img/green-herbal-fit-1.jpg",
            "assets/img/green-herbal-fit-2.jpg"
        ],
        principiosAtivos: ["Alicina", "Catequinas", "Cafeína Suave"],
        ingredientes: [
            "Alho Desidratado em flocos (Alicina)",
            "Alecrim e Ervas Finas de Provence",
            "Chá Verde em pó (Catequinas e Cafeína suave)"
        ],
        descricaoCurta: "Base de Alho Desidratado, Alecrim e Chá Verde. Combina com massas vegetarianas, bacalhau e frutos do mar.",
        descricaoCompleta: "Blend aromático e refrescante que une a ação circulatória da alicina do alho ao estímulo suave e antioxidante das catequinas do chá verde. Realça o sabor de massas leves, peixes e vegetais sem pesar na digestão.",
        comoUsar: "Moa 1 colher de chá sobre pratos vegetarianos, frutos do mar ou queijos leves logo ao sair do forno para preservar os óleos essenciais.",
        harmonizacao: [
            "Lasanha Vegetariana de Berinjela e Abobrinha (Dia 07)",
            "Lasanha Bacalhau com Molho de Nata Leve (Dia 08)",
            "Lasanha de Salmão com Cream Cheese e Ervas de Provence (Dia 13)",
            "Nhoque Recheado com Camarão ao Catupiry (Dia 08)"
        ],
        sinergia: "Atenção à regra de ouro do guia: por conter catequinas/taninos do chá verde, dê preferência ao consumo até 15h e evite associar imediatamente a refeições ricas em ferro (aguarde 1h após carnes vermelhas).",
        contraindicacoes: "Pessoas com insônia, hipertensão sensível à cafeína, anemia ferropriva, gastrite aguda, refluxo ou hipotensão acentuada devem moderar o uso."
    },
    {
        id: "curry-real-metabolico",
        nome: "Curry Real Metabólico",
        subtitulo: "Sinergia Clássica: Cúrcuma, Gengibre, Cominho, Coentro e Pimenta",
        categoria: "Aves & Queijos",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 94.90,
        intensidade: "Moderada",
        nivelTermogenico: 4,
        cafeina: false,
        horarioIdeal: "Almoço e Jantar (sem estimulantes)",
        destaqueHome: true,
        tag: "Reduz Sódio",
        imagem: "assets/img/curry-real.jpg",
        galeria: [
            "assets/img/curry-real.jpg"
        ],
        principiosAtivos: ["Curcumina", "Gingerol", "Piperina"],
        ingredientes: [
            "Cúrcuma indiana pura (Curcumina)",
            "Gengibre em pó (Gingerol)",
            "Cominho tostado e Semente de Coentro",
            "Pimenta-do-Reino (Piperina)"
        ],
        descricaoCurta: "Mistura clássica recomendada no guia para temperar aves, legumes e grãos, reduzindo naturalmente a necessidade de sal.",
        descricaoCompleta: "Inspirado diretamente na Seção 3 do Guia de Temperos Termogênicos e no Book Menu de 31/37 dias. A combinação de cúrcuma, gengibre, cominho, coentro e pimenta cria profundidade aromática intensa que reduz a retenção hídrica ao diminuir o uso de sódio nas receitas.",
        comoUsar: "Use 1 colher de chá durante o preparo ou finalização de peito de frango grelhado, lasanhas com leite de coco light, arroz integral ou vegetais assados.",
        harmonizacao: [
            "Lasanha Frango ao Curry e Leite de Coco Light (Dia 20)",
            "Peito de Frango Grelhado ao Curry com Arroz Integral (Dia 01 Livro)",
            "Lasanha Palmito com Creme de Castanhas (Dia 25)"
        ],
        sinergia: "Une dois grandes moduladores metabólicos sem cafeína (curcumina + gingerol) potencializados pela piperina.",
        contraindicacoes: "Evitar em obstrução de vias biliares, cálculos na vesícula, úlceras ativas ou uso concomitante de anticoagulantes em altas doses."
    },
    {
        id: "morning-shot-citrus",
        nome: "Morning Shot Citrus & Ginger",
        subtitulo: "Gengibre, Cúrcuma, Raspa de Limão Desidratada e Hortelã",
        categoria: "Shots & Chás",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 89.90,
        intensidade: "Suave",
        nivelTermogenico: 3,
        cafeina: false,
        horarioIdeal: "Manhã / Shots Matinais e Sopas",
        destaqueHome: true,
        tag: "Shot Matinal",
        imagem: "assets/img/morning-citrus.jpg",
        galeria: [
            "assets/img/morning-citrus.jpg"
        ],
        principiosAtivos: ["Gingerol", "Curcumina"],
        ingredientes: [
            "Gengibre desidratado puro (Gingerol)",
            "Cúrcuma dourada (Curcumina)",
            "Raspa de Limão Siciliano desidratada",
            "Folhas de Hortelã selecionadas"
        ],
        descricaoCurta: "Excelente combinação anti-inflamatória e digestiva para iniciar o dia, sem sobrecarregar o sistema nervoso com cafeína.",
        descricaoCompleta: "Baseado na combinação 'Gengibre + Limão + Cúrcuma (Shot Matinal)' do catálogo técnico. Ideal para quem busca ativação digestiva e anti-inflamatória logo ao acordar ou no preparo de cremes e peixes cítricos, sem taquicardia ou excesso de estimulantes.",
        comoUsar: "Dilua 1/2 colher de chá em 50 ml de água morna no shot matinal, ou polvilhe 1 colher de chá em sopas de abóbora, omeletes e saladas.",
        harmonizacao: [
            "Sopa Creme de Abóbora Cabotiá com Gengibre (Dia 01 Livro)",
            "Salmão Assado com Limão e Gergelim (Dia 02 Livro)",
            "Ovos mexidos com abacate no café da manhã (Dia 01)"
        ],
        sinergia: "Fórmula livre de cafeína, ideal para combinar com o café preto da manhã sem somar múltiplos estimulantes.",
        contraindicacoes: "Evitar em hipertensos descompensados, distúrbios hemorrágicos, uso de anticoagulantes ou cálculos na vesícula."
    },
    {
        id: "cacao-cinnamon-preworkout",
        nome: "Cacao Cinnamon Pre-Workout",
        subtitulo: "Cacau Puro 100%, Canela-do-Ceilão e Café Torrado Microfino",
        categoria: "Cafés & Pré-Treino",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 96.50,
        intensidade: "Alta",
        nivelTermogenico: 5,
        cafeina: true,
        horarioIdeal: "Café da Manhã ou Pré-Treino (até 15h)",
        destaqueHome: true,
        tag: "Pré-Treino Natural",
        imagem: "assets/img/cacao-cinnamon.jpg",
        galeria: [
            "assets/img/cacao-cinnamon.jpg"
        ],
        principiosAtivos: ["Cafeína", "Teobromina", "Cinamaldeído"],
        ingredientes: [
            "Cacau Puro 100% alcalino (Teobromina)",
            "Canela verdadeira em lascas moídas (Cinamaldeído)",
            "Café Arábica torrado microfino (Cafeína)"
        ],
        descricaoCurta: "Pré-treino natural sem açúcar: une o estímulo da cafeína e teobromina ao controle glicêmico da canela.",
        descricaoCompleta: "Formulado exatamente a partir da sinergia 'Café + Canela + Cacau 100%' descrita no Guia Termogênico. O cinamaldeído melhora a sensibilidade à insulina e controla picos glicêmicos, enquanto cafeína e teobromina aumentam foco, fluxo sanguíneo e lipólise.",
        comoUsar: "Moa de 1/2 a 1 colher de chá sobre panquecas proteicas, vitaminas de abacate, frutas picadas, café expresso ou bowls de iogurte antes das 15h.",
        harmonizacao: [
            "Creme de abacate com proteína em pó e cacau (Dia 08)",
            "Panqueca de banana com canela e cottage (Dia 05)",
            "Bolo mug de aveia e cacau (Dia 11)",
            "Shake proteico de chocolate com castanha de caju (Dia 10)"
        ],
        sinergia: "Consumir até às 15h para preservar a arquitetura do sono. Evite misturar com outros pré-treinos sintéticos ou excesso de laticínios ricos em cálcio.",
        contraindicacoes: "Contraindicado para gestantes, lactantes, pessoas com hipertensão, arritmias, ansiedade severa, insônia, doenças hepáticas graves ou enxaqueca sensível a cacau."
    },
    {
        id: "matcha-mint-digestivo",
        nome: "Matcha Mint Digestivo",
        subtitulo: "Matcha / Chá Verde Premium, Gengibre em pó e Hortelã",
        categoria: "Shots & Chás",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 104.90,
        intensidade: "Moderada",
        nivelTermogenico: 4,
        cafeina: true,
        horarioIdeal: "Entre as refeições / Tarde (até 15h)",
        destaqueHome: false,
        tag: "Catequinas Puras",
        imagem: "assets/img/matcha-mint.jpg",
        galeria: [
            "assets/img/matcha-mint.jpg",
            "assets/img/green-herbal-fit-1.jpg"
        ],
        principiosAtivos: ["Catequinas", "Cafeína", "Gingerol"],
        ingredientes: [
            "Matcha e Chá Verde moídos (Catequinas + Cafeína)",
            "Gengibre desidratado (Gingerol)",
            "Hortelã desidratada aromática"
        ],
        descricaoCurta: "Refrescante e digestivo, equilibra o sabor herbal do chá verde com o frescor da hortelã e o calor suave do gengibre.",
        descricaoCompleta: "Baseado na sinergia 'Chá Verde + Gengibre + Hortelã' da Seção 3 do guia. As catequinas trabalham em conjunto com a cafeína suave para promover oxidação de gordura entre as refeições, enquanto a hortelã e o gengibre aliviam o desconforto digestivo.",
        comoUsar: "Dissolva 1 colher de chá em 50 ml de água morna para preparo de Matcha Latte gelado ou adicione em smoothies verdes e frutas da tarde.",
        harmonizacao: [
            "Matcha Latte Gelado com Canela e Castanhas (Dia 01 Livro)",
            "Smoothie proteico de abacaxi com hortelã (Dia 27)",
            "Tapioca com suco verde no café da tarde (Dia 26)"
        ],
        sinergia: "Respeite a regra de intervalo: aguarde pelo menos 1 hora após o almoço rico em carnes ou feijão para evitar que os taninos bloqueiem a absorção de ferro.",
        contraindicacoes: "Evitar em casos de insônia, hipertensão, gestantes e pessoas com anemia ferropriva."
    },
    {
        id: "pepper-garlic-fit",
        nome: "Pepper & Garlic Fit",
        subtitulo: "Pimenta-do-Reino em Grãos, Alho Desidratado, Mostarda e Orégano",
        categoria: "Carnes & Massas",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 88.90,
        intensidade: "Suave-Moderada",
        nivelTermogenico: 3,
        cafeina: false,
        horarioIdeal: "Todas as refeições (Manhã, Almoço e Jantar)",
        destaqueHome: false,
        tag: "Uso Diário",
        imagem: "assets/img/pepper-garlic.jpg",
        galeria: [
            "assets/img/pepper-garlic.jpg"
        ],
        principiosAtivos: ["Piperina", "Alicina", "Sinigrina"],
        ingredientes: [
            "Pimenta-do-Reino preta selecionada (Piperina)",
            "Alho desidratado em grânulos (Alicina)",
            "Semente de Mostarda amarela (Sinigrina)",
            "Orégano mediterrâneo"
        ],
        descricaoCurta: "Tempero versátil do dia a dia para ovos mexidos, omeletes, carnes grelhadas e nhoques recheados.",
        descricaoCompleta: "Combina três ingredientes fundamentais da tabela termogênica — Pimenta-do-Reino, Alho e Mostarda em grão — que estimulam a circulação sanguínea, reduzem inflamações e geram gasto calórico digestivo sem picância excessiva.",
        comoUsar: "Moa na hora sobre ovos mexidos, omeletes de claras, torradas integrais com cottage, carnes grelhadas e massas de jantar.",
        harmonizacao: [
            "Omelete com tomate, orégano e queijo minas frescal (Dia 11)",
            "Omelete de Claras com Espinafre e Mostarda (Dia 02 Livro)",
            "Torrada integral com cottage, tomate e orégano (Dia 09)",
            "Nhoque Recheado com Ricota e Espinafre (Dia 04)"
        ],
        sinergia: "Por conter piperina, funciona como excelente amplificador quando usado no mesmo prato que preparações com cúrcuma.",
        contraindicacoes: "Moderar em gastrite aguda, úlceras, irritações intestinais, refluxo e hipotensão severa (devido ao alho em excesso)."
    },
    {
        id: "sweet-spice-canela",
        nome: "Sweet Spice Canela & Cravo",
        subtitulo: "Canela-do-Ceilão, Cravo-da-Índia, Gengibre Doce e Cardamomo",
        categoria: "Cafés & Pré-Treino",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 86.90,
        intensidade: "Suave",
        nivelTermogenico: 3,
        cafeina: false,
        horarioIdeal: "Manhã, Lanche da Tarde e Ceia (sem cafeína)",
        destaqueHome: false,
        tag: "Zero Cafeína",
        imagem: "assets/img/sweet-canela.jpg",
        galeria: [
            "assets/img/sweet-canela.jpg"
        ],
        principiosAtivos: ["Cinamaldeído", "Gingerol"],
        ingredientes: [
            "Canela em rama quebrada (Cinamaldeído)",
            "Cravo-da-Índia aromático",
            "Gengibre doce desidratado (Gingerol)",
            "Sementes de Cardamomo"
        ],
        descricaoCurta: "Perfeito para mingaus proteicos, panquecas de banana, maçãs assadas e cafés, controlando picos glicêmicos.",
        descricaoCompleta: "Pensado para quem deseja acelerar a termogênese e melhorar a sensibilidade à insulina em receitas doces fit sem ingerir cafeína. Permite uso seguro inclusive no café da tarde tardio ou ceia leve.",
        comoUsar: "Polvilhe ou moa até 1 colher de chá (máx. 6g de canela/dia) sobre mingaus, panquecas de aveia, frutas assadas ou iogurte grego.",
        harmonizacao: [
            "Mingau de Aveia Proteico com Maçã Assada e Cravo (Dia 03 Livro)",
            "Panqueca de Banana, Aveia e Canela (Dia 02 Livro)",
            "Waffle proteico de banana com canela (Dia 26)",
            "Crepioca de queijo coalho e café com canela (Dia 30)"
        ],
        sinergia: "Ajuda a reduzir a vontade de açúcar refinado nos horários intermediários ao estabilizar a glicemia.",
        contraindicacoes: "Contraindicado para gestantes (canela em excesso pode estimular contrações), lactantes e portadores de doenças hepáticas graves."
    },
    {
        id: "guarana-cacau-caiena-shock",
        nome: "Guaraná & Cacau Caiena Shock",
        subtitulo: "Guaraná da Amazônia em Pó, Cacau 100% e Pimenta Caiena",
        categoria: "Cafés & Pré-Treino",
        peso: "100g",
        embalagem: "Frasco de vidro hermético 100g com moedor ajustável de cerâmica",
        preco: 108.90,
        intensidade: "Extrema",
        nivelTermogenico: 5,
        cafeina: true,
        horarioIdeal: "Manhã e Pré-Treino rigorosamente até 15h",
        destaqueHome: false,
        tag: "Máxima Lipólise",
        imagem: "assets/img/guarana-shock.jpg",
        galeria: [
            "assets/img/guarana-shock.jpg"
        ],
        principiosAtivos: ["Cafeína", "Teobromina", "Capsaicina"],
        ingredientes: [
            "Guaraná da Amazônia em pó (Cafeína concentrada)",
            "Cacau Puro 100% (Teobromina)",
            "Micro-pitada de Pimenta Caiena (Capsaicina)"
        ],
        descricaoCurta: "Fórmula de alta potência inspirada no Smoothie Termogênico de Cacau e Pimenta Caiena para foco e queima acelerada.",
        descricaoCompleta: "Nosso frasco mais intenso para performance e lipólise. Une a cafeína natural do guaraná (máximo sugerido de 2g/dia), a teobromina do cacau 100% e uma micro-dose calibrada de capsaicina da pimenta caiena, proporcionando choque metabólico em smoothies e bebidas pré-treino.",
        comoUsar: "Adicione 1/2 colher de chá (respeitando o limite diário de guaraná e caiena) em smoothies de morango, shakes proteicos ou vitaminas de abacate até às 15h.",
        harmonizacao: [
            "Smoothie Termogênico de Cacau 100%, Morango e Pimenta Caiena (Dia 02 Livro)",
            "Vitamina de abacate com whey e sementes de chia (Dia 01)",
            "Shake proteico de chocolate com pasta de amendoim (Dia 33)"
        ],
        sinergia: "Regra de segurança obrigatória: NÃO combinar no mesmo horário com café forte, chá verde ou pré-treinos sintéticos, nem com álcool ou energéticos.",
        contraindicacoes: "Proibido para hipertensos, portadores de arritmias cardíacas, hipertireoidismo, transtornos de ansiedade severa, insônia, gastrite, úlceras, crianças, gestantes e lactantes."
    },
    {
        id: "kit-trio-classico-thermospice",
        nome: "Kit Trio Clássico Emagreça Comendo®",
        subtitulo: "Thermo Red Fire + Gold Curcuma Boost + Green Herbal Fit (3x 100g)",
        categoria: "Kits & Combos",
        peso: "3x 100g (300g)",
        embalagem: "3 Frascos herméticos de vidro 100g com moedor ajustável de cerâmica",
        preco: 269.90,
        intensidade: "Completa",
        nivelTermogenico: 5,
        cafeina: true,
        horarioIdeal: "Almoço, Jantar e Lanches conforme Book Menu",
        destaqueHome: true,
        tag: "Mais Vendido · -10%",
        imagem: "assets/img/kit-trio-classico.jpg",
        galeria: [
            "assets/img/kit-trio-classico.jpg",
            "assets/img/thermo-red.jpg",
            "assets/img/gold-curcuma.jpg",
            "assets/img/green-herbal.jpg"
        ],
        principiosAtivos: ["Capsaicina", "Curcumina", "Piperina", "Alicina", "Catequinas"],
        ingredientes: [
            "1x Frasco Thermo Red Fire (100g)",
            "1x Frasco Gold Curcuma Boost (100g)",
            "1x Frasco Green Herbal Fit (100g)"
        ],
        descricaoCurta: "O trio oficial citado no programa Emagreça Comendo!!! para cobrir todas as lasanhas e nhoques do Book Menu de 37 dias.",
        descricaoCompleta: "Como recomendado na Seção 7 do programa, o Trio de Condimentos Thermospice® oferece cobertura completa para carnes vermelhas (Thermo Red Fire), aves e queijos (Gold Curcuma Boost) e pratos vegetarianos e frutos do mar (Green Herbal Fit), com economia imediata de R$ 31,24 em relação aos frascos avulsos.",
        comoUsar: "Aplique 1 colher de chá do frasco correspondente à proteína do seu almoço (lasanha funcional) e jantar (nhoque recheado) ao longo dos 37 dias.",
        harmonizacao: [
            "Todas as 37 Lasanhas Funcionais do Almoço",
            "Todos os 37 Nhoques Recheados do Jantar",
            "Fases 01-13, 14-26 e 27-37 completas"
        ],
        sinergia: "Alternância inteligente de sabores que evita a adaptação do paladar (Regra de Ouro nº 3) e amplia a diversidade micronutricional.",
        contraindicacoes: "Observe as contraindicações individuais de pimenta caiena, cúrcuma e chá verde presentes nos três frascos."
    },
    {
        id: "box-ciclo-completo-37-dias",
        nome: "Box Ciclo Completo 37 Dias (6 Frascos)",
        subtitulo: "Portfólio Master: Salgados, Shots Matinais, Café Pré-Treino e Doces Fit",
        categoria: "Kits & Combos",
        peso: "6x 100g (600g)",
        embalagem: "Box especial em madeira e verde floresta com 6 frascos herméticos 100g",
        preco: 499.90,
        intensidade: "Protocolo Total",
        nivelTermogenico: 5,
        cafeina: true,
        horarioIdeal: "Protocolo completo 4 refeições/dia",
        destaqueHome: false,
        tag: "Economia Máxima",
        imagem: "assets/img/kit-ciclo-completo.jpg",
        galeria: [
            "assets/img/kit-ciclo-completo.jpg",
            "assets/img/nutricao-termogenica-capa.jpg"
        ],
        principiosAtivos: ["Capsaicina", "Curcumina", "Piperina", "Gingerol", "Cinamaldeído", "Cafeína", "Alicina"],
        ingredientes: [
            "1x Thermo Red Fire (100g)",
            "1x Gold Curcuma Boost (100g)",
            "1x Green Herbal Fit (100g)",
            "1x Curry Real Metabólico (100g)",
            "1x Morning Shot Citrus & Ginger (100g)",
            "1x Cacao Cinnamon Pre-Workout (100g)"
        ],
        descricaoCurta: "A experiência completa para as 4 refeições diárias do método: Café da Manhã, Almoço, Café da Tarde e Jantar.",
        descricaoCompleta: "Desenvolvido para quem deseja seguir o protocolo Emagreça Comendo!!! e as 124 receitas de Nutrição Termogênica com precisão absoluta do Dia 01 ao Dia 37. Inclui desde o shot matinal e o pré-treino de café da manhã/tarde até todos os blends para lasanhas e nhoques.",
        comoUsar: "Organize seus 6 frascos por horário: manhã/pré-treino (Morning Shot & Cacao Cinnamon), almoço/jantar (Thermo Red, Gold Curcuma, Curry Real & Green Herbal).",
        harmonizacao: [
            "Café da Manhã & Café da Tarde Reforçados",
            "Almoço com Lasanha Diária (Dias 01 a 37)",
            "Jantar com Nhoque Recheado (Dias 01 a 37)",
            "124 Receitas Termogênicas Inéditas"
        ],
        sinergia: "Planejado para evitar conflitos entre cafeína noturna e taninos após carnes ricas em ferro.",
        contraindicacoes: "Respeite os horários indicados de cada frasco (cafeína apenas até 15h) e verifique restrições individuais em gastrite, hipertensão ou gestação."
    }
];

window.THERMOSPICE_BIOATIVOS = [
    {
        ingrediente: "Pimenta Vermelha / Caiena",
        ativo: "Capsaicina",
        efeitos: "Eleva a temperatura corporal, auxilia na oxidação de gorduras e reduz o apetite.",
        dose: "Em molhos, carnes, sopas ou saladas (até 1/2 colher de chá/dia).",
        contra: "Gastrite, úlceras, refluxo, hemorroidas, crianças e gestantes."
    },
    {
        ingrediente: "Pimenta-do-Reino",
        ativo: "Piperina",
        efeitos: "Estimula a digestão, melhora a absorção de nutrientes (+2000% na curcumina) e gera leve calor metabólico.",
        dose: "Moída na hora sobre pratos salgados e ovos.",
        contra: "Gastrite, úlceras e irritações intestinais."
    },
    {
        ingrediente: "Gengibre",
        ativo: "Gingerol",
        efeitos: "Ação anti-inflamatória, melhora o enjoo, acelera a digestão e o gasto calórico.",
        dose: "Chás, sucos, marinadas, refogados ou ralado (2 a 4 g/dia).",
        contra: "Hipertensos descompensados, distúrbios hemorrágicos e uso de anticoagulantes."
    },
    {
        ingrediente: "Canela",
        ativo: "Cinamaldeído",
        efeitos: "Melhora a sensibilidade à insulina, controla picos glicêmicos e aumenta a termogênese.",
        dose: "Polvilhada em frutas, café, mingaus ou chás (máx. 6 g/dia).",
        contra: "Gestantes (pode estimular contrações), lactantes e doenças hepáticas graves."
    },
    {
        ingrediente: "Cúrcuma (Açafrão-da-terra)",
        ativo: "Curcumina",
        efeitos: "Potente anti-inflamatório e antioxidante que apoia o metabolismo lipídico.",
        dose: "Arroz, legumes, carnes, shots matinais e ovos (1 a 3 g/dia).",
        contra: "Obstrução das vias biliares, cálculos na vesícula e pré-operatório."
    },
    {
        ingrediente: "Café e Guaraná em Pó",
        ativo: "Cafeína",
        efeitos: "Estimula o sistema nervoso central, aumenta o foco, a disposição e a lipólise.",
        dose: "Café coado/expresso (até 3-4 xícaras/dia) ou guaraná (máx. 2 g/dia).",
        contra: "Hipertensão, arritmias, ansiedade severa, insônia e gastrite."
    },
    {
        ingrediente: "Chá Verde / Matcha / Mate",
        ativo: "Cafeína e Catequinas",
        efeitos: "Combina estímulo suave com ação antioxidante e oxidação de gordura.",
        dose: "Infusão entre as refeições (até 3 a 4 xícaras/dia).",
        contra: "Insônia, hipertensão, gestantes e pessoas com anemia ferropriva."
    },
    {
        ingrediente: "Cacau Puro (100%)",
        ativo: "Teobromina e Cafeína",
        efeitos: "Melhora o fluxo sanguíneo, o humor e oferece leve estímulo metabólico.",
        dose: "Vitaminas, frutas, receitas ou bebidas quentes (até 2 col. sopa/dia).",
        contra: "Sensibilidade à cafeína, refluxo gastroesofágico e enxaqueca."
    },
    {
        ingrediente: "Alho e Mostarda (em grão)",
        ativo: "Alicina e Sinigrina",
        efeitos: "Estimulam a circulação, reduzem inflamação e geram leve gasto digestivo.",
        dose: "Base de refogados (1 dente de alho/dia) ou molhos caseiros.",
        contra: "Gastrite aguda, refluxo e hipotensão (em excesso, o alho baixa a pressão)."
    },
    {
        ingrediente: "Óleo de Coco",
        ativo: "Triglicerídeos de Cadeia Média (TCM)",
        efeitos: "Absorção rápida pelo fígado, gerando energia imediata e leve efeito térmico.",
        dose: "Finalização de pratos ou café (máx. 1 a 2 col. sopa/dia).",
        contra: "Colesterol LDL elevado, esteatose hepática e restrição calórica severa."
    }
];

window.THERMOSPICE_SINERGIAS = [
    {
        titulo: "Cúrcuma + Pimenta-do-Reino + Gordura Boa",
        frasco: "Gold Curcuma Boost",
        produtoId: "gold-curcuma-boost",
        texto: "A piperina aumenta em até 2000% a biodisponibilidade da curcumina, enquanto o azeite ou óleo de coco facilita sua absorção intestinal."
    },
    {
        titulo: "Café + Canela + Cacau 100%",
        frasco: "Cacao Cinnamon Pre-Workout",
        produtoId: "cacao-cinnamon-preworkout",
        texto: "Cria um pré-treino natural sem açúcar, unindo o estímulo da cafeína ao controle glicêmico do cinamaldeído."
    },
    {
        titulo: "Gengibre + Limão + Cúrcuma (Shot Matinal)",
        frasco: "Morning Shot Citrus & Ginger",
        produtoId: "morning-shot-citrus",
        texto: "Combinação anti-inflamatória e digestiva para iniciar o dia sem sobrecarregar o sistema nervoso com excesso de cafeína."
    },
    {
        titulo: "Chá Verde + Gengibre + Hortelã",
        frasco: "Matcha Mint Digestivo",
        produtoId: "matcha-mint-digestivo",
        texto: "Refrescante e digestivo, equilibra o sabor adstringente das catequinas com o calor suave do gingerol."
    },
    {
        titulo: "Curry Tradicional (Cúrcuma, Gengibre, Cominho, Coentro e Pimenta)",
        frasco: "Curry Real Metabólico",
        produtoId: "curry-real-metabolico",
        texto: "Mistura clássica para temperar aves, legumes e grãos, reduzindo naturalmente a necessidade de sal."
    }
];

window.THERMOSPICE_EVITAR = [
    "Múltiplos Estimulantes Juntos (Café + Chá Verde + Guaraná + Pré-treino): eleva excessivamente a adrenalina, podendo causar taquicardia, tremores e picos de pressão.",
    "Chás Termogênicos (Verde, Mate, Preto) + Refeições Ricas em Ferro: taninos e catequinas bloqueiam a absorção de ferro e zinco. Aguarde pelo menos 1 hora após o almoço.",
    "Café + Fontes de Cálcio (Leite, Queijos, Iogurtes): cafeína em excesso prejudica a absorção do cálcio e aumenta sua excreção urinária.",
    "Pimenta Vermelha + Gengibre + Alho Cru em Excesso (em Jejum): irrita a mucosa gástrica e pode desencadear crises de gastrite e azia.",
    "Termogênicos + Álcool ou Energéticos: o álcool desidrata e mascara sinais de fadiga cardíaca."
];

// Utilitários compartilhados de Carrinho, Renderização de Cards e Notificações

window.ThermospiceApp = (() => {
    const CART_KEY = "thermospice_carrinho_v1";

    const formatarMoeda = (valor) => {
        return Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    };

    const obterCarrinho = () => {
        try {
            const raw = localStorage.getItem(CART_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    };

    const salvarCarrinho = (carrinho) => {
        localStorage.setItem(CART_KEY, JSON.stringify(carrinho));
        atualizarBadgeCarrinho();
    };

    const atualizarBadgeCarrinho = () => {
        const badge = document.getElementById("header-cart-badge");
        if (!badge) return;
        const totalItens = obterCarrinho().reduce((acc, item) => acc + (item.quantidade || 0), 0);
        badge.textContent = String(totalItens);
    };

    const mostrarToast = (mensagem) => {
        let toast = document.getElementById("toast-notice");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "toast-notice";
            toast.className = "toast-notice";
            document.body.appendChild(toast);
        }
        toast.innerHTML = `<span>✓</span><div>${mensagem}</div>`;
        toast.classList.add("show");
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3200);
    };

    const adicionarAoCarrinho = (produtoId, quantidade = 1, redirecionar = false) => {
        const produto = (window.THERMOSPICE_PRODUTOS || []).find((p) => p.id === produtoId);
        if (!produto) return;

        const qtd = Math.max(1, Number(quantidade) || 1);
        const carrinho = obterCarrinho();
        const existente = carrinho.find((item) => item.id === produto.id);

        if (existente) {
            existente.quantidade += qtd;
        } else {
            carrinho.push({
                id: produto.id,
                nome: produto.nome,
                peso: produto.peso,
                imagem: produto.imagem,
                preco: produto.preco,
                quantidade: qtd
            });
        }

        salvarCarrinho(carrinho);
        if (redirecionar) {
            window.location.href = "carrinho.html";
        } else {
            mostrarToast(`<strong>${produto.nome}</strong> (${qtd}x) adicionado ao carrinho.`);
        }
    };

    const criarCardProdutoHTML = (produto) => {
        const seloCafeina = produto.cafeina
            ? `<span class="badge badge-alerta">Cafeína · Até 15h</span>`
            : `<span class="badge">Sem Cafeína · Livre</span>`;

        const ativos = produto.principiosAtivos
            .slice(0, 2)
            .map((ativo) => `<span class="badge badge-primaria">${ativo}</span>`)
            .join("");

        return `
            <article class="product-card">
                <a href="detalhes.html?id=${encodeURIComponent(produto.id)}" class="product-thumb" aria-label="Ver detalhes de ${produto.nome}">
                    <img src="${produto.imagem}" alt="Frasco ${produto.nome}" loading="lazy">
                    <span class="product-tag-top">${produto.tag}</span>
                    <span class="product-tag-weight">${produto.peso}</span>
                </a>
                <div class="product-body">
                    <span class="product-category">${produto.categoria}</span>
                    <h3 class="product-title">
                        <a href="detalhes.html?id=${encodeURIComponent(produto.id)}">${produto.nome}</a>
                    </h3>
                    <p class="product-desc">${produto.descricaoCurta}</p>
                    <div class="product-meta">
                        ${ativos}
                        ${seloCafeina}
                    </div>
                    <div class="product-footer">
                        <div class="product-price-row">
                            <span class="product-price">${formatarMoeda(produto.preco)}</span>
                            <span class="product-installment">3x de ${formatarMoeda(produto.preco / 3)}</span>
                        </div>
                        <div class="product-actions">
                            <a href="detalhes.html?id=${encodeURIComponent(produto.id)}" class="btn btn-outline btn-sm">Ver Detalhes</a>
                            <button type="button" class="btn btn-primary btn-sm btn-add-cart" data-product-id="${produto.id}">+ Carrinho</button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    };

    const vincularBotoesCarrinho = (root = document) => {
        root.querySelectorAll(".btn-add-cart").forEach((btn) => {
            if (btn.dataset.bound === "true") return;
            btn.dataset.bound = "true";
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-product-id");
                adicionarAoCarrinho(id, 1, false);
            });
        });
    };

    document.addEventListener("DOMContentLoaded", () => {
        atualizarBadgeCarrinho();
    });

    return {
        formatarMoeda,
        obterCarrinho,
        salvarCarrinho,
        atualizarBadgeCarrinho,
        adicionarAoCarrinho,
        criarCardProdutoHTML,
        vincularBotoesCarrinho,
        mostrarToast
    };
})();


