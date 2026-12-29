// Catálogo automático: apenas títulos, categorias e tamanhos; sem URLs/IDs de arquivos, credenciais ou conteúdo dos PDFs.
const LIBRARY_CATALOG = [
  {
    "name": "instrucoes.pdf",
    "subject": "_ BONUS e Instruções _",
    "category": "Outros",
    "questionCount": null,
    "size": 8157
  },
  {
    "name": "Português - Resumos em Mapas Mentais PORTUGUES-1.pdf",
    "subject": "_ BONUS e Instruções _",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 44556384
  },
  {
    "name": "Caderno de Questões Comentadas de Administração de Recursos Materiais para Concursos - 3.000 Questões.pdf",
    "subject": "Administração de Recursos Materiais",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 61341691
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Geral para Concursos - 1.000 Questões.pdf",
    "subject": "Administração Geral",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20081008
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Geral para Concursos - 2.000 Questões.pdf",
    "subject": "Administração Geral",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40604411
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Geral para Concursos - 3.000 Questões.pdf",
    "subject": "Administração Geral",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 61351486
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Geral para Concursos - 5.000 Questões.pdf",
    "subject": "Administração Geral",
    "category": "Caderno de questões",
    "questionCount": 5000,
    "size": 102097601
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Geral para Concursos - 500 Questões.pdf",
    "subject": "Administração Geral",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10199079
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Pública para Concursos - 1.000 Questões.pdf",
    "subject": "Administração Pública",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20182529
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Pública para Concursos - 2.000 Questões.pdf",
    "subject": "Administração Pública",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40891974
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Pública para Concursos - 3.000 Questões.pdf",
    "subject": "Administração Pública",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 62031777
  },
  {
    "name": "Caderno de Questões Comentadas de Administração Pública para Concursos - 500 Questões.pdf",
    "subject": "Administração Pública",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10228185
  },
  {
    "name": "Caderno de Questões Comentadas de Atualidades para Concursos - 1.000 Questões.pdf",
    "subject": "Atualidades",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 19747428
  },
  {
    "name": "Caderno de Questões Comentadas de Atualidades para Concursos - 2.000 Questões.pdf",
    "subject": "Atualidades",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40087824
  },
  {
    "name": "Caderno de Questões Comentadas de Atualidades para Concursos - 500 Questões.pdf",
    "subject": "Atualidades",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 9987442
  },
  {
    "name": "Caderno de Questões Comentadas de Auditoria para Concursos - 1.000 Questões.pdf",
    "subject": "Auditoria",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20014844
  },
  {
    "name": "Caderno de Questões Comentadas de Auditoria para Concursos - 2.000 Questões.pdf",
    "subject": "Auditoria",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40540924
  },
  {
    "name": "Caderno de Questões Comentadas de Auditoria para Concursos - 500 Questões.pdf",
    "subject": "Auditoria",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10125277
  },
  {
    "name": "Caderno de Questões Comentadas de Auditoria Governamental para Concursos - 1.000 Questões.pdf",
    "subject": "Auditoria Governamental",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20372134
  },
  {
    "name": "Caderno de Questões Comentadas de Auditoria Governamental para Concursos - 500 Questões.pdf",
    "subject": "Auditoria Governamental",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10295566
  },
  {
    "name": "Caderno de Questões Comentadas de Conhecimentos Bancários para Concursos - 500 Questões.pdf",
    "subject": "Conhecimentos Bancários",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10244756
  },
  {
    "name": "Caderno de Questões Comentadas de Conhecimentos Gerais para Concursos - 1.000 Questões.pdf",
    "subject": "Conhecimentos Gerais",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20177338
  },
  {
    "name": "Caderno de Questões Comentadas de Conhecimentos Gerais para Concursos - 2.000 Questões.pdf",
    "subject": "Conhecimentos Gerais",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40666815
  },
  {
    "name": "Caderno de Questões Comentadas de Conhecimentos Gerais para Concursos - 3.000 Questões.pdf",
    "subject": "Conhecimentos Gerais",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 61456898
  },
  {
    "name": "Caderno de Questões Comentadas de Conhecimentos Gerais para Concursos - 500 Questões.pdf",
    "subject": "Conhecimentos Gerais",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10248908
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade de Custos para Concursos - 1.000 Questões.pdf",
    "subject": "Contabilidade de Custos",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 19882897
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade de Custos para Concursos - 500 Questões.pdf",
    "subject": "Contabilidade de Custos",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10065027
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Geral para Concursos - 1.000 Questões.pdf",
    "subject": "Contabilidade Geral",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20016579
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Geral para Concursos - 2.000 Questões.pdf",
    "subject": "Contabilidade Geral",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40560869
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Geral para Concursos - 3.000 Questões.pdf",
    "subject": "Contabilidade Geral",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 61220830
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Geral para Concursos - 500 Questões.pdf",
    "subject": "Contabilidade Geral",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10129548
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Pública para Concursos - 1.000 Questões.pdf",
    "subject": "Contabilidade Pública",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20114462
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Pública para Concursos - 2.000 Questões.pdf",
    "subject": "Contabilidade Pública",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40772068
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Pública para Concursos - 3.000 Questões.pdf",
    "subject": "Contabilidade Pública",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 61659927
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Pública para Concursos - 5.000 Questões.pdf",
    "subject": "Contabilidade Pública",
    "category": "Caderno de questões",
    "questionCount": 5000,
    "size": 103071408
  },
  {
    "name": "Caderno de Questões Comentadas de Contabilidade Pública para Concursos - 500 Questões.pdf",
    "subject": "Contabilidade Pública",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10177875
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Administrativo para Concursos - 3.000 Questões.pdf",
    "subject": "Direito Administrativo",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 62394124
  },
  {
    "name": "DA - Administração_Publica.pdf",
    "subject": "Direito Administrativo",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 8555217
  },
  {
    "name": "DA - Atos_e_Poderes_Administrativos.pdf",
    "subject": "Direito Administrativo",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 15287650
  },
  {
    "name": "DA - Principios_Administrativos.pdf",
    "subject": "Direito Administrativo",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 9126022
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Civil para Concursos - 1.000 Questões.pdf",
    "subject": "Direito Civil",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20364138
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Civil para Concursos - 2.000 Questões.pdf",
    "subject": "Direito Civil",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 41253352
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Civil para Concursos - 3.000 Questões.pdf",
    "subject": "Direito Civil",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 62275571
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Civil para Concursos - 500 Questões.pdf",
    "subject": "Direito Civil",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10309522
  },
  {
    "name": "DC - Bens.pdf",
    "subject": "Direito Civil",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2259468
  },
  {
    "name": "DC - Direito_Real_Hipoteca.pdf",
    "subject": "Direito Civil",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2038397
  },
  {
    "name": "DC - Lei_de_Introdução_as_Normas_do_Direito_Brasileiro.pdf",
    "subject": "Direito Civil",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 6620022
  },
  {
    "name": "DC - Negocio_Juridico.pdf",
    "subject": "Direito Civil",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 6369933
  },
  {
    "name": "DC - Obrigações.pdf",
    "subject": "Direito Civil",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2182200
  },
  {
    "name": "DC - Pessoa_Juridica.pdf",
    "subject": "Direito Civil",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 8456529
  },
  {
    "name": "DC - Pessoa_Natural_Domicilio.pdf",
    "subject": "Direito Civil",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3765184
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Constitucional para Concursos - 1.000 Questões.pdf",
    "subject": "Direito Constitucional",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20432272
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Constitucional para Concursos - 2.000 Questões.pdf",
    "subject": "Direito Constitucional",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 41381689
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Constitucional para Concursos - 3.000 Questões.pdf",
    "subject": "Direito Constitucional",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 62504799
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Constitucional para Concursos - 5.000 Questões.pdf",
    "subject": "Direito Constitucional",
    "category": "Caderno de questões",
    "questionCount": 5000,
    "size": 104292288
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Constitucional para Concursos - 500 Questões.pdf",
    "subject": "Direito Constitucional",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10372084
  },
  {
    "name": "DConst - Administração_Publica.pdf",
    "subject": "Direito Constitucional",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3254875
  },
  {
    "name": "DConst - Direitos_Fundamentais_Individuais_Coletivos_Sociais_e_Políticos.pdf",
    "subject": "Direito Constitucional",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 15173637
  },
  {
    "name": "DConst - Nacionalidade.pdf",
    "subject": "Direito Constitucional",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 6241535
  },
  {
    "name": "Caderno de Questões Comentadas de Direito do Consumidor para Concursos - 1.000 Questões.pdf",
    "subject": "Direito do Consumidor",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20594835
  },
  {
    "name": "Caderno de Questões Comentadas de Direito do Consumidor para Concursos - 500 Questões.pdf",
    "subject": "Direito do Consumidor",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10412751
  },
  {
    "name": "DT - Contrato_de_Trabalho.pdf",
    "subject": "Direito do Trabalho",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3982270
  },
  {
    "name": "DT - Direitos_Sociais.pdf",
    "subject": "Direito do Trabalho",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2030888
  },
  {
    "name": "DT - Duração_da_Jornada.pdf",
    "subject": "Direito do Trabalho",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3591365
  },
  {
    "name": "DT - Principios_e_Fontes.pdf",
    "subject": "Direito do Trabalho",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2596847
  },
  {
    "name": "DT - Relação_de_Trabalho.pdf",
    "subject": "Direito do Trabalho",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 4633951
  },
  {
    "name": "DE - Fontes_Principios_Justiça_Eleitoral.pdf",
    "subject": "Direito Eleitoral",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 4136699
  },
  {
    "name": "DE - Partidos_Politicos_Lei_9.096-95.pdf",
    "subject": "Direito Eleitoral",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 10897729
  },
  {
    "name": "DEmp - Empresa_e_Empresario.pdf",
    "subject": "Direito Empresarial",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 4487388
  },
  {
    "name": "DEmp - Propriedade_Industrial.pdf",
    "subject": "Direito Empresarial",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 1830172
  },
  {
    "name": "DEmp - Titulos_de_Credito.pdf",
    "subject": "Direito Empresarial",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 1606051
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Financeiro para Concursos - 1.000 Questões.pdf",
    "subject": "Direito Financeiro",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20236713
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Financeiro para Concursos - 500 Questões.pdf",
    "subject": "Direito Financeiro",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10237432
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Penal para Concursos - 1.000 Questões.pdf",
    "subject": "Direito Penal",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20339859
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Penal para Concursos - 2.000 Questões.pdf",
    "subject": "Direito Penal",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 41228067
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Penal para Concursos - 3.000 Questões.pdf",
    "subject": "Direito Penal",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 62144857
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Penal para Concursos - 500 Questões.pdf",
    "subject": "Direito Penal",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10307368
  },
  {
    "name": "DPG - Concurso_de_Pessoas_e_de_Crimes.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 5604490
  },
  {
    "name": "DPN - Contravenção_Penal.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3343714
  },
  {
    "name": "DPN - Crime_Contra_Administração_Financeira.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 9522803
  },
  {
    "name": "DPN - Crimes_Contra_a_Vida.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 4591196
  },
  {
    "name": "DPN - Crimes_Contra_o_Patrimônio.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 8687836
  },
  {
    "name": "DPN - Crimes_Contra_Previdência_Social.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 10967737
  },
  {
    "name": "DPN - Lei_Penal.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 12094638
  },
  {
    "name": "DPN - Suspensão_Condicional.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 5110372
  },
  {
    "name": "DPN - Teoria_Geral_do_Crime.pdf",
    "subject": "Direito Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 7519442
  },
  {
    "name": "DP - Beneficios_Previdenciários.pdf",
    "subject": "Direito Previdenciario",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 12754767
  },
  {
    "name": "DP - Classificacao_Filiação_Beneficiário.pdf",
    "subject": "Direito Previdenciario",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 12337305
  },
  {
    "name": "DP - Completo_203_paginas.pdf",
    "subject": "Direito Previdenciario",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 34948447
  },
  {
    "name": "DP - Custeio_Fontes_Salario_de_Contribuição_Lei_8.212.pdf",
    "subject": "Direito Previdenciario",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3841301
  },
  {
    "name": "DP - Custeio_Lei_8.212_Contribuições.pdf",
    "subject": "Direito Previdenciario",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 8613173
  },
  {
    "name": "DP - Evolução_Legislativa.pdf",
    "subject": "Direito Previdenciario",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3663460
  },
  {
    "name": "DP - Seguridade_Social_Principios_Previdenciarios.pdf",
    "subject": "Direito Previdenciario",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 5529994
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Processual Civil para Concursos - 1.000 Questões.pdf",
    "subject": "Direito Processual Civil",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20714093
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Processual Civil para Concursos - 500 Questões.pdf",
    "subject": "Direito Processual Civil",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10531897
  },
  {
    "name": "Direito_Processual_Civil.pdf",
    "subject": "Direito Processual Civil",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 8044873
  },
  {
    "name": "Direito_Processual_do_trabalho.pdf",
    "subject": "Direito Processual do trabalho",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 5872472
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Processual Penal para Concursos - 1.000 Questões.pdf",
    "subject": "Direito Processual Penal",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20635807
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Processual Penal para Concursos - 2.000 Questões.pdf",
    "subject": "Direito Processual Penal",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 42026106
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Processual Penal para Concursos - 500 Questões.pdf",
    "subject": "Direito Processual Penal",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10430482
  },
  {
    "name": "DPP - Ação_Penal.pdf",
    "subject": "Direito Processual Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 7393395
  },
  {
    "name": "DPP - Incitações_e_Intimações.pdf",
    "subject": "Direito Processual Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 4272647
  },
  {
    "name": "DPP - Inquérito_Policial.pdf",
    "subject": "Direito Processual Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 7095529
  },
  {
    "name": "DPP - Juízado_Especial_Criminal_JECRIM.pdf",
    "subject": "Direito Processual Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 5035550
  },
  {
    "name": "DPP - Provas_e_Prisão.pdf",
    "subject": "Direito Processual Penal",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 8013070
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Sanitário para Concursos - 1.000 Questões.pdf",
    "subject": "Direito Sanitário",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20500082
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Sanitário para Concursos - 2.000 Questões.pdf",
    "subject": "Direito Sanitário",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 41550009
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Sanitário para Concursos - 3.000 Questões.pdf",
    "subject": "Direito Sanitário",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 62843908
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Sanitário para Concursos - 500 Questões.pdf",
    "subject": "Direito Sanitário",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10375561
  },
  {
    "name": "Caderno de Questões Comentadas de Direito Tributário para Concursos - 500 Questões.pdf",
    "subject": "Direito Tributário",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10408467
  },
  {
    "name": "DTr - Administração_Tributaria.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 1600175
  },
  {
    "name": "DTr - Competência_Tributaria.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2561654
  },
  {
    "name": "DTr - Conceitos_Iniciais.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2045172
  },
  {
    "name": "DTr - Crédito_Tributario.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 6466759
  },
  {
    "name": "DTr - Fontes_Legislação_Tributaria.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3156520
  },
  {
    "name": "DTr - Limites_ao_Poder_de_Tributar.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 1823596
  },
  {
    "name": "DTr - Limites_do_Poder_de_Tributar.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3643711
  },
  {
    "name": "DTr - Obrigações_e_Responsabilidades_Tributarias.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3640916
  },
  {
    "name": "DTr - Tributos_em_Espécie.pdf",
    "subject": "Direito Tributário",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 5419985
  },
  {
    "name": "Caderno de Questões Comentadas de Economia para Concursos - 1.000 Questões.pdf",
    "subject": "Economia",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20089549
  },
  {
    "name": "Caderno de Questões Comentadas de Economia para Concursos - 2.000 Questões.pdf",
    "subject": "Economia",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40637447
  },
  {
    "name": "Caderno de Questões Comentadas de Economia para Concursos - 500 Questões.pdf",
    "subject": "Economia",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10230690
  },
  {
    "name": "Caderno de Questões Comentadas de Estatística para Concursos - 1.000 Questões.pdf",
    "subject": "Estatística",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 19637638
  },
  {
    "name": "Caderno de Questões Comentadas de Estatística para Concursos - 500 Questões.pdf",
    "subject": "Estatística",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 9962321
  },
  {
    "name": "Caderno de Questões Comentadas de Gerência de Projetos para Concursos - 1.000 Questões.pdf",
    "subject": "Gerência de Projetos",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 19934351
  },
  {
    "name": "Caderno de Questões Comentadas de Gerência de Projetos para Concursos - 500 Questões.pdf",
    "subject": "Gerência de Projetos",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10085488
  },
  {
    "name": "Caderno de Questões Comentadas de Noções de Informática para Concursos - 1.000 Questões.pdf",
    "subject": "Informática",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20049374
  },
  {
    "name": "Caderno de Questões Comentadas de Noções de Informática para Concursos - 2.000 Questões.pdf",
    "subject": "Informática",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40553362
  },
  {
    "name": "Informatica - Criptografias_e_Backups.pdf",
    "subject": "Informática",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 3098036
  },
  {
    "name": "Informática - Hardware.pdf",
    "subject": "Informática",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2045881
  },
  {
    "name": "Informatica - Linux.pdf",
    "subject": "Informática",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 2597253
  },
  {
    "name": "Informatica - Malware_e_ Ataques.pdf",
    "subject": "Informática",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 7856604
  },
  {
    "name": "Informatica - Sistemas_Operacionais.pdf",
    "subject": "Informática",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 5126828
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Ambiental para Concursos - 1.000 Questões.pdf",
    "subject": "Legislação Ambiental",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20574705
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Ambiental para Concursos - 500 Questões.pdf",
    "subject": "Legislação Ambiental",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10440249
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação da Saúde para Concursos - 1.000 Questões.pdf",
    "subject": "Legislação da Saúde",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20532858
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação da Saúde para Concursos - 500 Questões.pdf",
    "subject": "Legislação da Saúde",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10397375
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Digital para Concursos - 1.000 Questões.pdf",
    "subject": "Legislação Digital",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20266065
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Digital para Concursos - 500 Questões.pdf",
    "subject": "Legislação Digital",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10224613
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Educacional para Concursos - 1.000 Questões.pdf",
    "subject": "Legislação Educacional",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20665361
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Educacional para Concursos - 500 Questões.pdf",
    "subject": "Legislação Educacional",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10449133
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Financeira para Concursos - 1.000 Questões.pdf",
    "subject": "Legislação Financeira",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20350895
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Financeira para Concursos - 2.000 Questões.pdf",
    "subject": "Legislação Financeira",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 41339185
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Financeira para Concursos - 500 Questões.pdf",
    "subject": "Legislação Financeira",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10295701
  },
  {
    "name": "Caderno de Questões Comentadas de Legislação Urbanística para Concursos - 500 Questões.pdf",
    "subject": "Legislação Urbanística",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10402096
  },
  {
    "name": "Caderno de Questões Comentadas de Matemática para Concursos - 5.000 Questões.pdf",
    "subject": "Matemática",
    "category": "Caderno de questões",
    "questionCount": 5000,
    "size": 98664043
  },
  {
    "name": "Caderno de Questões Comentadas de Matemática Financeira para Concursos - 1.000 Questões.pdf",
    "subject": "Matemática Financeira",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 19654603
  },
  {
    "name": "Caderno de Questões Comentadas de Matemática Financeira para Concursos - 500 Questões.pdf",
    "subject": "Matemática Financeira",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 9941791
  },
  {
    "name": "Caderno de Questões Comentadas de Língua Portuguesa para Concursos - 1.000 Questões.pdf",
    "subject": "Português",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 19700101
  },
  {
    "name": "Caderno de Questões Comentadas de Língua Portuguesa para Concursos - 2.000 Questões.pdf",
    "subject": "Português",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 39792489
  },
  {
    "name": "Caderno de Questões Comentadas de Língua Portuguesa para Concursos - 3.000 Questões.pdf",
    "subject": "Português",
    "category": "Caderno de questões",
    "questionCount": 3000,
    "size": 60120418
  },
  {
    "name": "Caderno de Questões Comentadas de Língua Portuguesa para Concursos - 5.000 Questões.pdf",
    "subject": "Português",
    "category": "Caderno de questões",
    "questionCount": 5000,
    "size": 100122795
  },
  {
    "name": "Caderno de Questões Comentadas de Língua Portuguesa para Concursos - 500 Questões.pdf",
    "subject": "Português",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 9978962
  },
  {
    "name": "Português - 66_Mapas_Mentais.pdf",
    "subject": "Português",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 10240497
  },
  {
    "name": "Caderno de Questões Comentadas de Raciocínio Lógico para Concursos - 1.000 Questões.pdf",
    "subject": "Raciocínio Lógico",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 19734180
  },
  {
    "name": "Caderno de Questões Comentadas de Raciocínio Lógico para Concursos - 500 Questões.pdf",
    "subject": "Raciocínio Lógico",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10030852
  },
  {
    "name": "Raciocínio_Lógico - Mapas_Mentais.pdf",
    "subject": "Raciocínio Lógico",
    "category": "Mapa mental",
    "questionCount": null,
    "size": 9075787
  },
  {
    "name": "Caderno de Questões Comentadas de Segurança e Saúde no Trabalho para Concursos - 2.000 Questões.pdf",
    "subject": "Segurança e Saúde no Trabalho",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 41714398
  },
  {
    "name": "Caderno de Questões Comentadas de Segurança e Transporte para Concursos - 1.000 Questões.pdf",
    "subject": "Segurança e Transporte",
    "category": "Caderno de questões",
    "questionCount": 1000,
    "size": 20076622
  },
  {
    "name": "Caderno de Questões Comentadas de Segurança e Transporte para Concursos - 2.000 Questões.pdf",
    "subject": "Segurança e Transporte",
    "category": "Caderno de questões",
    "questionCount": 2000,
    "size": 40609415
  },
  {
    "name": "Caderno de Questões Comentadas de Segurança e Transporte para Concursos - 500 Questões.pdf",
    "subject": "Segurança e Transporte",
    "category": "Caderno de questões",
    "questionCount": 500,
    "size": 10190805
  }
];
