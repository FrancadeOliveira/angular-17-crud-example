/**
 * Quiz da Galera — Gerador de Google Form
 *
 * COMO USAR:
 * 1. Acesse https://script.google.com e crie um novo projeto.
 * 2. Cole TODO este arquivo no editor.
 * 3. Clique em "Executar" na função `criarQuizDaGalera`.
 * 4. Autorize o acesso (primeira vez).
 * 5. O link do form vai aparecer no console (Ver > Logs) e também no Drive.
 */

const PARTICIPANTES = [
  'França',
  'Heber',
  'Thaís',
  'Mota',
  'Mati',
  'Gabi',
  'Walter',
  'Vilaça',
  'Anna Laura',
  'Abel',
  'Bigode',
  'Miles',
  'Vinicius'
];

const PERGUNTAS = [
  'Quem seria o primeiro a ser preso?',
  'Quem cairia num golpe do PIX em menos de 5 minutos?',
  'Quem largaria tudo pra morar numa kombi viajando o Brasil?',
  'Quem seria o primeiro a entrar no BBB?',
  'Quem mais provavelmente apostaria a casa no Tigrinho?',
  'Quem chegaria atrasado no próprio casamento?',
  'Quem seria o primeiro a virar influencer fitness sem nunca ter ido na academia?',
  'Quem mais demora pra responder uma mensagem no zap?',
  'Quem cantaria no chuveiro achando que é a Whitney Houston?',
  'Quem teria o pior gosto musical?',
  'Quem seria o crush oficial do escritório?',
  'Quem mais provavelmente seria abduzido por alienígenas (e os ETs devolveriam)?',
  'Quem chora vendo filme da Pixar?',
  'Quem seria o pior padrinho de casamento da história?',
  'Quem comeria sushi vencido só pra não desperdiçar?',
  'Quem seria eliminado primeiro num reality show?',
  'Quem dirige igual o Vin Diesel mas pensando que é a Xuxa?',
  'Quem seria o primeiro a abrir um podcast com tema duvidoso?',
  'Quem ficaria rico do nada e gastaria tudo em 1 mês?',
  'Quem seria o primeiro a se mudar pra outro país sem avisar ninguém?',
  'Quem mais bebe num churrasco?',
  'Quem dorme em qualquer lugar, inclusive em pé?',
  'Quem seria o melhor presidente do Brasil (Deus nos livre)?',
  'Quem briga com o ChatGPT achando que ele tá errado?',
  'Quem seria o primeiro a cair num story do Instagram com promoção falsa?',
  'Quem manda áudio de 7 minutos pra dizer "ok"?',
  'Quem é capaz de levar 3 horas pra escolher o que pedir no iFood?',
  'Quem seria o primeiro a fugir num apocalipse zumbi (e o primeiro a virar zumbi)?',
  'Quem tem o pior senso de direção mesmo com Google Maps?',
  'Quem inventaria uma desculpa absurda pra faltar no trabalho?'
];

function criarQuizDaGalera() {
  const form = FormApp.create('Quiz da Galera 🎉');

  form.setTitle('Quiz da Galera');
  form.setDescription(
    'Responda com sinceridade (ou não). Os votos são anônimos, ' +
    'mas a gente vai descobrir quem votou em quem mesmo assim.'
  );

  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(true);

  PERGUNTAS.forEach((pergunta, index) => {
    const item = form.addMultipleChoiceItem();
    item.setTitle((index + 1) + '. ' + pergunta);
    item.setRequired(true);
    item.setChoices(
      PARTICIPANTES.map(nome => item.createChoice(nome))
    );
  });

  const urlEditor = form.getEditUrl();
  const urlPublica = form.getPublishedUrl();

  Logger.log('=========================================');
  Logger.log('Form criado com sucesso!');
  Logger.log('Editor:  ' + urlEditor);
  Logger.log('Pública: ' + urlPublica);
  Logger.log('=========================================');

  return { editor: urlEditor, publica: urlPublica };
}
