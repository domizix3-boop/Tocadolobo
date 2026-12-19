/** Todos os textos e dados do site ficam aqui: é o primeiro arquivo a editar para mudar conteúdo. */
export const TELEFONE = '5541995861967';
export const TELEFONE_FMT = '+55 41 99586-1967';

export const whatsapp = (mensagem: string) => `https://wa.me/${TELEFONE}?text=${encodeURIComponent(mensagem)}`;
export const MENSAGEM_PADRAO = 'Oi, Tiago! Vi o site da Toca do Lobo e quero conversar sobre o meu cão.';

export const menu = [
  { id: 'sobre', nome: 'Sobre o Tiago' },
  { id: 'especialidades', nome: 'Especialidades' },
  { id: 'como-funciona', nome: 'Como funciona' },
  { id: 'depoimentos', nome: 'Depoimentos' },
  { id: 'contato', nome: 'Contato' },
];

export const queixas = [
  { curto: 'Sofre quando fica só', mensagem: 'Oi, Tiago! Meu cão sofre quando fica sozinho (ansiedade de separação).' },
  { curto: 'Late ou destrói', mensagem: 'Oi, Tiago! Meu cão anda muito agitado, latindo e destruindo coisas.' },
  { curto: 'Não obedece', mensagem: 'Oi, Tiago! Quero trabalhar obediência e comandos com o meu cão.' },
  { curto: 'Acabou de chegar', mensagem: 'Oi, Tiago! Adotei um cão há pouco tempo e quero ajuda na adaptação.' },
  { curto: 'Gênio forte', mensagem: 'Oi, Tiago! Tenho um cão de temperamento forte e quero ajuda.' },
];

type Larguras = readonly [number, number];
export type Especialidade = { titulo: string; texto: string; foto: string; larguras: Larguras; alt: string; mensagem: string; posicao?: string };

export const especialidades: Especialidade[] = [
  {
    titulo: 'Ansiedade de separação',
    texto: 'Choro, latido e desespero quando a porta fecha. Seu cão aprende a ficar só sem sofrer.',
    foto: 'janela',
    larguras: [640, 853],
    alt: 'Cão sozinho em casa olhando pela janela',
    posicao: '30% 34%',
    mensagem: queixas[0].mensagem,
  },
  {
    titulo: 'Agitação, latidos e destruição',
    texto: 'Pulos, latido sem fim, móvel roído: a energia ganha outro rumo.',
    foto: 'latido',
    larguras: [480, 900],
    alt: 'Labrador claro no meio de um latido',
    mensagem: queixas[1].mensagem,
  },
  {
    titulo: 'Obediência básica',
    texto: 'Sentar, ficar, vir quando chamado e os outros combinados do dia a dia.',
    foto: 'sentado',
    larguras: [480, 900],
    alt: 'Cão caramelo sentado e atento numa trilha',
    mensagem: queixas[2].mensagem,
  },
  {
    titulo: 'Cão adotado ou resgatado',
    texto: 'Para quem acabou de chegar se sentir seguro e em casa.',
    foto: 'adotado',
    larguras: [480, 900],
    alt: 'Filhote resgatado sentado no chão, olhando para cima',
    mensagem: queixas[3].mensagem,
  },
  {
    titulo: 'Raças de temperamento forte',
    texto: 'Huskies Siberianos, Samoyedas e outras raças cheias de opinião.',
    foto: 'husky',
    larguras: [480, 900],
    alt: 'Husky siberiano de olhos claros encarando a câmera',
    posicao: '20% 50%',
    mensagem: queixas[4].mensagem,
  },
];

export const metodo: { titulo: string; texto: string; foto: string; larguras: Larguras; alt: string; posicao?: string }[] = [
  { titulo: 'Recompensa', texto: 'O acerto é notado e premiado na hora.', foto: 'trilha', larguras: [480, 760], alt: 'Cão caramelo olhando para cima, à espera' },
  { titulo: 'Confiança', texto: 'Sem punição, o cão se aproxima em vez de recuar.', foto: 'entardecer', larguras: [480, 760], alt: 'Silhueta de um cão correndo até uma pessoa ao entardecer', posicao: '42% 50%' },
  { titulo: 'Família junto', texto: 'Pais e filhos aprendem a falar do mesmo jeito.', foto: 'relaxado', larguras: [480, 700], alt: 'Golden retriever tranquilo deitado na grama' },
];

export const passos = [
  { titulo: 'Chame no WhatsApp', texto: 'Conte o que está acontecendo, do seu jeito.' },
  { titulo: 'Visita na sua casa', texto: 'O Tiago avalia o cão e a rotina da família onde tudo acontece.' },
  { titulo: 'Plano sob medida', texto: 'Um plano de adestramento para o seu caso, com acompanhamento.' },
  { titulo: 'Todos evoluem juntos', texto: 'A família pratica, o cão entende e a convivência muda.' },
];

export const depoimentos = [
  { destaque: 'Carinho e paciência', texto: 'O Tiago trouxe técnicas didáticas e tranquilas de aplicar, sempre com muito carinho, atenção e paciência com o pet e com os donos.' },
  { destaque: 'Veio num domingo', texto: 'Mesmo sendo domingo, ele não hesitou em me atender e foi até minha casa entender a situação da minha Samoyeda, que chegou muito agitada e ansiosa.' },
  { destaque: 'Menos ansiedade', texto: 'Ajudou muito com a ansiedade de separação da minha cachorrinha, ensinou comandos e práticas de obediência. Muito atencioso, pontual e comprometido.' },
  { destaque: 'A família evoluiu', texto: 'É um profissional incrível, muito paciente e dedicado. Não foi só o cão que aprendeu, a família toda evoluiu junto.' },
];

const commons = (arquivo: string) => `https://commons.wikimedia.org/wiki/File:${arquivo}`;
const cc = (tipo: string) => `https://creativecommons.org/licenses/${tipo}`;

/** A licença destas fotos exige citar autor e licença enquanto elas estiverem no site (detalhes em assets/creditos-fotos.md). */
export const creditosFotos = [
  { nome: 'Andy Witchger', licenca: 'CC BY 2.0', licencaUrl: cc('by/2.0'), url: commons('Wolf_Minnesota.jpg') },
  { nome: 'Clearviewofthesky', licenca: 'CC BY-SA 4.0', licencaUrl: cc('by-sa/4.0'), url: commons('Dog_runs_to_his_human_at_sunset.jpg') },
  { nome: 'Alan Levine', licenca: 'CC BY 2.0', licencaUrl: cc('by/2.0'), url: commons('A_dog_mid-bark.jpg') },
  { nome: 'Maeylo', licenca: 'CC BY-SA 4.0', licencaUrl: cc('by-sa/4.0'), url: commons('Rescue_Puppy_Exemplar.jpg') },
  { nome: 'Sue and Marty, Pharaoh Hound', licenca: 'CC BY 2.5', licencaUrl: cc('by/2.5'), url: commons('Siberian_Husky_sable.jpg') },
  { nome: 'Paulo Cerqueira', licenca: 'CC BY-SA 3.0', licencaUrl: cc('by-sa/3.0'), url: commons('Dying_araucaria_-_panoramio.jpg') },
  { nome: 'Douglas Scortegagna', licenca: 'CC BY-SA 3.0', licencaUrl: cc('by-sa/3.0'), url: commons('Arauc%C3%A1rias_e_Aurora.jpg') },
];
