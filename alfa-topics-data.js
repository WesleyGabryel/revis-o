/* Índice pedagógico autoral baseado nos títulos das aulas. Sem texto dos PDFs nem histórico pessoal. */
const ALFA_TOPICS = [
 {
  "subject": "Língua Portuguesa",
  "topics": [
   {
    "group": "Morfologia",
    "title": "Estrutura e formação de palavras"
   },
   {
    "group": "Morfologia",
    "title": "Substantivo"
   },
   {
    "group": "Morfologia",
    "title": "Artigo e interjeição"
   },
   {
    "group": "Morfologia",
    "title": "Adjetivo e numeral"
   },
   {
    "group": "Morfologia",
    "title": "Pronomes"
   },
   {
    "group": "Morfologia",
    "title": "Pronomes pessoais e relativos"
   },
   {
    "group": "Morfologia",
    "title": "Verbo: classificação, formas nominais e locuções"
   },
   {
    "group": "Morfologia",
    "title": "Verbo: tempos e modos"
   },
   {
    "group": "Morfologia",
    "title": "Vozes verbais"
   },
   {
    "group": "Morfologia",
    "title": "Preposição"
   },
   {
    "group": "Morfologia",
    "title": "Conjunção"
   },
   {
    "group": "Morfologia",
    "title": "Advérbio"
   },
   {
    "group": "Morfologia",
    "title": "Emprego de que"
   },
   {
    "group": "Morfologia",
    "title": "Emprego de se"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Frase, oração e período"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Sujeito"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Predicado"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Complemento nominal"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Complementos verbais"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Agente da passiva"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Adjunto adnominal"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Adjunto adverbial"
   },
   {
    "group": "Sintaxe da oração",
    "title": "Aposto e vocativo"
   },
   {
    "group": "Sintaxe do período",
    "title": "Coordenação"
   },
   {
    "group": "Sintaxe do período",
    "title": "Orações coordenadas sindéticas"
   },
   {
    "group": "Sintaxe do período",
    "title": "Subordinação"
   },
   {
    "group": "Sintaxe do período",
    "title": "Orações subordinadas substantivas: subjetiva e predicativa"
   },
   {
    "group": "Sintaxe do período",
    "title": "Subordinadas completivas nominais, objetivas e apositivas"
   },
   {
    "group": "Sintaxe do período",
    "title": "Orações subordinadas adverbiais"
   },
   {
    "group": "Sintaxe do período",
    "title": "Função sintática dos pronomes relativos"
   },
   {
    "group": "Sintaxe do período",
    "title": "Orações reduzidas"
   },
   {
    "group": "Sintaxe do período",
    "title": "Período misto"
   },
   {
    "group": "Concordância",
    "title": "Nominal"
   },
   {
    "group": "Concordância",
    "title": "Verbal: sujeito simples"
   },
   {
    "group": "Concordância",
    "title": "Verbal: sujeito composto"
   },
   {
    "group": "Concordância",
    "title": "Verbo ser e casos especiais"
   },
   {
    "group": "Regência",
    "title": "Verbo intransitivo"
   },
   {
    "group": "Regência",
    "title": "Verbo transitivo"
   },
   {
    "group": "Regência",
    "title": "Verbo de ligação"
   },
   {
    "group": "Regência",
    "title": "Predicação oscilante"
   },
   {
    "group": "Regência",
    "title": "Regência verbal"
   },
   {
    "group": "Regência",
    "title": "Regência nominal"
   },
   {
    "group": "Colocação pronominal",
    "title": "Próclise, mesóclise e ênclise"
   },
   {
    "group": "Colocação pronominal",
    "title": "Locuções verbais e outros casos"
   },
   {
    "group": "Crase",
    "title": "Ocorrência e proibição"
   },
   {
    "group": "Crase",
    "title": "Casos facultativos e especiais"
   },
   {
    "group": "Pontuação",
    "title": "Vírgula"
   },
   {
    "group": "Pontuação",
    "title": "Ponto e vírgula e dois-pontos"
   },
   {
    "group": "Pontuação",
    "title": "Outros sinais de pontuação"
   },
   {
    "group": "Fonologia e ortografia",
    "title": "Fonemas, encontros vocálicos e sílabas"
   },
   {
    "group": "Fonologia e ortografia",
    "title": "Acentuação"
   },
   {
    "group": "Fonologia e ortografia",
    "title": "Ortografia e acordo ortográfico"
   },
   {
    "group": "Fonologia e ortografia",
    "title": "Porquês"
   },
   {
    "group": "Semântica",
    "title": "Tipos de linguagem"
   },
   {
    "group": "Semântica",
    "title": "Polissemia, denotação, conotação, sinônimos, antônimos, homônimos e parônimos"
   },
   {
    "group": "Estilística",
    "title": "Figuras de palavras e pensamento"
   },
   {
    "group": "Estilística",
    "title": "Figuras de construção e som"
   },
   {
    "group": "Estilística",
    "title": "Funções e vícios de linguagem"
   },
   {
    "group": "Texto",
    "title": "Interpretação e compreensão"
   },
   {
    "group": "Texto",
    "title": "Tipologia textual"
   },
   {
    "group": "Texto",
    "title": "Gêneros textuais"
   },
   {
    "group": "Texto",
    "title": "Coesão e coerência"
   }
  ]
 },
 {
  "subject": "Simulados PRF – Agente Adm.",
  "topics": [
   {
    "group": "Geral",
    "title": "Simulado PRF – prova"
   },
   {
    "group": "Geral",
    "title": "Simulado PRF – comentários"
   }
  ]
 },
 {
  "subject": "Legislação Especial",
  "topics": [
   {
    "group": "Geral",
    "title": "Ética"
   },
   {
    "group": "Geral",
    "title": "Ética no setor público"
   },
   {
    "group": "Governança pública",
    "title": "Decreto sobre governança: arts. 1–5"
   },
   {
    "group": "Governança pública",
    "title": "Arts. 6–12-A"
   },
   {
    "group": "Governança pública",
    "title": "Arts. 13–21"
   },
   {
    "group": "Decreto 1.171/1994",
    "title": "Regras deontológicas I"
   },
   {
    "group": "Decreto 1.171/1994",
    "title": "Regras deontológicas II"
   },
   {
    "group": "Decreto 1.171/1994",
    "title": "Deveres"
   },
   {
    "group": "Decreto 1.171/1994",
    "title": "Vedações"
   },
   {
    "group": "Decreto 6.029/2007",
    "title": "Sistema de gestão da ética: arts. 1–9"
   },
   {
    "group": "Decreto 6.029/2007",
    "title": "Comissões de ética: arts. 10–26"
   },
   {
    "group": "Improbidade administrativa (Lei 8.429/1992, alterações da Lei 14.230/2021)",
    "title": "Disposições gerais"
   },
   {
    "group": "Improbidade administrativa (Lei 8.429/1992, alterações da Lei 14.230/2021)",
    "title": "Atos de improbidade"
   },
   {
    "group": "Improbidade administrativa (Lei 8.429/1992, alterações da Lei 14.230/2021)",
    "title": "Declaração de bens e procedimento administrativo"
   },
   {
    "group": "Improbidade administrativa (Lei 8.429/1992, alterações da Lei 14.230/2021)",
    "title": "Procedimento judicial"
   },
   {
    "group": "Improbidade administrativa (Lei 8.429/1992, alterações da Lei 14.230/2021)",
    "title": "Disposições penais e prescrição"
   }
  ]
 },
 {
  "subject": "Direito Constitucional",
  "topics": [
   {
    "group": "Geral",
    "title": "Importância e estrutura da Constituição"
   },
   {
    "group": "Geral",
    "title": "Teoria do Estado e Constituição de 1988"
   },
   {
    "group": "Geral",
    "title": "Objetivos do Estado, eficácia das normas e princípios"
   },
   {
    "group": "Geral",
    "title": "Princípios fundamentais: fundamentos"
   },
   {
    "group": "Geral",
    "title": "Forma de Estado, regime e Estado de direito"
   },
   {
    "group": "Geral",
    "title": "Conceito de Constituição"
   },
   {
    "group": "Geral",
    "title": "Fundamentos, poderes, objetivos e relações internacionais"
   },
   {
    "group": "Geral",
    "title": "Teoria geral dos direitos fundamentais"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Conceitos e estrutura"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Igualdade"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Vida e segurança"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Propriedade"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Liberdade individual, pensamento, intimidade e dados pessoais"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Expressão coletiva, profissão e informação"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Liberdades processuais penais"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Liberdade no âmbito penal"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Certidão e petição"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Habeas corpus, habeas data e gratuidade"
   },
   {
    "group": "Direitos fundamentais",
    "title": "Mandado de injunção, segurança e ação popular"
   },
   {
    "group": "Geral",
    "title": "Direitos sociais – aplicabilidade"
   },
   {
    "group": "Geral",
    "title": "Direitos sociais individuais e coletivos"
   },
   {
    "group": "Nacionalidade",
    "title": "Nato e naturalizado"
   },
   {
    "group": "Nacionalidade",
    "title": "Isonomia, equiparação e perda de nacionalidade"
   },
   {
    "group": "Direitos políticos",
    "title": "Sufrágio, plebiscito, referendo e iniciativa popular"
   },
   {
    "group": "Direitos políticos",
    "title": "Capacidades eleitorais e inelegibilidades"
   },
   {
    "group": "Direitos políticos",
    "title": "Perda e suspensão de direitos políticos"
   },
   {
    "group": "Direitos políticos",
    "title": "Partidos políticos"
   },
   {
    "group": "Organização do Estado",
    "title": "Federação e composição"
   },
   {
    "group": "Organização do Estado",
    "title": "Estados, municípios, DF e territórios"
   },
   {
    "group": "Organização do Estado",
    "title": "Bens públicos e limitações dos entes"
   },
   {
    "group": "Organização do Estado",
    "title": "Competências materiais e administrativas"
   },
   {
    "group": "Organização do Estado",
    "title": "Competências legislativas"
   },
   {
    "group": "Organização do Estado",
    "title": "Organização de estados e municípios"
   },
   {
    "group": "Organização do Estado",
    "title": "Distrito Federal, territórios e intervenção"
   },
   {
    "group": "Organização do Estado",
    "title": "Formas de intervenção"
   },
   {
    "group": "Administração pública",
    "title": "Princípios"
   },
   {
    "group": "Administração pública",
    "title": "Características"
   },
   {
    "group": "Administração pública",
    "title": "Administração e STF"
   },
   {
    "group": "Administração pública",
    "title": "Agentes e servidores"
   },
   {
    "group": "Administração pública",
    "title": "Aposentadoria e EC 103/2019"
   },
   {
    "group": "Geral",
    "title": "Separação dos Poderes"
   },
   {
    "group": "Poder Executivo",
    "title": "Presidencialismo, parlamentarismo e simetria"
   },
   {
    "group": "Poder Executivo",
    "title": "Auxiliares e crimes de responsabilidade"
   },
   {
    "group": "Poder Executivo",
    "title": "Mandato, substituição, posse e viagens"
   },
   {
    "group": "Poder Executivo",
    "title": "Funções presidenciais e responsabilidade"
   },
   {
    "group": "Poder Executivo",
    "title": "Julgamento, imunidades e órgãos consultivos"
   },
   {
    "group": "Poder Legislativo",
    "title": "Congresso, deputados e senadores"
   },
   {
    "group": "Poder Legislativo",
    "title": "Competências das Casas"
   },
   {
    "group": "Poder Legislativo",
    "title": "Arts. 48 e 49 da Constituição"
   },
   {
    "group": "Poder Legislativo",
    "title": "Imunidades parlamentares"
   },
   {
    "group": "Poder Legislativo",
    "title": "Perda de mandato"
   },
   {
    "group": "Poder Legislativo",
    "title": "Sessões, mesas e comissões"
   },
   {
    "group": "Tribunais de Contas",
    "title": "Funções da União e estados e limites municipais"
   },
   {
    "group": "Tribunais de Contas",
    "title": "Parte 2"
   },
   {
    "group": "Tribunais de Contas",
    "title": "Controle externo"
   },
   {
    "group": "Processo legislativo",
    "title": "Etapas e iniciativa"
   },
   {
    "group": "Processo legislativo",
    "title": "Projetos, quórum e votação"
   },
   {
    "group": "Processo legislativo",
    "title": "Procedimento de votação"
   },
   {
    "group": "Processo legislativo",
    "title": "Medidas provisórias e leis delegadas"
   },
   {
    "group": "Poder Judiciário",
    "title": "Estrutura"
   },
   {
    "group": "Poder Judiciário",
    "title": "Magistratura, MP e Defensoria"
   },
   {
    "group": "Poder Judiciário",
    "title": "Quinto constitucional, garantias e autonomia"
   },
   {
    "group": "Poder Judiciário",
    "title": "Tribunais e reserva de plenário"
   },
   {
    "group": "Poder Judiciário",
    "title": "Precatórios e STF"
   },
   {
    "group": "Poder Judiciário",
    "title": "Competências do STF e STJ"
   },
   {
    "group": "Poder Judiciário",
    "title": "Competências STJ e TRFs"
   },
   {
    "group": "Poder Judiciário",
    "title": "Juízes federais e federalização de crimes de direitos humanos"
   },
   {
    "group": "Poder Judiciário",
    "title": "Justiças do Trabalho e eleitoral"
   },
   {
    "group": "Poder Judiciário",
    "title": "Tribunais de Justiça"
   },
   {
    "group": "Poder Judiciário",
    "title": "Súmula vinculante e reclamação"
   },
   {
    "group": "Funções essenciais à Justiça",
    "title": "MP e Defensoria"
   },
   {
    "group": "Funções essenciais à Justiça",
    "title": "AGU, PGE e advocacia"
   },
   {
    "group": "Defesa do Estado",
    "title": "Estado de defesa e de sítio"
   },
   {
    "group": "Defesa do Estado",
    "title": "Forças Armadas"
   },
   {
    "group": "Ordem social",
    "title": "Seguridade e educação"
   },
   {
    "group": "Ordem social",
    "title": "Cultura, desporto, ciência e tecnologia"
   },
   {
    "group": "Ordem social",
    "title": "Ciência e tecnologia"
   },
   {
    "group": "Ordem social",
    "title": "Meio ambiente e família"
   },
   {
    "group": "Ordem social",
    "title": "Criança, adolescente e povos indígenas"
   },
   {
    "group": "Segurança pública",
    "title": "Finalidade"
   },
   {
    "group": "Segurança pública",
    "title": "Órgãos"
   },
   {
    "group": "Segurança pública",
    "title": "Polícia Federal"
   }
  ]
 },
 {
  "subject": "Redação de Correspondências Oficiais",
  "topics": [
   {
    "group": "Geral",
    "title": "Comunicações oficiais"
   },
   {
    "group": "Geral",
    "title": "Aspectos estruturais"
   },
   {
    "group": "Geral",
    "title": "Aspectos linguísticos"
   },
   {
    "group": "Geral",
    "title": "Padrão ofício I"
   },
   {
    "group": "Geral",
    "title": "Padrão ofício II"
   },
   {
    "group": "Geral",
    "title": "Tipos de documentos I"
   },
   {
    "group": "Geral",
    "title": "Tipos de documentos II"
   }
  ]
 },
 {
  "subject": "Noções de Administração",
  "topics": [
   {
    "group": "Geral",
    "title": "Modelos da administração pública"
   },
   {
    "group": "Evolução administrativa",
    "title": "Reformas burocráticas e DL 200/1967"
   },
   {
    "group": "Evolução administrativa",
    "title": "CF/1988 e reforma gerencial"
   },
   {
    "group": "Geral",
    "title": "Gestão pública versus privada"
   },
   {
    "group": "Excelência nos serviços públicos",
    "title": "Gestão por resultados"
   },
   {
    "group": "Excelência nos serviços públicos",
    "title": "Gestão por competências"
   },
   {
    "group": "Geral",
    "title": "Recursos humanos"
   },
   {
    "group": "Geral",
    "title": "Tendências em gestão de pessoas"
   },
   {
    "group": "Planejamento estratégico",
    "title": "Estratégia"
   },
   {
    "group": "Planejamento estratégico",
    "title": "Missão, visão e valores"
   },
   {
    "group": "Planejamento estratégico",
    "title": "Análise interna e externa"
   },
   {
    "group": "Planejamento estratégico",
    "title": "Objetivos, implementação e avaliação"
   },
   {
    "group": "Planejamento estratégico",
    "title": "Estratégico, tático e operacional"
   },
   {
    "group": "Comportamento organizacional",
    "title": "Parte I"
   },
   {
    "group": "Comportamento organizacional",
    "title": "Parte II"
   },
   {
    "group": "Comportamento organizacional",
    "title": "Parte III"
   },
   {
    "group": "Comportamento organizacional",
    "title": "Parte IV"
   },
   {
    "group": "Geral",
    "title": "Gestão de competências"
   },
   {
    "group": "Geral",
    "title": "Qualidade de vida no trabalho"
   },
   {
    "group": "Estruturas organizacionais",
    "title": "Tipos, natureza e finalidade"
   },
   {
    "group": "Estruturas organizacionais",
    "title": "Departamentalização"
   },
   {
    "group": "Agregar pessoas",
    "title": "Parte I"
   },
   {
    "group": "Agregar pessoas",
    "title": "Parte II"
   },
   {
    "group": "Desenvolver pessoas",
    "title": "Parte I"
   },
   {
    "group": "Desenvolver pessoas",
    "title": "Necessidades, programa, execução e avaliação de treinamento"
   },
   {
    "group": "Desenvolver pessoas",
    "title": "Educação corporativa e EAD"
   }
  ]
 },
 {
  "subject": "Noções de Arquivologia",
  "topics": [
   {
    "group": "Geral",
    "title": "Princípios e conceitos arquivísticos"
   },
   {
    "group": "Geral",
    "title": "Três idades e gestão documental"
   },
   {
    "group": "Geral",
    "title": "Métodos de arquivamento"
   },
   {
    "group": "Geral",
    "title": "Protocolo, procedimentos e diagnóstico"
   },
   {
    "group": "Geral",
    "title": "Automação, microfilmagem, preservação e conservação"
   }
  ]
 },
 {
  "subject": "Legislação Relativa à PRF",
  "topics": [
   {
    "group": "Geral",
    "title": "CTB (Lei 9.503/1997), art. 20"
   },
   {
    "group": "Geral",
    "title": "Decreto 1.655/1995"
   },
   {
    "group": "Geral",
    "title": "Decreto 11.348/2023"
   },
   {
    "group": "Segurança pública",
    "title": "Conceito, espécies e órgãos"
   },
   {
    "group": "Segurança pública",
    "title": "Funções dos órgãos"
   }
  ]
 },
 {
  "subject": "Matemática",
  "topics": [
   {
    "group": "Lógica proposicional",
    "title": "Conceito"
   },
   {
    "group": "Lógica proposicional",
    "title": "Três princípios da lógica"
   },
   {
    "group": "Lógica proposicional",
    "title": "Proposição simples e composta"
   },
   {
    "group": "Julgamento de proposições",
    "title": "Tabela-verdade: interpretação"
   },
   {
    "group": "Julgamento de proposições",
    "title": "Número de linhas"
   },
   {
    "group": "Julgamento de proposições",
    "title": "Memorização da tabela"
   },
   {
    "group": "Julgamento de proposições",
    "title": "Exercícios I"
   },
   {
    "group": "Julgamento de proposições",
    "title": "Exercícios II"
   },
   {
    "group": "Julgamento de proposições",
    "title": "Exercícios de prova"
   },
   {
    "group": "Negação",
    "title": "Conceito"
   },
   {
    "group": "Negação",
    "title": "Leis de De Morgan: e/ou"
   },
   {
    "group": "Negação",
    "title": "Negação de condicionais, bicondicional e disjunção exclusiva"
   },
   {
    "group": "Negação",
    "title": "Regras de negação"
   },
   {
    "group": "Negação",
    "title": "Vários conectivos"
   },
   {
    "group": "Negação",
    "title": "Exercícios I"
   },
   {
    "group": "Negação",
    "title": "Exercícios II"
   },
   {
    "group": "Negação",
    "title": "Exercícios III"
   },
   {
    "group": "Equivalência",
    "title": "Conceito"
   },
   {
    "group": "Equivalência",
    "title": "Regras"
   },
   {
    "group": "Equivalência",
    "title": "Múltiplos conectivos"
   },
   {
    "group": "Equivalência",
    "title": "Exercícios"
   },
   {
    "group": "Estruturas lógicas",
    "title": "Conceito"
   },
   {
    "group": "Estruturas lógicas",
    "title": "Resolução"
   },
   {
    "group": "Estruturas lógicas",
    "title": "Sem ponto de partida"
   },
   {
    "group": "Estruturas lógicas",
    "title": "Exercícios"
   },
   {
    "group": "Tautologia, contradição e contingência",
    "title": "Conceito"
   },
   {
    "group": "Tautologia, contradição e contingência",
    "title": "Análise"
   },
   {
    "group": "Tautologia, contradição e contingência",
    "title": "Exercícios"
   },
   {
    "group": "Argumentos",
    "title": "Validade e invalidade"
   },
   {
    "group": "Argumentos",
    "title": "Exercícios"
   },
   {
    "group": "Quantificadores",
    "title": "Universal"
   },
   {
    "group": "Quantificadores",
    "title": "Particular"
   },
   {
    "group": "Diagramas lógicos",
    "title": "Proposições universais"
   },
   {
    "group": "Diagramas lógicos",
    "title": "Proposições particulares"
   },
   {
    "group": "Diagramas lógicos",
    "title": "Exercícios"
   },
   {
    "group": "Diagramas lógicos",
    "title": "Provas"
   },
   {
    "group": "Métodos complementares",
    "title": "Termo médio e força dos quantificadores"
   },
   {
    "group": "Métodos complementares",
    "title": "Premissas afirmativas e negativas"
   },
   {
    "group": "Métodos complementares",
    "title": "Exercícios"
   },
   {
    "group": "Lógica de associação",
    "title": "Conceito"
   },
   {
    "group": "Lógica de associação",
    "title": "Tabela cruzada simples"
   },
   {
    "group": "Lógica de associação",
    "title": "Tabela cruzada complexa"
   },
   {
    "group": "Lógica de associação",
    "title": "Outras análises"
   },
   {
    "group": "Lógica de associação",
    "title": "Exercícios I"
   },
   {
    "group": "Lógica de associação",
    "title": "Exercícios II"
   },
   {
    "group": "Verdades e mentiras",
    "title": "Conceito"
   },
   {
    "group": "Verdades e mentiras",
    "title": "Exercícios I"
   },
   {
    "group": "Verdades e mentiras",
    "title": "Exercícios II"
   },
   {
    "group": "Verdades e mentiras",
    "title": "Exercícios III"
   },
   {
    "group": "Conjuntos",
    "title": "Venn: 2 conjuntos"
   },
   {
    "group": "Conjuntos",
    "title": "União de 2"
   },
   {
    "group": "Conjuntos",
    "title": "Interseção de 2"
   },
   {
    "group": "Conjuntos",
    "title": "Venn: 3 conjuntos"
   },
   {
    "group": "Conjuntos",
    "title": "União de 3"
   },
   {
    "group": "Conjuntos",
    "title": "Interseção de 3"
   },
   {
    "group": "Conjuntos",
    "title": "Exercícios I"
   },
   {
    "group": "Conjuntos",
    "title": "Exercícios II"
   },
   {
    "group": "Análise combinatória",
    "title": "Conceito"
   },
   {
    "group": "Análise combinatória",
    "title": "Princípio fundamental da contagem"
   },
   {
    "group": "Análise combinatória",
    "title": "Arranjo I"
   },
   {
    "group": "Análise combinatória",
    "title": "Arranjo II"
   },
   {
    "group": "Análise combinatória",
    "title": "Arranjo com restrições"
   },
   {
    "group": "Análise combinatória",
    "title": "Anagrama"
   },
   {
    "group": "Análise combinatória",
    "title": "Permutação"
   },
   {
    "group": "Análise combinatória",
    "title": "Permutação com repetição"
   },
   {
    "group": "Análise combinatória",
    "title": "Combinação I"
   },
   {
    "group": "Análise combinatória",
    "title": "Combinação II"
   },
   {
    "group": "Análise combinatória",
    "title": "Exercícios I"
   },
   {
    "group": "Análise combinatória",
    "title": "Exercícios II"
   },
   {
    "group": "Probabilidade",
    "title": "Conceito"
   },
   {
    "group": "Probabilidade",
    "title": "Evento e espaço amostral"
   },
   {
    "group": "Probabilidade",
    "title": "Exercícios I"
   },
   {
    "group": "Probabilidade",
    "title": "União de eventos"
   },
   {
    "group": "Probabilidade",
    "title": "Interseção de eventos"
   },
   {
    "group": "Probabilidade",
    "title": "Relação entre eventos"
   },
   {
    "group": "Probabilidade",
    "title": "Exercícios II"
   },
   {
    "group": "Probabilidade condicional",
    "title": "Conceito"
   },
   {
    "group": "Probabilidade condicional",
    "title": "Exercícios I"
   },
   {
    "group": "Probabilidade condicional",
    "title": "Exercícios II"
   },
   {
    "group": "Sequências",
    "title": "Numéricas"
   },
   {
    "group": "Sequências",
    "title": "PA"
   },
   {
    "group": "Sequências",
    "title": "Soma da PA"
   },
   {
    "group": "Sequências",
    "title": "PG"
   },
   {
    "group": "Sequências",
    "title": "Soma da PG"
   },
   {
    "group": "Geometria analítica",
    "title": "Distância e ponto médio"
   },
   {
    "group": "Geometria analítica",
    "title": "Colinearidade e área"
   },
   {
    "group": "Geometria analítica",
    "title": "Equação da reta"
   },
   {
    "group": "Geometria analítica",
    "title": "Retas paralelas e perpendiculares"
   },
   {
    "group": "Geometria analítica",
    "title": "Circunferência"
   },
   {
    "group": "Geometria plana",
    "title": "Retas e teorema de Tales"
   },
   {
    "group": "Geometria plana",
    "title": "Pitágoras"
   },
   {
    "group": "Geometria plana",
    "title": "Semelhança de triângulos"
   },
   {
    "group": "Geometria plana",
    "title": "Triângulos: área e perímetro"
   },
   {
    "group": "Geometria plana",
    "title": "Quadriláteros"
   },
   {
    "group": "Geometria plana",
    "title": "Polígonos: ângulos e diagonais"
   },
   {
    "group": "Geometria plana",
    "title": "Círculo e circunferência"
   },
   {
    "group": "Geometria plana",
    "title": "Setor circular"
   },
   {
    "group": "Geometria plana",
    "title": "Polígonos inscritos e circunscritos"
   },
   {
    "group": "Geometria espacial",
    "title": "Poliedros"
   },
   {
    "group": "Geometria espacial",
    "title": "Cubo"
   },
   {
    "group": "Geometria espacial",
    "title": "Paralelepípedo"
   },
   {
    "group": "Geometria espacial",
    "title": "Prismas"
   },
   {
    "group": "Geometria espacial",
    "title": "Pirâmides"
   },
   {
    "group": "Geometria espacial",
    "title": "Cilindros"
   },
   {
    "group": "Geometria espacial",
    "title": "Cones"
   },
   {
    "group": "Geometria espacial",
    "title": "Esferas"
   },
   {
    "group": "Geometria espacial",
    "title": "Troncos"
   }
  ]
 },
 {
  "subject": "Direito Administrativo",
  "topics": [
   {
    "group": "Introdução ao direito administrativo",
    "title": "Conceito"
   },
   {
    "group": "Introdução ao direito administrativo",
    "title": "Estado, governo e administração"
   },
   {
    "group": "Introdução ao direito administrativo",
    "title": "Fontes"
   },
   {
    "group": "Introdução ao direito administrativo",
    "title": "Sistemas e regime jurídico"
   },
   {
    "group": "Princípios administrativos",
    "title": "Introdução"
   },
   {
    "group": "Princípios administrativos",
    "title": "Legalidade"
   },
   {
    "group": "Princípios administrativos",
    "title": "Impessoalidade"
   },
   {
    "group": "Princípios administrativos",
    "title": "Moralidade"
   },
   {
    "group": "Princípios administrativos",
    "title": "Publicidade"
   },
   {
    "group": "Princípios administrativos",
    "title": "Eficiência"
   },
   {
    "group": "Organização administrativa",
    "title": "Administração direta: concentração e desconcentração"
   },
   {
    "group": "Organização administrativa",
    "title": "Órgãos públicos"
   },
   {
    "group": "Organização administrativa",
    "title": "Administração indireta: centralização e descentralização"
   },
   {
    "group": "Organização administrativa",
    "title": "Autarquias"
   },
   {
    "group": "Organização administrativa",
    "title": "Fundações públicas"
   },
   {
    "group": "Organização administrativa",
    "title": "Empresas públicas"
   },
   {
    "group": "Organização administrativa",
    "title": "Sociedades de economia mista"
   },
   {
    "group": "Poderes administrativos",
    "title": "Introdução"
   },
   {
    "group": "Poderes administrativos",
    "title": "Vinculado"
   },
   {
    "group": "Poderes administrativos",
    "title": "Discricionário"
   },
   {
    "group": "Poderes administrativos",
    "title": "Hierárquico"
   },
   {
    "group": "Poderes administrativos",
    "title": "Disciplinar"
   },
   {
    "group": "Poderes administrativos",
    "title": "Regulamentar"
   },
   {
    "group": "Poderes administrativos",
    "title": "Polícia: conceito"
   },
   {
    "group": "Poderes administrativos",
    "title": "Polícia: atributos"
   },
   {
    "group": "Poderes administrativos",
    "title": "Polícia administrativa versus judiciária"
   },
   {
    "group": "Poderes administrativos",
    "title": "Ciclo de polícia"
   },
   {
    "group": "Atos administrativos",
    "title": "Ato e fato administrativo"
   },
   {
    "group": "Atos administrativos",
    "title": "Conceito"
   },
   {
    "group": "Atos administrativos",
    "title": "Atributos"
   },
   {
    "group": "Atos administrativos",
    "title": "Requisitos I"
   },
   {
    "group": "Atos administrativos",
    "title": "Requisitos II"
   },
   {
    "group": "Atos administrativos",
    "title": "Classificação"
   },
   {
    "group": "Atos administrativos",
    "title": "Espécies"
   },
   {
    "group": "Atos administrativos",
    "title": "Extinção I"
   },
   {
    "group": "Atos administrativos",
    "title": "Extinção I (continuação)"
   },
   {
    "group": "Atos administrativos",
    "title": "Extinção II"
   },
   {
    "group": "Agentes públicos",
    "title": "Classificação"
   },
   {
    "group": "Agentes públicos",
    "title": "Disposições constitucionais gerais"
   },
   {
    "group": "Agentes públicos",
    "title": "Direitos"
   },
   {
    "group": "Agentes públicos",
    "title": "Remuneração"
   },
   {
    "group": "Agentes públicos",
    "title": "Irredutibilidade e acumulação"
   },
   {
    "group": "Agentes públicos",
    "title": "Art. 38"
   },
   {
    "group": "Agentes públicos",
    "title": "Art. 39 I"
   },
   {
    "group": "Agentes públicos",
    "title": "Art. 39 II"
   },
   {
    "group": "Agentes públicos",
    "title": "Art. 40: aposentadoria I"
   },
   {
    "group": "Agentes públicos",
    "title": "Art. 40: aposentadoria II"
   },
   {
    "group": "Agentes públicos",
    "title": "Art. 41: estabilidade"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Conceitos"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Concurso público I"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Concurso público II"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Estabilidade"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Greve"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Provimento I"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Provimento II"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Disponibilidade e aproveitamento"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Vacância"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Deslocamentos"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Remuneração"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Teto e descontos"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Indenizações"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Férias"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Gratificações"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Adicionais"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Licenças I"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Licenças II"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Afastamentos"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Concessões e tempo de serviço"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Petição"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Deveres"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Proibições"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Acumulação e responsabilidades"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Penalidades I"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Penalidades II"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Sindicância"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "PAD I"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "PAD II"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Seguridade I"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Seguridade II"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Disposições gerais e finais"
   },
   {
    "group": "Lei 8.112/1990",
    "title": "Súmulas"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Conceito, competência e obrigação de licitar"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Princípios I"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Princípios II"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Agentes"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Processo licitatório: objetivos"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Plano de contratação anual"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Fases I"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Fases II"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Pregão"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Concorrência"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Concurso"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Leilão"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Diálogo competitivo"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Menor preço e maior desconto"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Melhor técnica e conteúdo artístico"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Técnica e preço"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Maior lance e retorno econômico"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Contratação direta: introdução"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Inexigibilidade I"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Inexigibilidade II"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Dispensável I"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Dispensável II"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Dispensada"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Credenciamento"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Pré-qualificação"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Manifestação de interesse"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Registro de preços"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Registro cadastral"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Contratos: conceito e formalização"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Garantias e seguro-garantia"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Prerrogativas"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Duração"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Motivos de extinção"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Formas de extinção"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Recebimento do objeto"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Nulidade"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Infrações e sanções"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Apuração de infrações"
   },
   {
    "group": "Lei 14.133/2021",
    "title": "Disposições finais"
   },
   {
    "group": "Controle administrativo",
    "title": "Conceito e abrangência"
   },
   {
    "group": "Controle administrativo",
    "title": "Classificação I"
   },
   {
    "group": "Controle administrativo",
    "title": "Classificação II"
   },
   {
    "group": "Controle administrativo",
    "title": "Classificação III"
   },
   {
    "group": "Controle administrativo",
    "title": "Controle administrativo"
   },
   {
    "group": "Controle administrativo",
    "title": "Controle legislativo"
   },
   {
    "group": "Controle administrativo",
    "title": "Controle judicial"
   },
   {
    "group": "Responsabilidade civil do Estado",
    "title": "Histórico"
   },
   {
    "group": "Responsabilidade civil do Estado",
    "title": "Risco administrativo"
   },
   {
    "group": "Responsabilidade civil do Estado",
    "title": "Culpa anônima"
   },
   {
    "group": "Responsabilidade civil do Estado",
    "title": "Excludentes"
   },
   {
    "group": "Responsabilidade civil do Estado",
    "title": "Atenuantes"
   },
   {
    "group": "Responsabilidade civil do Estado",
    "title": "Estado garantidor"
   },
   {
    "group": "Responsabilidade civil do Estado",
    "title": "Risco integral"
   },
   {
    "group": "Serviços públicos",
    "title": "Conceito e classificação"
   },
   {
    "group": "Serviços públicos",
    "title": "Regulamentação e controle"
   },
   {
    "group": "Serviços públicos",
    "title": "Formas, requisitos e delegação"
   },
   {
    "group": "Improbidade administrativa",
    "title": "Disposições gerais"
   },
   {
    "group": "Improbidade administrativa",
    "title": "Atos em espécie"
   },
   {
    "group": "Improbidade administrativa",
    "title": "Declaração de bens e procedimento administrativo"
   },
   {
    "group": "Improbidade administrativa",
    "title": "Procedimento judicial"
   },
   {
    "group": "Improbidade administrativa",
    "title": "Disposições penais e prescrição"
   },
   {
    "group": "Processo administrativo",
    "title": "Princípios"
   },
   {
    "group": "Processo administrativo",
    "title": "Decadência, preclusão e PAD"
   }
  ]
 },
 {
  "subject": "Informática",
  "topics": [
   {
    "group": "Geral",
    "title": "Introdução à informática"
   },
   {
    "group": "Hardware",
    "title": "Dispositivos e periféricos"
   },
   {
    "group": "Hardware",
    "title": "Processadores"
   },
   {
    "group": "Hardware",
    "title": "Arquitetura de memória"
   },
   {
    "group": "Hardware",
    "title": "Tipos de memória"
   },
   {
    "group": "Hardware",
    "title": "Placa-mãe, chipset e barramentos"
   },
   {
    "group": "Hardware",
    "title": "Unidades de medida"
   },
   {
    "group": "Hardware",
    "title": "RAID I"
   },
   {
    "group": "Hardware",
    "title": "RAID II"
   },
   {
    "group": "Segurança da informação",
    "title": "Bot, backdoor, exploit, hijacker e ransomware: conceitos defensivos"
   },
   {
    "group": "Segurança da informação",
    "title": "Scareware, rootkit, sniffers e cryptojacking: conceitos defensivos"
   },
   {
    "group": "Segurança da informação",
    "title": "Tipos de vírus"
   },
   {
    "group": "Segurança da informação",
    "title": "Spyware, worm e trojan"
   },
   {
    "group": "Segurança da informação",
    "title": "Proteção"
   },
   {
    "group": "Segurança da informação",
    "title": "Engenharia social, phishing e pharming: prevenção"
   },
   {
    "group": "Segurança da informação",
    "title": "Spam, hoax, força bruta, spoofing, DoS e DDoS: prevenção"
   },
   {
    "group": "Segurança da informação",
    "title": "Políticas e senhas"
   },
   {
    "group": "Segurança da informação",
    "title": "Princípios"
   },
   {
    "group": "Segurança da informação",
    "title": "Criptografia simétrica e assimétrica"
   },
   {
    "group": "Segurança da informação",
    "title": "Certificados digitais"
   },
   {
    "group": "Segurança da informação",
    "title": "Assinaturas e carimbos digitais"
   },
   {
    "group": "Segurança da informação",
    "title": "Backup I"
   },
   {
    "group": "Segurança da informação",
    "title": "Backup II"
   },
   {
    "group": "Segurança da informação",
    "title": "Backup III"
   },
   {
    "group": "Software",
    "title": "Licenças"
   },
   {
    "group": "Software",
    "title": "Tipos, firmware e BIOS"
   },
   {
    "group": "Software",
    "title": "Sistemas operacionais"
   },
   {
    "group": "Word 2019",
    "title": "Interface, arquivo e formatos"
   },
   {
    "group": "Word 2019",
    "title": "Área de transferência e fonte"
   },
   {
    "group": "Word 2019",
    "title": "Parágrafo, estilos e edição"
   },
   {
    "group": "Word 2019",
    "title": "Inserir e layout"
   },
   {
    "group": "Word 2019",
    "title": "Design, referências, correspondências, revisão e exibir"
   },
   {
    "group": "Excel 2019",
    "title": "Formatos, planilhas, cálculos e operadores"
   },
   {
    "group": "Excel 2019",
    "title": "Operadores de texto, referência e comparação"
   },
   {
    "group": "Excel 2019",
    "title": "Endereços relativo, misto e absoluto"
   },
   {
    "group": "Excel 2019",
    "title": "SOMA, CONT.NÚM, CONT.VALORES, CONT.SE, CONTAR.VAZIO, SOMASE"
   },
   {
    "group": "Excel 2019",
    "title": "MÉDIA, MEDIANA, MOD, MÁXIMO, MÍNIMO, MAIOR, MENOR, AGORA, HOJE"
   },
   {
    "group": "Excel 2019",
    "title": "ARRED, INT, TRUNCAR, arredondamentos, RAIZ, PROCV"
   },
   {
    "group": "Excel 2019",
    "title": "Formatação e alça de preenchimento"
   },
   {
    "group": "Excel 2019",
    "title": "Gráficos"
   },
   {
    "group": "PowerPoint 2019",
    "title": "Formatos e página inicial"
   },
   {
    "group": "PowerPoint 2019",
    "title": "Inserção, animações, transições e design"
   },
   {
    "group": "PowerPoint 2019",
    "title": "Apresentação e mestres"
   },
   {
    "group": "Google Docs",
    "title": "Editor de texto I"
   },
   {
    "group": "Google Docs",
    "title": "Editor de texto II"
   },
   {
    "group": "Google Docs",
    "title": "Editor de texto III"
   },
   {
    "group": "Google Docs",
    "title": "Planilhas I"
   },
   {
    "group": "Google Docs",
    "title": "Planilhas II"
   },
   {
    "group": "Google Docs",
    "title": "Planilhas III"
   },
   {
    "group": "Google Docs",
    "title": "Planilhas IV"
   },
   {
    "group": "Google Docs",
    "title": "Planilhas V"
   },
   {
    "group": "Google Docs",
    "title": "Planilhas VI"
   },
   {
    "group": "Google Docs",
    "title": "Planilhas VII"
   },
   {
    "group": "Google Docs",
    "title": "Apresentações I"
   },
   {
    "group": "Google Docs",
    "title": "Apresentações II"
   },
   {
    "group": "Google Docs",
    "title": "Formulários"
   },
   {
    "group": "Redes",
    "title": "Características, funções e web profunda"
   },
   {
    "group": "Redes",
    "title": "Topologias e alcance PAN/LAN/MAN/WAN"
   },
   {
    "group": "Redes",
    "title": "Dispositivos"
   },
   {
    "group": "Redes",
    "title": "TCP/IP, OSI e camadas"
   },
   {
    "group": "Redes",
    "title": "Física, enlace e rede"
   },
   {
    "group": "Redes",
    "title": "Transporte: TCP e UDP"
   },
   {
    "group": "Redes",
    "title": "Aplicação: navegação e acesso remoto"
   },
   {
    "group": "Redes",
    "title": "Protocolos de e-mail"
   },
   {
    "group": "Redes",
    "title": "Webmail e clientes"
   },
   {
    "group": "Redes",
    "title": "Thunderbird"
   },
   {
    "group": "Redes",
    "title": "Outlook 2021"
   },
   {
    "group": "Redes",
    "title": "Navegação, dados e sessões"
   },
   {
    "group": "Redes",
    "title": "Links, URLs, domínios e endereços de e-mail"
   },
   {
    "group": "Redes",
    "title": "IoT"
   },
   {
    "group": "Redes",
    "title": "Chrome"
   },
   {
    "group": "Redes",
    "title": "Firefox"
   },
   {
    "group": "Redes",
    "title": "Edge"
   },
   {
    "group": "Redes",
    "title": "Buscadores e comandos"
   },
   {
    "group": "Redes",
    "title": "Nuvem, armazenamento, IaaS, PaaS, SaaS"
   },
   {
    "group": "Redes",
    "title": "Virtualização"
   },
   {
    "group": "Redes",
    "title": "Fóruns, listas, chat e RSS"
   },
   {
    "group": "Redes",
    "title": "Produtividade"
   },
   {
    "group": "Redes",
    "title": "IP, máscaras e sub-redes I"
   },
   {
    "group": "Redes",
    "title": "IP, máscaras e sub-redes II"
   },
   {
    "group": "Redes",
    "title": "Convergência"
   },
   {
    "group": "Redes",
    "title": "VoIP"
   },
   {
    "group": "Redes",
    "title": "Telefonia, rádio, TV e dados"
   },
   {
    "group": "Redes",
    "title": "Banda, capacidade, multiplexação e sinal"
   },
   {
    "group": "Redes",
    "title": "Codificação"
   },
   {
    "group": "Word 2021",
    "title": "Interface, arquivo e formatos"
   },
   {
    "group": "Word 2021",
    "title": "Área de transferência e fonte"
   },
   {
    "group": "Word 2021",
    "title": "Parágrafo, estilos e edição"
   },
   {
    "group": "Word 2021",
    "title": "Inserir e layout"
   },
   {
    "group": "Word 2021",
    "title": "Design, referências, correspondências, revisão e exibir"
   },
   {
    "group": "Excel 2021",
    "title": "Formatos, planilhas, cálculos e operadores"
   },
   {
    "group": "Excel 2021",
    "title": "Operadores de texto, referência e comparação"
   },
   {
    "group": "Excel 2021",
    "title": "Endereços relativo, misto e absoluto"
   },
   {
    "group": "Excel 2021",
    "title": "SOMA, CONT.NÚM, CONT.VALORES, CONT.SE, CONTAR.VAZIO, SOMASE"
   },
   {
    "group": "Excel 2021",
    "title": "MÉDIA, MEDIANA, MOD, MÁXIMO, MÍNIMO, MAIOR, MENOR, AGORA, HOJE"
   },
   {
    "group": "Excel 2021",
    "title": "ARRED, INT, TRUNCAR, arredondamentos, RAIZ, PROCV"
   },
   {
    "group": "Excel 2021",
    "title": "Formatação e alça de preenchimento"
   },
   {
    "group": "Excel 2021",
    "title": "Gráficos"
   },
   {
    "group": "PowerPoint 2021",
    "title": "Formatos e página inicial"
   },
   {
    "group": "PowerPoint 2021",
    "title": "Inserção, animações, transições e design"
   },
   {
    "group": "PowerPoint 2021",
    "title": "Apresentação e mestres"
   }
  ]
 }
];
