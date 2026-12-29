# Revisão

Central pessoal de revisão para concursos, com foco em leitura rápida no almoço e antes de dormir.

## Abrir

O projeto é estático, sem instalação. Para publicar no GitHub Pages, abra **Settings → Pages → Build and deployment → Deploy from a branch**, selecione **main** e **/(root)**, depois salve. Aguarde a publicação. URL esperada: https://wesleygabryel.github.io/revis-o/

Também é possível servir a pasta localmente com `python3 -m http.server 8000` e abrir `http://localhost:8000`.

## O que está incluído

- 40 resumos autorais, 40 questões autorais comentadas e 40 mapas esquemáticos em 15 disciplinas.
- Busca, filtros de disciplina e banca, paginação, revisão guiada, registro de erros e favoritos.
- Modo claro/escuro, animação adaptada a preferências de movimento reduzido, layout responsivo.
- Prompts de revisão para ChatGPT e buscas temáticas no TikTok (não são vídeos selecionados).
- Catálogo automático de 161 PDFs com busca e filtros, sem passo de importação.
- Atalhos para as quatro coleções originais da Biblioteca do Concurseiro.

## Biblioteca automática

A aba **Biblioteca** já apresenta os 161 PDFs catalogados: 97 cadernos de questões, 63 PDFs de mapas e um material adicional. Os filtros de matéria, categoria e título funcionam sem JSON ou upload. Os cadernos e mapas também aparecem nas abas **Questões** e **Mapas mentais**.

O catálogo público contém somente metadados (título, matéria, categoria e tamanho), não contém URLs individuais nem IDs privados do Google Drive. Em um navegador que já recebeu o catálogo privado na versão anterior, os links diretos continuam funcionando; nos demais, o botão **Localizar PDF no Drive** abre a pesquisa pelo título na conta autorizada. Os resultados dependem do acesso e da indexação do Drive. O site não contém os PDFs nem altera suas permissões. O progresso e favoritos permanecem locais.

## Privacidade e autoria

Não foram incluídos credenciais, arquivos pagos ou cópia do conteúdo do acervo comercial. O catálogo contém apenas metadados. As questões iniciais são inéditas/autoria própria, e não foram retiradas de provas reais. Os números anunciados pelas coleções externas não representam itens já importados. A biblioteca original continua exigindo autenticação própria.

## Agenda de revisão

A aba **Agenda de revisão** permite registrar atividades concluídas ou futuras, matéria, assunto, tempo, total de questões, acertos e itens em branco. A fração (ex.: 4/10) é exibida junto ao aproveitamento (40%) e, no formulário, ao saldo opcional de certo/errado (acertos menos erros). Estudo é verde; revisão é roxa. Ao marcar a opção de revisão automática, uma atividade concluída gera apenas uma revisão pendente: até 50% em 1 dia, acima de 50% e abaixo de 80% em 3 dias, a partir de 80% em 7 dias. Sem questões, sugere 3 dias. O registro pode ser editado e o planejamento não é compartilhado entre dispositivos. Os dados existentes da biblioteca e os favoritos continuam separados e preservados.
