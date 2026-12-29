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
- Importação em lote de PDFs, imagens, textos e dados JSON.
- Atalhos para as quatro coleções originais da Biblioteca do Concurseiro.

## Importar catálogo privado do Drive

O catálogo `catalogo_revisao.json`, entregue separadamente e não incluído neste repositório, contém as referências dos 161 PDFs encontrados nas coleções do Drive. Em **Meus materiais**, selecione esse JSON e clique em **Importar selecionados**. Os cadernos aparecerão em **Questões**, os mapas em **Mapas mentais**, e todos serão pesquisáveis por assunto e título em **Meus materiais**. O leitor usa o PDF original quando você está autenticado na conta autorizada; se o Drive bloquear visualização incorporada, use **Abrir PDF original**. A contagem de questões indicada vem do título, não garante questões únicas. Os PDFs não são extraídos nem copiados para o GitHub.

## Importar seu próprio acervo

Em **Meus materiais**, informe uma matéria e a categoria. Selecione vários arquivos licenciados para uso pessoal ou uma pasta inteira no computador. Se deixar a matéria em branco e selecionar a categoria automática, o aplicativo tenta classificá-los pelo nome ou caminho da pasta; os demais ficam em Sem matéria. PDFs e imagens são armazenados e lidos como arquivos; o aplicativo não extrai automaticamente questões a partir de PDFs nem baixa conteúdos protegidos da internet. Para importar questões individualmente pesquisáveis, use um JSON compatível e o botão **Modelo JSON**.

Exemplo JSON:

```json
{
  "questions": [
    {
      "subject": "Português",
      "topic": "Morfologia",
      "exam": "Autoral",
      "question": "Substantivos nomeiam seres e conceitos.",
      "options": ["Certo", "Errado"],
      "answer": 0,
      "explanation": "É uma função do substantivo.",
      "source": "Exemplo autoral"
    }
  ],
  "reviews": [
    {
      "subject": "Português",
      "title": "Substantivos",
      "summary": "Resumo pessoal.",
      "nodes": ["Definição: nomeia", "Exemplo: livro"]
    }
  ]
}
```

O campo `answer` é o índice da alternativa correta, começando em zero; use `null` se não houver gabarito. O campo `exam` pode indicar a banca. Arquivos JSON inválidos são recusados com indicação do erro. Os materiais importados ficam em IndexedDB no navegador (sujeito à quota e à limpeza de dados); o progresso fica em localStorage. Não há sincronização entre dispositivos. Guarde os arquivos originais.

## Privacidade e autoria

Não foram incluídos credenciais, arquivos pagos ou cópia do acervo comercial. As questões iniciais são inéditas/autoria própria, e não foram retiradas de provas reais. Os números anunciados pelas coleções externas não representam itens já importados. A biblioteca original continua exigindo autenticação própria.