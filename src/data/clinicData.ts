import {
  BeforeAfterCase,
  ClinicUnit,
  Procedure,
  QuizQuestion,
  Testimonial,
} from '../types/clinic';

export const CLINIC_ASSETS = {
  hero: '/src/assets/images/hero_clinic_sanctuary_1798552940791.jpg',
  suite: '/src/assets/images/clinic_suite_minimal_1798552942818.jpg',
  skincare: '/src/assets/images/catalog_skincare_stone_1798552942100.jpg',
  portraitLuminosity: '/src/assets/images/case_portrait_luminosity_1798552942313.jpg',
  portraitExpression: '/src/assets/images/case_portrait_expression_1798552941603.jpg',
  portraitHydration: '/src/assets/images/case_portrait_hydration_1798552941079.jpg',
} as const;

// Número ilustrativo fictício para demonstração do atendimento via WhatsApp
export const CLINIC_WHATSAPP_DIGITS = '5599999999999';
export const CLINIC_PHONE_DISPLAY = '(99) 99999-9999';

export const CATEGORY_FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'injetaveis', label: 'Injetáveis sutis' },
  { id: 'bioestimuladores', label: 'Bioestimuladores' },
  { id: 'tecnologia', label: 'Tecnologia e pele' },
  { id: 'protocolos', label: 'Protocolos combinados' },
] as const;

export const PROCEDURES: Procedure[] = [
  {
    id: 'toxina-preventiva',
    name: 'Toxina Botulínica Suave',
    category: 'injetaveis',
    categoryLabel: 'Injetáveis sutis',
    shortDescription:
      'Relaxa a tensão da testa e do olhar sem travar a expressão.',
    fullDescription:
      'Aplicação individualizada seguindo o desenho muscular de cada rosto. Em vez de imobilizar a mímica, suavizamos pontos de hipercontração para transmitir aspecto descansado, preservando leveza ao sorrir e conversar.',
    indications: [
      'Linhas finas de expressão na testa e entre as sobrancelhas',
      'Rugas dinâmicas ao redor dos olhos',
      'Sensação visual de cansaço ou tensão facial',
    ],
    steps: [
      'Mapeamento dinâmico da expressão em repouso e movimento',
      'Aplicação precisa com agulhas ultrafinas em microdoses',
      'Retorno de revisão em 15 dias incluso para ajuste fino',
    ],
    postCare: [
      'Evitar deitar ou massagear a área nas primeiras 4 horas',
      'Suspender atividade física intensa por 24 horas',
      'Retomar rotina habitual de skincare no dia seguinte',
    ],
    price: 1180,
    priceUnit: 'terço superior completo',
    durationMin: 35,
    sessionsRecommended: 'Manutenção a cada 4–6 meses',
    recovery: 'Retorno imediato',
    image: CLINIC_ASSETS.portraitExpression,
    imagePosition: 'object-[50%_28%]',
    featured: true,
    subtleTag: 'Mais procurado',
    focusAreas: ['testa', 'olhar', 'expressao'],
    complaintTags: ['linhas', 'cansaco', 'prevencao'],
  },
  {
    id: 'bioestimulador-colageno',
    name: 'Bioestimulador de Colágeno',
    category: 'bioestimuladores',
    categoryLabel: 'Bioestimuladores',
    shortDescription:
      'Estimula a firmeza da pele aos poucos, sem adicionar volume.',
    fullDescription:
      'Indicado para quem percebe perda sutil de sustentação ou afinamento cutâneo ao longo do tempo. O ativo desperta a produção natural de colágeno nas camadas profundas, trazendo firmeza gradual e melhora visível da qualidade da pele.',
    indications: [
      'Flacidez leve a moderada no rosto e contorno mandibular',
      'Pele com perda de elasticidade ou viço estrutural',
      'Prevenção do envelhecimento natural a partir dos 30 anos',
    ],
    steps: [
      'Avaliação da espessura dérmica e vetores de sustentação',
      'Aplicação confortável com anestesia local em pontos mínimos',
      'Acompanhamento fotográfico evolutivo em 60 e 90 dias',
    ],
    postCare: [
      'Seguir orientação de massagem suave conforme protocolo',
      'Evitar sol direto e calor excessivo por 48 horas',
      'Manter hidratação e fotoproteção mineral diária',
    ],
    price: 2350,
    priceUnit: 'por frasco',
    durationMin: 50,
    sessionsRecommended: '1 a 2 sessões anuais',
    recovery: 'Leve sensibilidade por 24–48h',
    image: CLINIC_ASSETS.skincare,
    imagePosition: 'object-center',
    featured: true,
    subtleTag: 'Resultado gradual',
    focusAreas: ['contorno', 'firmeza', 'rosto-todo'],
    complaintTags: ['flacidez', 'sustentacao', 'prevencao'],
  },
  {
    id: 'skinbooster-luminosidade',
    name: 'Hidratação Injetável de Viço',
    category: 'injetaveis',
    categoryLabel: 'Injetáveis sutis',
    shortDescription:
      'Ácido hialurônico ultraleve que devolve elasticidade e brilho, sem mudar o formato do rosto.',
    fullDescription:
      'Diferente dos preenchedores de volume, a hidratação profunda atua na textura interna da pele. Retém água na derme, suaviza craquelado de maquiagem e ilumina áreas naturalmente mais ressecadas como bochechas, pescoço e região perioral.',
    indications: [
      'Pele opaca, desidratada ou com textura irregular',
      'Linhas finas de desidratação ao sorrir',
      'Preparo de pele para eventos sem período de afastamento',
    ],
    steps: [
      'Higienização e anestésico tópico para conforto pleno',
      'Microinfusão homogênea de ácido hialurônico fluido',
      'Finalização com máscara calmante de baixa temperatura',
    ],
    postCare: [
      'Pequenos pontos de vermelhidão cedem em 12–24 horas',
      'Usar apenas produtos calmantes na primeira noite',
      'Maquiagem leve liberada após 24 horas',
    ],
    price: 1290,
    priceUnit: 'por sessão',
    durationMin: 40,
    sessionsRecommended: '2 a 3 sessões mensais',
    recovery: 'Discreta por até 24h',
    image: CLINIC_ASSETS.portraitLuminosity,
    imagePosition: 'object-[50%_26%]',
    featured: true,
    focusAreas: ['rosto-todo', 'textura', 'pescoco'],
    complaintTags: ['vico', 'textura', 'desidratacao'],
  },
  {
    id: 'hidratacao-labial-natural',
    name: 'Hidratação & Contorno Labial Sutil',
    category: 'injetaveis',
    categoryLabel: 'Injetáveis sutis',
    shortDescription:
      'Recupera a maciez e a proporção natural dos lábios, sem projeção exagerada.',
    fullDescription:
      'Focado em recuperar a maciez, suavizar vincos verticais e devolver proporção harmônica sem projeção exagerada. Ideal para quem deseja lábios hidratados com aparência de quem apenas dormiu bem e cuidou da pele.',
    indications: [
      'Lábios ressecados ou com linhas finas superficiais',
      'Perda sutil de definição do contorno com o tempo',
      'Assimetrias leves que pedem correção milimétrica',
    ],
    steps: [
      'Análise de proporção labial em harmonia com queixo e nariz',
      'Aplicação delicada com cânula e anestesia confortável',
      'Avaliação de acabamento e simetria após 15 dias',
    ],
    postCare: [
      'Inchaço leve esperado nas primeiras 48 horas',
      'Evitar bebidas muito quentes no mesmo dia',
      'Hidratação labial frequente durante a primeira semana',
    ],
    price: 1580,
    priceUnit: 'seringa personalizada',
    durationMin: 45,
    sessionsRecommended: 'Reavaliação em 10–14 meses',
    recovery: 'Leve edema por 24–48h',
    image: CLINIC_ASSETS.portraitHydration,
    imagePosition: 'object-[50%_46%]',
    featured: true,
    focusAreas: ['labios', 'contorno'],
    complaintTags: ['labios', 'desidratacao', 'assimetria'],
  },
  {
    id: 'ultrassom-microfocado',
    name: 'Ultrassom Microfocado de Sustentação',
    category: 'tecnologia',
    categoryLabel: 'Tecnologia e pele',
    shortDescription:
      'Lifting sem agulhas: aquece camadas profundas para reorganizar colágeno.',
    fullDescription:
      'Tecnologia de precisão para quem prefere tratamentos sem injetáveis. Emite pontos controlados de calor que contraem a fáscia muscular e estimulam neocolagênese ao longo das semanas seguintes, refinando a linha da mandíbula e abrindo o olhar.',
    indications: [
      'Perda inicial de definição do contorno mandibular',
      'Pálpebra superior levemente pesada ou sobrancelha caída',
      'Pacientes que buscam firmeza sem agulhas',
    ],
    steps: [
      'Demarcação vetorial personalizada por área anatômica',
      'Aplicação em profundidades específicas para derme e SMAS',
      'Protocolo calmante pós-energia antes da liberação',
    ],
    postCare: [
      'Sem marcas visíveis; retorno imediato ao trabalho',
      'Sensibilidade discreta ao toque pode durar alguns dias',
      'Pico de resultado percebido entre 60 e 120 dias',
    ],
    price: 2890,
    priceUnit: 'terço médio e inferior',
    durationMin: 60,
    sessionsRecommended: '1 sessão anual',
    recovery: 'Zero afastamento',
    image: CLINIC_ASSETS.suite,
    imagePosition: 'object-center',
    focusAreas: ['contorno', 'firmeza', 'olhar'],
    complaintTags: ['flacidez', 'sustentacao', 'sem-agulhas'],
  },
  {
    id: 'laser-textura-poros',
    name: 'Laser Fracionado Leve & Poros',
    category: 'tecnologia',
    categoryLabel: 'Tecnologia e pele',
    shortDescription:
      'Suaviza manchas solares e poros dilatados sem descamação severa.',
    fullDescription:
      'Configuração calibrada de baixa agressividade que entrega uniformidade de tom e toque aveludado sem descamação severa. Perfeito para recuperar o brilho de peles marcadas pelo sol ou estresse cotidiano.',
    indications: [
      'Manchas solares discretas e tom irregular',
      'Poros aparentes na zona T e região malar',
      'Cicatrizes finas de acne ou rugosidade superficial',
    ],
    steps: [
      'Diagnóstico de fototipo e preparo da barreira cutânea',
      'Varredura homogênea com energia resfriada e confortável',
      'LED calmante e sérum reparador pós-procedimento',
    ],
    postCare: [
      'Vermelhidão suave semelhante a um sol leve por 24–48h',
      'Evitar exposição solar direta e usar filtro a cada 3h',
      'Pausa em ácidos e retinoides por 7 dias',
    ],
    price: 1120,
    priceUnit: 'por sessão',
    durationMin: 40,
    sessionsRecommended: '3 sessões espaçadas em 30 dias',
    recovery: 'Leve rubor por 1–2 dias',
    image: CLINIC_ASSETS.skincare,
    imagePosition: 'object-[25%_55%]',
    focusAreas: ['textura', 'rosto-todo'],
    complaintTags: ['manchas', 'textura', 'vico', 'sem-agulhas'],
  },
  {
    id: 'olheiras-suaves',
    name: 'Suavização de Olheiras & Olhar',
    category: 'injetaveis',
    categoryLabel: 'Injetáveis sutis',
    shortDescription:
      'Reduz a sombra de cansaço sob os olhos, respeitando a anatomia da pálpebra.',
    fullDescription:
      'A região dos olhos exige cautela extrema. Selecionamos pacientes com indicação real para micropreenchimento estrutural profundo ou combinamos bioestimulação suave de pálpebra para clarear e firmar sem retenção de líquido.',
    indications: [
      'Fundo sombreado na calha lacrimal que dá ar cansado',
      'Pele fina e levemente enrugada na pálpebra inferior',
      'Olhar abatido mesmo após noites bem dormidas',
    ],
    steps: [
      'Avaliação anatômica criteriosa (bolsa, sulco ou pigmento)',
      'Microcânula atraumática em plano profundo quando indicado',
      'Revisão fotográfica em 21 dias',
    ],
    postCare: [
      'Dormir com cabeça levemente elevada na primeira noite',
      'Compressa fria suave caso surja discreto edema matinal',
      'Evitar óculos apertados ou maquiagem na área por 24h',
    ],
    price: 1850,
    priceUnit: 'protocolo bilateral',
    durationMin: 45,
    sessionsRecommended: 'Avaliação individual (1 sessão)',
    recovery: 'Discreta por 48h',
    image: CLINIC_ASSETS.portraitLuminosity,
    imagePosition: 'object-[50%_20%]',
    focusAreas: ['olhar'],
    complaintTags: ['cansaco', 'olheiras', 'linhas'],
  },
  {
    id: 'protocolo-menos-e-mais',
    name: 'Jornada Essência (Trimestral)',
    category: 'protocolos',
    categoryLabel: 'Protocolos combinados',
    shortDescription:
      'Plano completo em 3 encontros ao longo de 90 dias, combinando pele, bioestímulo e relaxamento muscular.',
    fullDescription:
      'Nossa curadoria assinatura para quem deseja evoluir devagar, com coerência entre todas as camadas do rosto. Espaçamos cada intervenção para que o resultado pareça natural aos seus olhos e imperceptível aos demais.',
    indications: [
      'Primeira jornada de cuidados estruturados na clínica',
      'Desequilíbrio conjunto de viço, firmeza e linhas de expressão',
      'Busca por acompanhamento contínuo com plano anual claro',
    ],
    steps: [
      'Encontro 1: diagnóstico completo + preparo de pele e hidratação',
      'Encontro 2 (30 dias): bioestimulador de colágeno direcionado',
      'Encontro 3 (60 dias): toxina suave e revisão global de fotos',
    ],
    postCare: [
      'Guia impresso e digital de skincare minimalista adaptado',
      'Canal direto de acompanhamento com a equipe após cada etapa',
      'Retorno de consolidação ao final do trimestre',
    ],
    price: 4450,
    priceUnit: 'plano trimestral completo',
    durationMin: 60,
    sessionsRecommended: '3 encontros em 90 dias',
    recovery: 'Mínima em cada etapa',
    image: CLINIC_ASSETS.hero,
    imagePosition: 'object-center',
    subtleTag: 'Plano assinatura',
    focusAreas: ['rosto-todo', 'contorno', 'firmeza', 'expressao'],
    complaintTags: ['vico', 'flacidez', 'linhas', 'prevencao', 'sustentacao'],
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'caso-vico',
    indexLabel: '01',
    title: 'Viço e Luminosidade',
    complaint: 'Pele opaca, sinais leves de desidratação',
    protocolName: 'Hidratação Injetável de Viço',
    relatedProcedureId: 'skinbooster-luminosidade',
    timeframe: '30 dias',
    description:
      'Devolve luz e uniformidade às áreas que ressecam primeiro, sem adicionar volume ao rosto.',
    image: CLINIC_ASSETS.portraitLuminosity,
    imageAlt: 'Retrato editorial de mulher em luz natural demonstrando viço e textura de pele',
    beforeFilter: 'brightness(0.95) contrast(1.06) saturate(0.84) sepia(0.06)',
    afterFilter: 'brightness(1.03) contrast(0.98) saturate(1.04) blur(0.2px)',
    afterOverlayTint: 'radial-gradient(circle at 48% 42%, rgba(255,248,238,0.16), transparent 62%)',
    focusHighlight: 'Luminosidade difusa nas maçãs do rosto e aspecto hidratado',
    observations: [
      'Zero aumento de volume facial',
      'Poros e textura mais uniformes',
      'Evolução gradual, sem marca de intervenção',
    ],
  },
  {
    id: 'caso-expressao',
    indexLabel: '02',
    title: 'Suavização de Expressão',
    complaint: 'Tensão na testa, olhar cansado',
    protocolName: 'Toxina Botulínica Suave',
    relatedProcedureId: 'toxina-preventiva',
    timeframe: '15 dias',
    description:
      'Relaxa pontos específicos de tensão sem travar a expressão, permitindo que o rosto continue se movendo ao sorrir.',
    image: CLINIC_ASSETS.portraitExpression,
    imageAlt: 'Retrato editorial frontal com luz de janela suave para comparação de suavização de expressão',
    beforeFilter: 'brightness(0.96) contrast(1.09) saturate(0.86)',
    afterFilter: 'brightness(1.02) contrast(0.97) saturate(1.01) blur(0.25px)',
    afterOverlayTint: 'radial-gradient(circle at 50% 30%, rgba(255,250,242,0.14), transparent 55%)',
    focusHighlight: 'Região frontal e periorbital mais serena e relaxada',
    observations: [
      'Sobrancelhas mantêm a curva natural',
      'Mímica preservada ao rir e conversar',
      'Sensação de descanso perceptível já na primeira semana',
    ],
  },
  {
    id: 'caso-contorno',
    indexLabel: '03',
    title: 'Contorno e Hidratação Labial',
    complaint: 'Lábios ressecados, perda discreta de definição',
    protocolName: 'Hidratação & Contorno Labial Sutil',
    relatedProcedureId: 'hidratacao-labial-natural',
    timeframe: '21 dias',
    description:
      'Recupera o desenho natural dos lábios e a linha da mandíbula, sem projeção exagerada.',
    image: CLINIC_ASSETS.portraitHydration,
    imageAlt: 'Retrato em três quartos destacando contorno facial e lábios naturais em fundo areia',
    beforeFilter: 'brightness(0.95) contrast(1.06) saturate(0.82) sepia(0.05)',
    afterFilter: 'brightness(1.02) contrast(1.01) saturate(1.08)',
    afterOverlayTint: 'radial-gradient(circle at 60% 62%, rgba(255,238,228,0.16), transparent 48%)',
    focusHighlight: 'Contorno labial limpo e hidratação de superfície natural',
    observations: [
      'Proporção preservada de perfil',
      'Textura mais macia, sem aspecto artificial',
      'Integração completa com a pele ao redor',
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'queixa',
    stepLabel: 'Etapa 1 de 4',
    prompt: 'Qual queixa mais chama sua atenção no espelho hoje?',
    helper: 'Escolha a opção que melhor resume seu momento atual.',
    options: [
      {
        id: 'linhas',
        label: 'Linhas de expressão e ar cansado',
        detail: 'Testa, entre as sobrancelhas ou região dos olhos',
        weights: { 'toxina-preventiva': 4, 'olheiras-suaves': 3, 'protocolo-menos-e-mais': 2 },
      },
      {
        id: 'vico',
        label: 'Pele opaca, sem viço ou textura irregular',
        detail: 'Ressecamento, poros ou manchas discretas',
        weights: { 'skinbooster-luminosidade': 4, 'laser-textura-poros': 4, 'protocolo-menos-e-mais': 2 },
      },
      {
        id: 'flacidez',
        label: 'Perda sutil de firmeza e contorno',
        detail: 'Rosto menos sustentado ao redor da mandíbula e bochechas',
        weights: { 'bioestimulador-colageno': 4, 'ultrassom-microfocado': 4, 'protocolo-menos-e-mais': 3 },
      },
      {
        id: 'labios',
        label: 'Lábios ressecados ou sem definição',
        detail: 'Quero hidratar e desenhar sem exagerar no volume',
        weights: { 'hidratacao-labial-natural': 5, 'skinbooster-luminosidade': 2 },
      },
    ],
  },
  {
    id: 'objetivo',
    stepLabel: 'Etapa 2 de 4',
    prompt: 'Que tipo de mudança você procura?',
    helper: 'Alinhamos nossa curadoria ao ritmo e ao grau de sutileza desejado.',
    options: [
      {
        id: 'preventivo',
        label: 'Prevenir sinais mantendo minha identidade',
        detail: 'Ajustes pequenos e periódicos',
        weights: { 'toxina-preventiva': 3, 'bioestimulador-colageno': 2, 'skinbooster-luminosidade': 2 },
      },
      {
        id: 'progressivo',
        label: 'Evolução gradual ao longo dos meses',
        detail: 'Prefiro estimular meu próprio colágeno aos poucos',
        weights: { 'bioestimulador-colageno': 4, 'ultrassom-microfocado': 3, 'protocolo-menos-e-mais': 3 },
      },
      {
        id: 'evento',
        label: 'Aparência descansada já nas próximas semanas',
        detail: 'Resultado suave e rápido',
        weights: { 'skinbooster-luminosidade': 3, 'toxina-preventiva': 3, 'hidratacao-labial-natural': 2 },
      },
      {
        id: 'planejamento',
        label: 'Um plano completo e bem espaçado',
        detail: 'Quero cuidar da pele, estrutura e expressão juntas',
        weights: { 'protocolo-menos-e-mais': 5, 'bioestimulador-colageno': 2, 'toxina-preventiva': 2 },
      },
    ],
  },
  {
    id: 'preferencia',
    stepLabel: 'Etapa 3 de 4',
    prompt: 'Como você se sente em relação a agulhas e tempo de recuperação?',
    helper: 'Existem bons caminhos com ou sem injetáveis.',
    options: [
      {
        id: 'sem-agulhas',
        label: 'Prefiro evitar agulhas por enquanto',
        detail: 'Quero começar por tecnologia e renovação de pele',
        weights: { 'ultrassom-microfocado': 5, 'laser-textura-poros': 5 },
      },
      {
        id: 'retorno-imediato',
        label: 'Aceito injetáveis, mas preciso voltar à rotina no mesmo dia',
        detail: 'Recuperação discreta, sem afastamento',
        weights: { 'toxina-preventiva': 3, 'skinbooster-luminosidade': 3, 'ultrassom-microfocado': 2 },
      },
      {
        id: 'tranquilo-leve',
        label: 'Posso lidar com 1 ou 2 dias de leve sensibilidade',
        detail: 'Confortável com microinchaço passageiro',
        weights: { 'hidratacao-labial-natural': 3, 'olheiras-suaves': 3, 'bioestimulador-colageno': 3, 'laser-textura-poros': 2 },
      },
      {
        id: 'indiferente',
        label: 'Prefiro ser orientada na avaliação, sem restrição prévia',
        detail: 'Aberta à indicação clínica na consulta',
        weights: { 'protocolo-menos-e-mais': 3, 'bioestimulador-colageno': 2, 'olheiras-suaves': 2 },
      },
    ],
  },
  {
    id: 'regiao',
    stepLabel: 'Etapa 4 de 4',
    prompt: 'Se fosse começar por uma região prioritária, qual seria?',
    helper: 'Isso ajuda a refinar as três recomendações finais.',
    options: [
      {
        id: 'olhar',
        label: 'Olhar e terço superior',
        detail: 'Testa, sobrancelhas e olheiras',
        weights: { 'toxina-preventiva': 3, 'olheiras-suaves': 4 },
      },
      {
        id: 'contorno',
        label: 'Contorno facial e mandíbula',
        detail: 'Sustentação suave do terço inferior',
        weights: { 'bioestimulador-colageno': 3, 'ultrassom-microfocado': 4 },
      },
      {
        id: 'labios-foco',
        label: 'Lábios e região perioral',
        detail: 'Hidratação e desenho sem exagero',
        weights: { 'hidratacao-labial-natural': 4, 'skinbooster-luminosidade': 1 },
      },
      {
        id: 'pele-global',
        label: 'Qualidade geral da pele',
        detail: 'Tom, viço, poros',
        weights: { 'skinbooster-luminosidade': 3, 'laser-textura-poros': 3, 'protocolo-menos-e-mais': 3 },
      },
    ],
  },
];

export const QUIZ_REASON_BY_COMPLAINT: Record<string, Record<string, string>> = {
  linhas: {
    'toxina-preventiva': 'Atua diretamente na tensão que gera as marcas de cansaço, mantendo a expressão leve.',
    'olheiras-suaves': 'Complementa o descanso do olhar ao suavizar sombras e pele fina sob os olhos.',
    'protocolo-menos-e-mais': 'Une suavização da expressão com cuidado da pele para harmonia de conjunto.',
  },
  vico: {
    'skinbooster-luminosidade': 'Devolve água e brilho saudável à derme sem alterar seu formato natural.',
    'laser-textura-poros': 'Uniformiza poros e manchas discretas com renovação suave da superfície.',
    'protocolo-menos-e-mais': 'Constrói qualidade cutânea em camadas com acompanhamento trimestral.',
  },
  flacidez: {
    'bioestimulador-colageno': 'Estimula sustentação real usando seu próprio colágeno, sem aspecto preenchido.',
    'ultrassom-microfocado': 'Refina o contorno e firma camadas profundas sem agulhas ou tempo parado.',
    'protocolo-menos-e-mais': 'Combina estímulo de firmeza e cuidado contínuo em ritmo respeitoso.',
  },
  labios: {
    'hidratacao-labial-natural': 'Recupera maciez e desenho labial respeitando suas proporções naturais.',
    'skinbooster-luminosidade': 'Melhora a hidratação da pele ao redor da boca para um acabamento harmônico.',
  },
};

export const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Preservação de traços',
    description:
      'A referência é sempre o seu rosto: em repouso, em movimento, na luz do dia. Nenhum molde padrão.',
  },
  {
    number: '02',
    title: 'Planejamento em camadas',
    description:
      'Preferimos intervalos entre as etapas a uma única mudança grande. O corpo responde melhor com tempo de integração.',
  },
  {
    number: '03',
    title: 'Transparência antes da agenda',
    description:
      'Valor de referência, número estimado de sessões e tempo real de recuperação definidos no primeiro contato, não na mesa de atendimento.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'dep-1',
    quote:
      'Cheguei com receio de ficar com rosto artificial. O que mais ouvi dos meus amigos foi que eu parecia descansada, ninguém percebeu o que eu tinha feito.',
    author: 'Marina Vasconcelos',
    context: 'Arquiteta · Protocolo Jornada Essência',
    unit: 'Jardim Aquarius',
  },
];

export const CLINIC_UNITS: ClinicUnit[] = [
  {
    id: 'aquarius',
    name: 'Unidade Jardim Aquarius',
    neighborhood: 'Jardim Aquarius',
    address: 'Av. Cassiano Ricardo, 9999',
    complement: 'Torre Norte, Sala 999 (endereço ilustrativo)',
    cityState: 'São José dos Campos, SP',
    postalCode: '12999-999',
    phoneDisplay: CLINIC_PHONE_DISPLAY,
    whatsappDigits: CLINIC_WHATSAPP_DIGITS,
    atmosphere: 'Suítes com luz natural e vista arborizada do Aquarius.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Cassiano+Ricardo,+Jardim+Aquarius,+Sao+Jose+dos+Campos,+SP',
    mapPin: { x: 380, y: 215 },
  },
];

export const TRACKED_SECTIONS = [
  { id: 'inicio', label: 'Abertura' },
  { id: 'resultados', label: 'Antes e Depois' },
  { id: 'filosofia', label: 'Filosofia' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'quiz', label: 'Quiz de Cuidados' },
  { id: 'unidades', label: 'Unidades' },
] as const;

export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function buildWhatsAppUrl(message: string, phoneDigits = CLINIC_WHATSAPP_DIGITS): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
