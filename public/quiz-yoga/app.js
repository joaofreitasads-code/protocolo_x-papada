(function () {
  'use strict';

  /* ===================== CONFIGURAÇÃO ===================== */
  var CHECKOUT = 'https://appdigitalhub.com.br/c/5955893C';
  var VIDEO = 'https://i.imgur.com/RvFjxh8.mp4';
  var PRECO = 'R$ 57,90';
  var PRECO_DE = ''; // ex.: 'R$ 97,00' — preencha só se for o preço real anterior
  var GARANTIA_DIAS = 30;
  var PIXEL = '1867124711516258';
  var PRODUCTION_HOST = 'protocolo-x-papada-w5c3.vercel.app';
  var J = '/assets/quiz15/juliana-';
  var R = '/assets/ritual/';
  var A = '/assets/';

  /* ===================== TRACKING ===================== */
  var tracking = location.hostname === PRODUCTION_HOST;
  if (tracking) {
    var px = document.createElement('script');
    px.async = true;
    px.src = 'https://trackeamento-vip.vercel.app/t.js';
    px.dataset.pixels = PIXEL;
    document.head.appendChild(px);
  }
  function track(ev, cmd, props) {
    if (tracking && window.fbq) window.fbq(cmd || 'trackCustom', ev, props);
  }
  function checkoutUrl() {
    var u = new URL(CHECKOUT);
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^utm_[a-z_]+$/i.test(k) || ['fbclid', 'gclid', 'ttclid', 'src', 'sck'].indexOf(k) > -1) u.searchParams.append(k, v);
    });
    return u.href;
  }

  /* ===================== ESTADO ===================== */
  var S = { altura: 165, pesoatual: 70, pesodesejado: 64 };
  var hist = [];
  var cur = 0;
  var started = false;

  function metaDate() {
    var d = new Date(Date.now() + 15 * 864e5);
    return d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
  }
  function fill(s) {
    return String(s).replace(/\{\{(\w+)\}\}/g, function (_, k) {
      if (k === 'datameta') return metaDate();
      var v = S[k];
      if (Array.isArray(v)) v = v.length ? v.join(', ').toLowerCase() : 'todo o contorno do rosto';
      return v == null ? '' : v;
    });
  }
  function imc() {
    var h = S.altura / 100;
    return S.pesoatual / (h * h);
  }

  /* ===================== ETAPAS ===================== */
  var NEXT = { btn: 'Continuar →' };
  var steps = [
    // 1 — Idade (hero com a expert)
    [
      { html: '<div class="hero-title"><p class="small" style="font-weight:700;color:#222;letter-spacing:.5px">— O MÉTODO MAIS EFICAZ DE —</p><h1 class="h big"><em>ELIMINAR A PAPADA</em><br>EM 15 DIAS</h1><p class="small">Com o <strong style="color:#a3154b">Ritual Yoga Asiático</strong> · Sem cirurgia, sem enzimas e sem cremes caros</p></div>' },
      { intro: 'Selecione sua idade para começar 👇🏼' },
      { key: 'idade', side: { src: R + 'antes-depois-especialista.webp', cut: true, nofade: true, caption: 'Imagem ilustrativa', alt: 'Antes e depois ilustrativo da especialista' }, opts: [
        { l: '18 - 29 anos', v: '18 a 29 anos' }, { l: '30 - 39 anos', v: '30 a 39 anos' },
        { l: '40 - 49 anos', v: '40 a 49 anos' }, { l: '50 - 59 anos', v: '50 a 59 anos' }, { l: '+ 60 anos', v: 'mais de 60 anos' }
      ] },
      { alert: 'Faça esse teste de 1 minuto e receba um protocolo específico para o seu rosto. Ao final, receba seu diagnóstico grátis.', c: 'gray' },
      { small: '🔒 Suas respostas são privadas e protegidas. Usamos seus dados apenas para montar seu protocolo.' },
      { small: '© 2026 Ritual Yoga Asiático — Todos os direitos reservados.' }
    ],
    // 2 — Bem-vindo
    [
      { img: A + 'quiz15-elas-conseguiram.webp', alt: 'Alunas do Ritual Yoga Asiático sorrindo' },
      { h: 'Elas conseguiram e <em>você também pode</em>' },
      { t: 'Milhares de pessoas de <strong>{{idade}}</strong> já afinaram o contorno do rosto e se livraram da papada com o Ritual Yoga Asiático.' },
      { btn: 'Continuar', green: true },
      { small: '🔥 As vagas com condição especial encerram hoje...' }
    ],
    // 3 — Conhece?
    [
      { h: 'Você já experimentou o <em>yoga facial para papada?</em>' },
      { sub: 'Você não precisa de experiência, a maioria das nossas alunas começa do zero' },
      { key: 'conhece', side: { src: R + 'pose-explicando.webp', left: true, alt: 'Especialista do Ritual Yoga Asiático' }, opts: [
        { l: 'Sim, já pratiquei' }, { l: 'Já ouvi falar' }, { l: 'Nunca fiz, mas tenho interesse' }
      ] }
    ],
    // 4 — Ponte: o método
    [
      { h: 'O Ritual Yoga Asiático é <em>diferente</em> de cremes e massagens comuns' },
      { t: 'É o <strong>Ritual Yoga Asiático</strong>: posturas e exercícios faciais com drenagem que despertam o <strong>platisma</strong>, o músculo que funciona como uma cinta natural segurando o seu queixo, usando <strong>apenas as suas mãos</strong>.' },
      { img: A + 'metodo-aulas-v3.webp', alt: 'Regiões trabalhadas pelo protocolo' },
      { alert: 'Vou te ajudar a afinar o rosto <strong>em casa</strong>, sem cirurgia e sem aparelhos.', c: 'gray' },
      { btn: 'CONTINUAR →' }
    ],
    // 5 — Objetivo
    [
      { h: 'Qual objetivo é <em>mais importante</em> pra você hoje?' },
      { key: 'objetivo', opts: [
        { l: 'Eliminar a papada', img: A + 'Nar9b-ppd4.webp' },
        { l: 'Definir o contorno do rosto e a mandíbula', img: A + 'IbC2R-1.webp' },
        { l: 'Firmar o pescoço e parecer mais jovem', img: A + 'VKcx7-0.webp' }
      ] }
    ],
    // 6 — Papada atual
    [
      { h: 'Como você descreveria sua <em>papada atual</em>?' },
      { key: 'nivel', opts: [
        { l: 'Leve', v: 'Leve', img: A + '8gs7z-ppd1.webp' },
        { l: 'Moderada', v: 'Moderada', img: A + 'rusSg-ppd2.webp' },
        { l: 'Acentuada', v: 'Acentuada', img: A + 'o6kk9-ppd3.webp' },
        { l: 'Muito acentuada', v: 'Muito acentuada', img: A + 'Nar9b-ppd4.webp' }
      ] }
    ],
    // 7 — Incômodos (múltipla)
    [
      { h: 'Qual dessas situações mais <em>te incomoda</em> hoje?' },
      { sub: 'Selecione todas as opções aplicáveis.' },
      { key: 'incomodo', multi: true, opts: [
        { l: 'Tenho vergonha de tirar fotos', e: '📸' },
        { l: 'Pareço mais velha do que realmente sou', e: '⏳' },
        { l: 'Meu rosto parece mais gordo que meu corpo', e: '😣' },
        { l: 'Evito aparecer de perfil', e: '🙈' },
        { l: 'Escondo o pescoço com cabelo ou gola', e: '🧣' },
        { l: 'Já comentaram sobre minha papada', e: '💬' }
      ], none: 'Só quero cuidar do meu rosto' },
      NEXT,
      { small: '🔒 Seus dados são 100% sigilosos e protegidos' }
    ],
    // 8 — Rosto desejado
    [
      { h: 'Qual é o <em>contorno de rosto</em> que você deseja ter?' },
      { key: 'desejo', opts: [
        { l: 'Rosto fino e leve', img: A + 'quiz39/perfil-1.webp' },
        { l: 'Mandíbula marcada e definida', img: A + 'quiz39/perfil-2.webp' },
        { l: 'Pescoço firme e jovem', img: A + 'quiz39/perfil-3.webp' }
      ] }
    ],
    // 9 — Áreas de foco (múltipla, grade)
    [
      { h: 'Quais são as áreas que você quer <em>focar primeiro</em>?' },
      { sub: 'Escolha todas que se aplicam' },
      { key: 'foco', multi: true, grid: 'grid2', opts: [
        { l: 'Papada', v: 'eliminar a papada', img: A + 'Nar9b-ppd4.webp' },
        { l: 'Mandíbula sem definição', v: 'definir a mandíbula', img: A + 'r0QwL-3.webp' },
        { l: 'Pescoço flácido', v: 'firmar o pescoço', img: A + 'tVF5j-2.webp' },
        { l: 'Rosto inchado', v: 'desinchar o rosto', img: A + 'opt1-perfil.webp' }
      ] },
      NEXT
    ],
    // 10 — Ponte: foco
    [
      { img: A + 'ritual/metodo-aulas.webp', alt: 'Aulas em vídeo do Ritual Yoga Asiático' },
      { h: 'Conquiste finalmente um <em>rosto fino</em> e um <em>pescoço firme</em> sem sair de casa' },
      { t: 'Eu gravei aulas em vídeo para você saber exatamente o que fazer. Seu protocolo será focado em <em>{{foco}}</em>, respeitando o seu ritmo e o seu rosto.' },
      NEXT
    ],
    // 11 — Ponte: mecanismo
    [
      { img: A + 'user-new-image.webp', alt: 'Músculo platisma e gordura submentoniana' },
      { h: 'Apenas <em>7 minutos por dia</em> para afinar o rosto sem cirurgia e sem enzimas' },
      { t: 'Com movimentos simples e específicos, o Ritual Yoga Asiático <strong>DESPERTA O PLATISMA</strong>, a cinta natural que segura o seu queixo, agindo exatamente onde cremes e massagens comuns não conseguem chegar.' },
      { btn: 'Criar meu protocolo personalizado →' }
    ],
    // 12 — Frequência de cuidados
    [
      { h: 'Com que <em>frequência</em> você cuida do seu rosto?' },
      { key: 'frequencia', opts: [{ l: 'Todos os dias' }, { l: 'Algumas vezes por semana' }, { l: 'Algumas vezes por mês' }, { l: 'Nunca' }] }
    ],
    // 13 — Movimento
    [
      { h: 'Você se sente <em>confortável</em> fazendo esse movimento?' },
      { img: R + 'pose-queixo-2.webp', alt: 'Especialista do Ritual Yoga Asiático', cls: 'tall' },
      { key: 'movimento', grid: 'grid2', plain: true, opts: [{ l: 'Não' }, { l: 'Sim' }] }
    ],
    // 14 — Celular (postura)
    [
      { h: 'Quantas horas por dia você passa <em>olhando para o celular</em>?' },
      { img: R + 'pose-celular.webp', alt: 'Especialista do Ritual Yoga Asiático', cls: 'tall' },
      { key: 'celular', opts: [{ l: 'Menos de 2 horas' }, { l: '2 - 4 horas' }, { l: '4 - 6 horas' }, { l: 'Mais de 6 horas' }] }
    ],
    // 15 — Firmeza
    [
      { h: 'Como está a <em>firmeza</em> da pele do seu pescoço?' },
      { img: R + 'pose-espelho.webp', alt: 'Especialista do Ritual Yoga Asiático', cls: 'tall' },
      { key: 'firmeza', opts: [{ l: 'Firme' }, { l: 'Um pouco flácida' }, { l: 'Bem flácida' }, { l: 'Não tenho certeza' }] }
    ],
    // 16 — Dia típico
    [
      { h: 'Como você descreveria um <em>dia comum</em> seu?' },
      { key: 'dia', opts: [
        { l: 'Passo a maior parte do tempo sentada', e: '🪑' },
        { l: 'Fico muito tempo olhando para baixo (celular/computador)', e: '📱' },
        { l: 'Sou ativa na maior parte do tempo', e: '🚶‍♀️' }
      ] },
      { alert: 'A maioria das nossas alunas começou sem nenhum hábito de cuidado facial e hoje tem um rosto mais fino, definido e jovem.', c: 'warn' }
    ],
    // 17 — Como o rosto muda
    [
      { h: 'E como seu rosto <em>costuma mudar</em>?' },
      { key: 'tipo', opts: [
        { l: 'Quando engordo, vai primeiro para o rosto e a papada', v: 'Papada de Gordura Localizada' },
        { l: 'Meu rosto incha com facilidade', v: 'Papada de Retenção (Inchaço)' },
        { l: 'Tenho papada mesmo sendo magra', v: 'Papada de Flacidez Muscular' }
      ] }
    ],
    // 18 — Tipo de papada
    [
      { h: 'Parece que seu tipo de papada é:<br><em>{{tipo}}</em>' },
      { t: 'Seu rosto acumula gordura com facilidade e demora mais para afinar. Mas isso tem jeito. <strong>Montei seu protocolo do jeito certo pro seu tipo de papada</strong>, pra você avançar no seu ritmo e sem sofrer.', when: function () { return /Gordura/.test(S.tipo); } },
      { t: 'Seu rosto retém líquido e incha com facilidade, o que deixa a papada mais marcada. Mas a mudança está ao seu alcance. <strong>Montei seu protocolo do jeito certo pro seu tipo de papada</strong>, pra você avançar no seu ritmo e sem sofrer.', when: function () { return /Retenção/.test(S.tipo); } },
      { t: 'O seu platisma, a cinta natural do pescoço, perdeu a firmeza e a pele cede abaixo do queixo. Mas com a rotina certa isso muda. <strong>Montei seu protocolo do jeito certo pro seu tipo de papada</strong>, pra você avançar no seu ritmo e sem sofrer.', when: function () { return /Flacidez/.test(S.tipo); } },
      { img: A + 'ritual/antes-depois-3.webp', alt: 'Antes e depois', when: function () { return /Gordura/.test(S.tipo); } },
      { img: A + 'ritual/antes-depois-2.webp', alt: 'Antes e depois', when: function () { return /Retenção/.test(S.tipo); } },
      { img: A + 'ritual/antes-depois-4.webp', alt: 'Antes e depois', when: function () { return /Flacidez/.test(S.tipo); } },
      NEXT
    ],
    // 19 — Última vez
    [
      { h: 'Quando foi a última vez que você <em>amou uma foto sua</em> de perfil?' },
      { key: 'ultima', side: { src: R + 'pose-pensando.webp', left: true, alt: 'Especialista do Ritual Yoga Asiático' }, opts: [
        { l: 'Menos de 1 ano atrás' }, { l: '1 - 3 anos atrás' }, { l: 'Mais de 3 anos' }, { l: 'Nem me lembro' }
      ] }
    ],
    // 20 — Tensões (múltipla)
    [
      { h: 'Você sente <em>tensão</em> ou <em>desconforto</em> em alguma destas áreas?' },
      { sub: 'Vamos incluir movimentos para aliviar essas tensões enquanto trabalhamos o contorno do seu rosto.' },
      { key: 'tensao', multi: true, opts: [
        { l: 'Pescoço e nuca', e: '🦒' }, { l: 'Mandíbula (aperto ou ranger os dentes)', e: '😬' }, { l: 'Ombros', e: '🤷‍♀️' }
      ], none: 'Nenhuma dessas' },
      NEXT
    ],
    // 21 — Ponte: benefícios
    [
      { img: R + 'pose-tablet.webp', alt: 'Especialista do Ritual Yoga Asiático', cls: 'tall' },
      { h: 'O Ritual Yoga Asiático <em>remodela</em> o contorno do seu rosto' },
      { t: 'Seu protocolo inclui <strong>movimentos suaves e guiados</strong> que trabalham o queixo, o pescoço e a mandíbula sem forçar nada.' },
      { alert: '🔵 <strong>Ativar o platisma</strong> e levantar a pele abaixo do queixo.', c: 'blue' },
      { alert: '🔴 <strong>Desinchar o rosto</strong> com drenagem que você mesma faz.', c: 'red' },
      { alert: '⚪ <strong>Definir a linha da mandíbula</strong> com exercícios específicos.', c: 'white' },
      { alert: '🟡 <strong>Aliviar a tensão</strong> no pescoço e na mandíbula.', c: 'yellow' },
      { alert: '🟢 <strong>Reduzir a aparência da papada</strong> de forma progressiva e natural.', c: 'green' },
      NEXT
    ],
    // 22 — Preferência
    [
      { h: 'E como você prefere <em>começar</em> seu protocolo?' },
      { sub: 'Você pode mudar isso depois.' },
      { key: 'preferencia', opts: [
        { l: 'Bem leve', e: '🌱' }, { l: 'Intermediário', e: '🌿' }, { l: 'Mais intenso', e: '⚡' },
        { l: 'Prefiro que a especialista decida', v: 'A especialista decide por mim', e: '💗' }
      ] }
    ],
    // 23 — Ponte: evolução em 15 dias
    [
      { h: 'Ótimo, a intensidade do seu protocolo será: <em>{{preferencia}}</em>' },
      { alert: 'Você começará com exercícios adaptados ao <strong>seu nível atual</strong>, mas com progressão <strong>RÁPIDA e CONSTANTE.</strong>', c: 'gray' },
      { args: [
        { img: A + 'Nar9b-ppd4.webp', title: 'DIAS 1 A 3', text: 'O platisma começa a <strong>despertar</strong>. Menos inchaço ao acordar.' },
        { img: A + 'o6kk9-ppd3.webp', title: 'DIAS 4 A 7', text: '<strong>O rosto desincha</strong> e a pele abaixo do queixo começa a firmar.' },
        { img: A + 'rusSg-ppd2.webp', title: 'DIAS 8 A 11', text: '<strong>A papada começa a diminuir</strong> e a mandíbula aparece mais nas fotos.' },
        { img: A + '8gs7z-ppd1.webp', title: 'DIAS 12 A 15', text: '<strong>Contorno definido</strong> e pescoço firme. Até as pessoas próximas notam a diferença.' }
      ] },
      NEXT
    ],
    // 24 — Altura
    [
      { h: 'Qual é a sua altura?' },
      { ruler: { key: 'altura', min: 140, max: 200, unit: 'cm', alt: 'pol' } },
      { btn: 'Próximo passo →' },
      { t: '☝️ <strong>Calculando seu IMC...</strong><br><span class="small">Sua altura nos ajuda a entender o quanto da papada vem de gordura e o quanto vem de flacidez.</span>' }
    ],
    // 25 — Peso atual
    [
      { h: 'Qual é o seu peso atual?' },
      { ruler: { key: 'pesoatual', min: 40, max: 150, unit: 'kg', alt: 'lb' } },
      { btn: 'Próximo passo →' }
    ],
    // 26 — Peso desejado
    [
      { h: 'E qual peso você quer chegar?' },
      { ruler: { key: 'pesodesejado', min: 40, max: 150, unit: 'kg', alt: 'lb' } },
      { btn: 'Próximo passo →' }
    ],
    // 27 — Água
    [
      { h: 'Quanto de água você <em>bebe</em> diariamente?' },
      { key: 'agua', opts: [
        { l: 'Eu só tomo café ou chá', e: '☕️', v: 'Alta' }, { l: 'Bebo pouca água', e: '💧', v: 'Alta' },
        { l: 'Uma boa quantidade', e: '💦', v: 'Moderada' }, { l: 'Bebo água o dia inteiro', e: '🚰', v: 'Baixa' }
      ] }
    ],
    // 28 — Sono
    [
      { h: 'Quantas <em>horas de sono</em> você costuma ter?' },
      { key: 'sono', opts: [
        { l: 'Menos de 5 horas', e: '🫩' }, { l: '5 - 6 horas', e: '🥱' }, { l: '7 - 8 horas', e: '🌜' }, { l: 'Mais de 8 horas', e: '😴' }
      ] }
    ],
    // 29 — Alimentação
    [
      { h: 'Como é a sua <em>alimentação</em> no dia a dia?' },
      { key: 'alimentacao', opts: [
        { l: '<strong>Muito sal e industrializados:</strong> <span>lanches, embutidos, temperos prontos</span>', e: '🍟', v: 'Muito salgada' },
        { l: '<strong>Doces quase todo dia:</strong> <span>açúcar, massas e pães</span>', e: '🍫', v: 'Rica em açúcar' },
        { l: '<strong>Equilibrada:</strong> <span>mas exagero às vezes</span>', e: '🍝', v: 'Equilibrada' },
        { l: '<strong>Bem saudável:</strong> <span>comida natural na maior parte do tempo</span>', e: '🥗', v: 'Saudável' }
      ] }
    ],
    // 30 — Autoestima
    [
      { h: 'Como está sua <em>autoestima</em> quando se olha no espelho?' },
      { key: 'autoestima', opts: [
        { l: 'Me sinto mal a maior parte do tempo', e: '😞', v: 'Baixa' },
        { l: 'Varia de acordo com o dia', e: '😮‍💨', v: 'Instável' },
        { l: 'Geralmente me sinto bem', e: '😊', v: 'Boa' }
      ] }
    ],
    // 31 — Ponte: evolução
    [
      { h: 'É assim que a <em>evolução do seu rosto</em> se parece' },
      { t: 'Com base nas suas respostas até agora, <strong>identificamos que você está entre as pessoas com mais chances de eliminar a papada!</strong>' },
      { img: A + 'ritual/grafico.webp', alt: 'Evolução do contorno do pescoço em 15 dias' },
      { btn: 'Concluir meu teste →' }
    ],
    // 32 — Carregando
    [
      { h: 'Aguarde, estamos criando<br><em>seu protocolo personalizado</em>' },
      { loading: { secs: 6, imgs: [A + 'ritual/antes-depois-1.webp', A + 'ritual/antes-depois-2.webp', A + 'ritual/antes-depois-3.webp', A + 'ritual/antes-depois-4.webp'] } },
      { small: 'Resultados de alunas e alunos do protocolo.' },
      { html: '<div class="badge"><strong>Milhares de pessoas</strong><span>já começaram sua jornada com o Ritual Yoga Asiático</span><span class="stars">★★★★★</span></div>' }
    ],
    // 33 — Previsão
    [
      { small: 'Com base em suas respostas,', style: 'font-size:13px' },
      { h: 'Prevemos que você <em>reduza sua papada</em> em até <em>15 dias</em>' },
      { chart: true },
      { h: '<em>Protocolo de 15 dias quase pronto!</em>', size: 17 },
      { t: 'De acordo com as suas respostas, você está pronta para ter resultados em <em>15 dias</em> com o nosso protocolo.' },
      NEXT
    ],
    // 34 — Perfil
    [
      { h: 'Seu perfil está pronto:' },
      { meter: true },
      { alert: '⚠️ <strong>Atenção:</strong> excesso de peso, retenção de líquido e a postura olhando para baixo favorecem o acúmulo de gordura e a flacidez abaixo do queixo.', c: 'warn' },
      { alert: '📐 Nível da papada: <strong>{{nivel}}</strong>' },
      { alert: '💧 Retenção de líquido: <strong>{{agua}}</strong>' },
      { alert: '🧬 Platisma (cinta natural do pescoço): <strong>Adormecido</strong>' },
      { alert: '😊 Autoestima: <strong>{{autoestima}}</strong>' },
      { alert: '💪 Potencial de transformação: <strong>Alto</strong>' },
      NEXT
    ],
    // 35 — Ponte: autoestima
    [
      { img: R + 'pose-maos-juntas.webp', alt: 'Especialista do Ritual Yoga Asiático', cls: 'tall' },
      { h: 'O Ritual Yoga Asiático devolve a <em>firmeza</em>, a <em>definição</em> e a sua <em>autoestima</em> 🔥' },
      { t: 'A beleza do seu rosto nunca some, ela só precisa do <em>estímulo certo</em> para aparecer de novo.' },
      { alert: 'Você não precisa recorrer a <strong>cirurgia, lipo de papada, enzimas</strong> ou <strong>aparelhos caros.</strong> Descubra como afinar o contorno do rosto de forma natural, com poucos minutos por dia.', c: 'blue' },
      { img: A + 'dep-wpp-1.webp', alt: 'Mensagem de uma aluna' },
      { video: A + 'quiz15-relato-encenado.mp4', poster: A + 'quiz15-relato-poster.jpg' },
      { btn: 'QUERO COMEÇAR AGORA →' }
    ],
    // 36 — Confiança
    [
      { h: 'Quão <em>confiante</em> você está em eliminar a papada até <em>{{datameta}}</em>?' },
      { key: 'confianca', opts: [
        { l: 'Muito, eu sei que consigo!', e: '🚀' }, { l: 'Estou disposta a tentar algo novo!', e: '✅' }, { l: 'Não tenho certeza, mas quero tentar', e: '💪' }
      ] }
    ],
    // 37 — Plano quase pronto
    [
      { h: 'Seu Ritual Yoga Asiático está <em>quase pronto!</em>' },
      { compare: true },
      { alert: '🎯 <strong style="color:var(--a)">Foco do protocolo:</strong> {{foco}}, com exercícios para o tipo <strong>{{tipo}}</strong>.', c: 'blue' },
      { alert: '📅 Não se preocupe, o método é simples e cabe na sua rotina: poucos minutos por dia, em casa.', c: 'white' },
      { btn: 'CONTINUAR' }
    ],
    // 38 — Página de oferta
    [{ sales: true }]
  ];

  /* ===================== RENDER ===================== */
  var main = document.getElementById('q-main');
  var back = document.getElementById('q-back');
  var bar = document.getElementById('q-progress-bar');
  var prog = document.getElementById('q-progress');
  var timers = [];

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  var ARROW = '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

  // Som curto de "ok" ao marcar uma opção (gerado no navegador, sem arquivo)
  var actx = null;
  function ding() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      var t = actx.currentTime;
      [[880, 0], [1318.5, 0.07]].forEach(function (n) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]);
        g.gain.exponentialRampToValueAtTime(0.18, t + n[1] + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.22);
        o.connect(g); g.connect(actx.destination);
        o.start(t + n[1]); o.stop(t + n[1] + 0.25);
      });
    } catch (e) {}
  }

  function go(i, push) {
    timers.forEach(clearTimeout); timers = [];
    if (push !== false) hist.push(cur);
    cur = i;
    render();
  }
  function next() { go(cur + 1); }
  back.onclick = function () { if (hist.length) go(hist.pop(), false); };

  function render() {
    var layers = steps[cur];
    var isSales = layers[0].sales;
    back.hidden = cur === 0 || isSales;
    prog.hidden = cur === 0 || isSales;
    bar.style.width = Math.round((cur / (steps.length - 1)) * 100) + '%';
    main.innerHTML = '';
    var box = el('div', 'step');
    main.appendChild(box);
    window.scrollTo(0, 0);
    if (isSales) return sales(box);
    var ctl = { btn: null, ok: true };
    layers.forEach(function (L) {
      if (L.when && !L.when()) return;
      if (L.h) { var h = el('h1', 'h', fill(L.h)); if (L.size) h.style.fontSize = L.size + 'px'; box.appendChild(h); }
      else if (L.sub) box.appendChild(el('p', 'sub', fill(L.sub)));
      else if (L.t) box.appendChild(el('p', 't', fill(L.t)));
      else if (L.intro) box.appendChild(el('p', 'intro', L.intro));
      else if (L.small) { var s = el('p', 'small', fill(L.small)); if (L.style) s.style.cssText = L.style; box.appendChild(s); }
      else if (L.html) box.appendChild(el('div', '', fill(L.html)));
      else if (L.alert) box.appendChild(el('div', 'alert ' + (L.c || ''), fill(L.alert)));
      else if (L.video) {
        var vd = el('video', 'img'); vd.src = L.video; vd.poster = L.poster; vd.controls = true; vd.preload = 'metadata';
        vd.setAttribute('playsinline', ''); vd.style.aspectRatio = '9/16'; vd.style.background = '#000';
        box.appendChild(vd);
      }
      else if (L.img) {
        var im = el('img', 'img'); im.src = L.img; im.alt = L.alt || ''; im.decoding = 'async';
        if (L.cls === 'tall') { im.style.aspectRatio = '4/3.2'; im.style.objectFit = 'cover'; im.style.objectPosition = '50% 20%'; }
        box.appendChild(im);
      }
      else if (L.opts) options(box, L, ctl);
      else if (L.btn) {
        var b = el('button', 'cta pulse' + (L.green ? ' green' : ''), L.btn);
        b.type = 'button';
        b.onclick = function () { if (!b.disabled) next(); };
        var wrap = el('div', 'sticky'); wrap.appendChild(b); box.appendChild(wrap);
        ctl.btn = b; if (!ctl.ok) b.disabled = true;
      }
      else if (L.ruler) ruler(box, L.ruler);
      else if (L.loading) loading(box, L.loading);
      else if (L.chart) chart(box);
      else if (L.meter) meter(box);
      else if (L.args) args(box, L.args);
      else if (L.compare) compare(box);
    });
  }

  function options(box, L, ctl) {
    var list = el('div', 'opts' + (L.grid ? ' ' + L.grid : ''));
    var sel = L.multi ? (S[L.key] = Array.isArray(S[L.key]) ? S[L.key] : []) : null;
    if (L.multi) ctl.ok = sel.length > 0;
    var noneBtn;
    function refresh() {
      if (ctl.btn) ctl.btn.disabled = !(sel.length || (noneBtn && noneBtn.classList.contains('on')));
    }
    L.opts.forEach(function (o) {
      var v = o.v || o.l.replace(/<[^>]+>/g, '');
      var cls = 'opt' + (L.grid === 'grid2' && o.img ? ' card' : o.img ? ' thumb' : '');
      var b = el('button', cls);
      b.type = 'button';
      var inner = '';
      if (o.img) inner += '<img src="' + o.img + '" alt="" loading="lazy">';
      if (o.e) inner += '<span class="emoji">' + o.e + '</span>';
      inner += '<span class="lbl">' + o.l + '</span>';
      inner += L.multi ? '<span class="check"></span>' : ARROW;
      b.innerHTML = inner;
      if (L.multi ? sel.indexOf(v) > -1 : S[L.key] === v) b.classList.add('on');
      b.onclick = function () {
        if (!started) { started = true; track('QuizYogaFacialStart'); }
        if (L.multi) {
          var k = sel.indexOf(v);
          if (k > -1) sel.splice(k, 1); else { sel.push(v); ding(); }
          b.classList.toggle('on');
          if (noneBtn) noneBtn.classList.remove('on');
          refresh();
        } else {
          S[L.key] = v;
          ding();
          b.classList.add('on');
          setTimeout(next, 220);
        }
      };
      list.appendChild(b);
    });
    if (L.side) {
      var wrap = el('div', 'side' + (L.side.left ? ' left' : ''));
      var im = el('img', 'side-img cut'); im.src = L.side.src; im.alt = L.side.alt || '';
      im.style.objectPosition = '50% 15%'; if (L.side.nofade) { im.style.webkitMaskImage = 'none'; im.style.maskImage = 'none'; }
      var sideEl = im;
      if (L.side.caption) { sideEl = el('div'); sideEl.appendChild(im); var cap = el('p'); cap.textContent = L.side.caption; cap.style.cssText = 'font-size:10px;color:#999;text-align:center;margin:4px 0 0'; sideEl.appendChild(cap); }
      if (L.side.left) { wrap.appendChild(sideEl); wrap.appendChild(list); } else { wrap.appendChild(list); wrap.appendChild(sideEl); }
      box.appendChild(wrap);
    } else box.appendChild(list);
    if (L.none) {
      var nl = el('div', 'opts');
      noneBtn = el('button', 'opt', '<span class="lbl">' + L.none + '</span>' + ARROW);
      noneBtn.type = 'button';
      noneBtn.onclick = function () { ding(); sel.length = 0; S[L.key] = []; next(); };
      nl.appendChild(noneBtn); box.appendChild(nl);
    }
  }

  function ruler(box, R) {
    if (R.key === 'pesodesejado' && !S._pdSet) S.pesodesejado = Math.max(R.min, S.pesoatual - 6);
    box.appendChild(el('div', 'unit', '<span><b>' + R.unit + '</b><i>' + R.alt + '</i></span>'));
    var val = el('div', 'ruler-val');
    var r = el('div', 'ruler', '<div class="ruler-ticks"></div><div class="ruler-mark"></div>');
    var inp = el('input'); inp.type = 'range'; inp.min = R.min; inp.max = R.max; inp.step = 1; inp.value = S[R.key];
    inp.setAttribute('aria-label', R.unit);
    r.appendChild(inp);
    var mark = r.querySelector('.ruler-mark');
    function upd() {
      S[R.key] = +inp.value; if (R.key === 'pesodesejado') S._pdSet = true;
      val.innerHTML = inp.value + '<small>' + R.unit + '</small>';
      mark.style.left = ((inp.value - R.min) / (R.max - R.min)) * 100 + '%';
    }
    inp.oninput = upd; upd();
    box.appendChild(val); box.appendChild(r);
    box.appendChild(el('p', 'ruler-hint', 'Arraste para ajustar'));
  }

  function loading(box, L) {
    var b = el('div', 'load-bar', '<div></div>'), pct = el('div', 'load-pct', '0%');
    var im = el('img', 'img'); im.src = L.imgs[0]; im.alt = 'Antes e depois de alunos';
    box.appendChild(b); box.appendChild(pct); box.appendChild(im);
    L.imgs.forEach(function (s) { new Image().src = s; });
    var t0 = Date.now(), ms = L.secs * 1000, idx = 0;
    (function tick() {
      var p = Math.min(100, Math.round(((Date.now() - t0) / ms) * 100));
      b.firstChild.style.width = p + '%'; pct.textContent = p + '%';
      var ni = Math.min(L.imgs.length - 1, Math.floor(p / (100 / L.imgs.length)));
      if (ni !== idx) { idx = ni; im.src = L.imgs[idx]; }
      if (p < 100) timers.push(setTimeout(tick, 60)); else timers.push(setTimeout(next, 500));
    })();
  }

  function chart(box) {
    var c = el('div', 'chart');
    c.innerHTML =
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#e2453c"/><stop offset=".55" stop-color="#f2c230"/><stop offset="1" stop-color="#2fc26b"/></linearGradient>' +
      '<linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="#e2453c" stop-opacity=".35"/><stop offset=".55" stop-color="#f2c230" stop-opacity=".25"/><stop offset="1" stop-color="#2fc26b" stop-opacity=".2"/></linearGradient></defs>' +
      '<path d="M0 25 C 60 30, 90 50, 140 95 S 230 150, 320 152 L320 170 L0 170Z" fill="url(#fg)"/>' +
      '<path d="M0 25 C 60 30, 90 50, 140 95 S 230 150, 320 152" fill="none" stroke="url(#lg)" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="50" cy="31" r="7" fill="#fff" stroke="#e2453c" stroke-width="4"/>' +
      '<circle cx="290" cy="151" r="7" fill="#fff" stroke="#f0a92e" stroke-width="4"/></svg>' +
      '<span class="tip r" style="left:16%;top:18%">Papada ' + (S.nivel || 'atual').toLowerCase() + '</span>' +
      '<span class="tip g" style="left:84%;top:89%">Contorno definido</span>' +
      '<div class="chart-x"><span>Hoje</span><span>5 dias</span><span>10 dias</span><span>15 dias</span></div>';
    box.appendChild(c);
  }

  function meter(box) {
    var v = imc(), pos = Math.max(3, Math.min(97, ((v - 15) / (40 - 15)) * 100));
    var m = el('div', 'meter',
      '<div class="meter-title">Índice de Massa Corporal (IMC)</div>' +
      '<div class="meter-bar"><span class="meter-tip" style="left:' + pos + '%">Seu IMC: ' + v.toFixed(1).replace('.', ',') + '</span><span class="meter-dot" style="left:' + pos + '%"></span></div>' +
      '<div class="meter-legend"><span>Abaixo do peso</span><span>Normal</span><span>Sobrepeso</span><span>Obesidade</span></div>');
    box.appendChild(m);
  }

  function args(box, list) {
    var g = el('div', 'args');
    list.forEach(function (a) {
      g.appendChild(el('div', 'arg', '<img src="' + a.img + '" alt="" loading="lazy"><div><b>' + a.title + '</b>' + a.text + '</div>'));
    });
    box.appendChild(g);
  }

  function compare(box) {
    var lv = { 'Bem leve': 1, 'Intermediário': 2, 'Mais intenso': 3 }[S.preferencia] || 2;
    function bars(n) { var s = '<div class="lvl">'; for (var i = 1; i <= 3; i++) s += '<i class="' + (i <= n ? 'on' : '') + '"></i>'; return s + '</div>'; }
    box.appendChild(el('div', 'compare',
      '<div class="compare-head"><span>Agora</span><span>Seu objetivo</span></div>' +
      '<div class="compare-img"><img src="' + A + 'Nar9b-ppd4.webp" alt="Agora"><img src="' + A + '8gs7z-ppd1.webp" alt="Objetivo"><span class="chev">»</span></div>' +
      '<div class="compare-grid">' +
      '<div><small>Papada</small><strong>' + (S.nivel || 'Moderada') + '</strong></div><div><small>Papada</small><strong>Eliminada</strong></div>' +
      '<div><small>Peso atual</small><strong>' + S.pesoatual + ' kg</strong></div><div><small>Peso desejado</small><strong>' + S.pesodesejado + ' kg</strong></div>' +
      '<div><small>Contorno do rosto</small><strong>Pouco definido</strong></div><div><small>Contorno do rosto</small><strong>Definido</strong></div>' +
      '<div><small>Nível do protocolo</small><strong>' + ['', 'Iniciante', 'Intermediário', 'Intenso'][lv] + '</strong>' + bars(lv) + '</div><div><small>Nível do protocolo</small><strong>Avançado</strong>' + bars(3) + '</div>' +
      '</div>'));
  }

  /* ===================== PÁGINA DE OFERTA ===================== */
  function sales(box) {
    track('QuizYogaFacialComplete');
    var url = checkoutUrl();
    function cta(label) {
      return '<a class="cta green pulse" data-buy href="' + url + '">' + (label || 'Obter meu protocolo personalizado agora') + '</a>';
    }
    var offer =
      '<div class="offer">' + (PRECO_DE ? '<div class="de">De ' + PRECO_DE + '</div>' : '') +
      '<div class="sub">Hoje, por apenas</div><div class="por">' + PRECO + '</div>' +
      '<div class="sub">Pagamento único • Acesso completo ao protocolo</div>' +
      '<div class="selo">🔒 Compra 100% Segura • ' + GARANTIA_DIAS + ' Dias de Garantia</div></div>';
    var receber = [
      ['Ritual Personalizado:', 'exercícios de 5 a 10 minutos por dia, adaptados ao seu nível e ao objetivo escolhido no teste.'],
      ['Ritual Yoga Asiático:', 'a sequência que desperta o platisma, a cinta natural do pescoço, para firmar a pele abaixo do queixo e definir a mandíbula.'],
      ['Desafio Completo de 15 Dias:', 'um cronograma diário, simples e progressivo, mostrando exatamente qual aula fazer em cada dia.'],
      ['Drenagem Facial Guiada:', 'técnicas que você mesma faz para desinchar o rosto pela manhã.'],
      ['Correção de Postura:', 'como evitar o "pescoço de celular" que empurra a papada para frente.']
    ];
    var bonus = [
      ['HÁBITOS QUE PIORAM SUA PAPADA', 'Os hábitos diários que pioram sua papada sem você perceber — e como trocar cada um.'],
      ['OS 3 ALIMENTOS QUE INCHAM SEU ROSTO', 'Os alimentos que incham o rosto mesmo sem você subir de peso.'],
      ['POSTURA AO DORMIR', 'A posição ao dormir que favorece a papada e como corrigir em menos de 1 minuto.'],
      ['COMUNIDADE E SUPORTE', 'Acesso exclusivo à comunidade e a um suporte tira-dúvidas. Você não vai fazer isso sozinha.']
    ];
    var faq = [
      ['Eu nunca fiz exercícios faciais, é para iniciantes?', 'Sim. As aulas foram criadas para iniciantes. Os movimentos são simples, explicados passo a passo em vídeo.'],
      ['Quanto tempo preciso me dedicar por dia?', 'De 5 a 10 minutos por dia, em casa, no horário que for melhor para você.'],
      ['Preciso de algum aparelho ou creme?', 'Não. Você só precisa das suas mãos, de um espelho e de poucos minutos do seu dia.'],
      ['Como vou receber as aulas?', 'Logo após a confirmação do pagamento, você recebe o acesso por e-mail com as instruções para entrar na área de membros.'],
      ['E se eu não gostar?', 'Você tem ' + GARANTIA_DIAS + ' dias de garantia. Se não ficar satisfeita, é só pedir o reembolso.']
    ];
    var semanas = [
      ['Dias 1 a 3 — Ativação do Platisma:', 'você aprende a sequência e o platisma, a cinta natural do pescoço, começa a ser trabalhado.'],
      ['Dias 4 a 7 — Desinchaço:', 'a drenagem diária reduz o inchaço do rosto, principalmente ao acordar.'],
      ['Dias 8 a 11 — Definição:', 'a mandíbula começa a aparecer mais e a pele abaixo do queixo fica mais firme.'],
      ['Dias 12 a 15 — Contorno novo:', 'o rosto fica mais fino nas fotos e você já domina a rotina para manter o resultado.']
    ];
    box.innerHTML =
      '<h1 class="h big">Seu Ritual Yoga Asiático está <em>pronto!</em></h1>' +
      '<p class="t">Assista ao vídeo abaixo e veja exatamente como funciona.</p>' +
      '<video class="video" controls playsinline preload="metadata" poster="' + R + 'video-poster.jpg" src="' + VIDEO + '"></video>' +
      cta() +
      '<h2 class="sec-title">O que você vai receber</h2><div class="list">' +
      receber.map(function (r) { return '<div class="alert"><strong>' + r[0] + '</strong> ' + r[1] + '</div>'; }).join('') + '</div>' +
      '<h2 class="sec-title">Aulas fáceis de seguir e feitas <em style="font-style:normal;color:var(--a)">pra iniciantes!</em></h2>' +
      '<img class="img" src="' + A + 'ritual/metodo-aulas.webp" alt="Área de aulas do Ritual Yoga Asiático" loading="lazy">' +
      offer + cta() +
      '<h2 class="sec-title">⭐⭐⭐⭐⭐<br>Resultados que nos <em style="font-style:normal;color:var(--a)">enchem de orgulho</em></h2>' +
      '<div class="carousel">' + ['depoimento-2', 'depoimento-novo', 'depoimento-3', 'dep1', 'dep2', 'dep3', 'antdps'].map(function (f) {
        return '<img src="' + A + f + '.webp" alt="Depoimento de aluna" loading="lazy">';
      }).join('') + '</div>' +
      '<p class="small">Arraste para o lado para ver mais →</p>' +
      offer + cta() +
      '<h2 class="sec-title">🎁 + BÔNUS EXCLUSIVOS</h2><p class="t">Materiais complementares que aceleram seu resultado — inclusos hoje, sem custo adicional.</p><div class="list">' +
      bonus.map(function (b, i) { return '<div class="bonus"><span class="n">' + (i + 1) + '</span><div><strong>' + b[0] + '</strong><span>' + b[1] + '</span></div></div>'; }).join('') + '</div>' +
      '<div class="guarantee"><div class="seal">' + GARANTIA_DIAS + '<br>DIAS DE<br>GARANTIA</div><p><strong>Garantia de ' + GARANTIA_DIAS + ' dias com devolução de 100% do seu dinheiro.</strong> Tenho confiança de que você vai ver diferença no contorno do seu rosto. Se não ficar satisfeita, devolvemos todo o seu dinheiro.</p></div>' +
      '<h2 class="sec-title">O que esperar nos próximos 15 dias</h2><ul class="check-list">' +
      semanas.map(function (s) { return '<li><strong>' + s[0] + '</strong> ' + s[1] + '</li>'; }).join('') + '</ul>' +
      '<h2 class="sec-title">Perguntas Frequentes</h2><div class="faq">' +
      faq.map(function (f, i) { return '<details' + (i ? '' : ' open') + '><summary>🟢 ' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div>' +
      offer + cta() +
      '<p class="small footer">Os resultados variam de pessoa para pessoa.<br>© 2026 Ritual Yoga Asiático — Todos os direitos reservados.</p>';
    box.querySelectorAll('[data-buy]').forEach(function (a) {
      a.addEventListener('click', function () { track('InitiateCheckout', 'track', { content_name: 'Ritual Yoga Asiático' }); });
    });
    var v = box.querySelector('video'), played = false;
    v.addEventListener('play', function () { if (!played) { played = true; track('QuizYogaFacialVideoPlay'); } });
  }

  render();
})();
