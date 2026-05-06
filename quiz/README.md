# Quiz da Galera

Quiz de múltipla escolha pra brincar com o pessoal. Tem duas formas de importar pro Google Forms.

## Opção 1 — Google Apps Script (recomendada, 100% automática)

1. Acesse https://script.google.com e crie um novo projeto.
2. Apague o conteúdo padrão e cole o conteúdo de `quiz-da-galera.gs`.
3. Salve (Ctrl+S) e dê um nome ao projeto.
4. Selecione a função `criarQuizDaGalera` na barra de cima e clique em **Executar**.
5. Autorize o acesso na primeira execução.
6. Veja os logs (`Ctrl+Enter` ou menu **Ver > Logs/Execuções**) — o link do form vai aparecer lá. O form também fica salvo no seu Google Drive.

## Opção 2 — CSV via addon

O Google Forms não importa CSV nativamente, mas o addon **"Form Builder for Sheets"** (ou similar) consegue ler o `quiz-da-galera.csv` e gerar as perguntas.

## Participantes

França, Heber, Thaís, Mota, Mati, Gabi, Walter, Vilaça, Anna Laura, Abel, Bigode, Miles, Vinicius

## Editando

- Pra trocar/adicionar perguntas: edite o array `PERGUNTAS` no `.gs`.
- Pra mexer nos participantes: edite o array `PARTICIPANTES`.
