// 성경 읽기 과정 데이터. 본문은 NTV(Nueva Traducción Viviente)이며 Tyndale의 무단 인용 허용 범위
// (앱 전체 500절 이하, 성경 한 권 전체 인용 금지, 원문 그대로)를 지키도록 scripts/test-data.cjs가 검사합니다.
// 한국어 번역은 이 앱에서 직접 쓴 학습용 번역입니다(개역개정 등 기존 번역이 아님).
// ready:false 소단원은 본문을 아직 넣지 않은 계획 항목입니다.
window.BIBLE = {
  credit: 'La Santa Biblia, Nueva Traducción Viviente, © Tyndale House Foundation, 2010. Todos los derechos reservados.',
  // 동사 사전: 원형 → [뜻, 현재형 yo / tú / él·ella·usted / nosotros / ellos·ustedes]
  verbs: {
    "confiar": ["믿다, 신뢰하다", ["confío", "confías", "confía", "confiamos", "confían"]],
    "depender": ["의지하다", ["dependo", "dependes", "depende", "dependemos", "dependen"]],
    "buscar": ["찾다, 구하다", ["busco", "buscas", "busca", "buscamos", "buscan"]],
    "hacer": ["하다, 만들다", ["hago", "haces", "hace", "hacemos", "hacen"]],
    "mostrar": ["보여 주다", ["muestro", "muestras", "muestra", "mostramos", "muestran"]],
    "tomar": ["잡다, 택하다, 마시다", ["tomo", "tomas", "toma", "tomamos", "toman"]],
    "cuidar": ["돌보다, 지키다", ["cuido", "cuidas", "cuida", "cuidamos", "cuidan"]],
    "determinar": ["정하다", ["determino", "determinas", "determina", "determinamos", "determinan"]],
    "agobiar": ["짓누르다, 힘들게 하다", ["agobio", "agobias", "agobia", "agobiamos", "agobian"]],
    "animar": ["힘을 주다, 격려하다", ["animo", "animas", "anima", "animamos", "animan"]],
    "desviar": ["돌리다, 비끼게 하다", ["desvío", "desvías", "desvía", "desviamos", "desvían"]],
    "encender": ["불을 붙이다, 켜다", ["enciendo", "enciendes", "enciende", "encendemos", "encienden"]],
    "poner": ["놓다, 두다", ["pongo", "pones", "pone", "ponemos", "ponen"]],
    "tener": ["가지다", ["tengo", "tienes", "tiene", "tenemos", "tienen"]],
    "poder": ["~할 수 있다", ["puedo", "puedes", "puede", "podemos", "pueden"]],
    "ser": ["~이다", ["soy", "eres", "es", "somos", "son"]],
    "nacer": ["태어나다", ["nazco", "naces", "nace", "nacemos", "nacen"]],
    "ayudar": ["돕다", ["ayudo", "ayudas", "ayuda", "ayudamos", "ayudan"]],
    "dirigir": ["이끌다", ["dirijo", "diriges", "dirige", "dirigimos", "dirigen"]],
    "abandonar": ["버리다, 떠나다", ["abandono", "abandonas", "abandona", "abandonamos", "abandonan"]],
    "afilarse": ["날카로워지다 (afilar: 갈다)", ["me afilo", "te afilas", "se afila", "nos afilamos", "se afilan"]]
  },
  units: [
    {
      id: 'u1', num: 1, title: '짧은 시와 잠언', focus: '현재형과 기본 표현', planned: 32,
      lessons: [
        { id: 'b1_1', num: '1-1', title: '주님은 나의 목자', refs: '시편 23:1-3', link: 'https://www.biblegateway.com/passage/?search=Salmos+23&version=NTV', ready: false },
        { id: 'b1_2', num: '1-2', title: '가장 어두운 골짜기에서도', refs: '시편 23:4-6', link: 'https://www.biblegateway.com/passage/?search=Salmos+23&version=NTV', ready: false },
        { id: 'b1_3', num: '1-3', title: '나의 도움은 어디서 오나', refs: '시편 121:1-4', link: 'https://www.biblegateway.com/passage/?search=Salmos+121&version=NTV', ready: false },
        { id: 'b1_4', num: '1-4', title: '나를 지키시는 분', refs: '시편 121:5-8', link: 'https://www.biblegateway.com/passage/?search=Salmos+121&version=NTV', ready: false },
        {
          id: 'b1_5', num: '1-5', title: '마음을 다해 신뢰하기', refs: '잠언 3:5-6, 4:23', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbios+3%3B+Proverbios+4&version=NTV',
          goal: 'confiar en으로 누군가를 믿는다고 말할 수 있어요.',
          verses: [
            { ref: 'Proverbios 3:5', es: 'Confía en el Señor con todo tu corazón; no dependas de tu propio entendimiento.', ko: '온 마음으로 주님을 신뢰하라. 네 생각에 의지하지 마라.',
              gloss: [["Confía", "신뢰하라", "confiar", "명령형 · tú(너)에게"], ["en", "~을 (confiar en: ~을 믿다)"], ["el", "그 (남성 정관사)"], ["Señor", "주님"], ["con", "~으로, ~와 함께"], ["todo", "온, 모든"], ["tu", "너의"], ["corazón", "마음"], ["no", "~하지 마라, 아니다"], ["dependas", "의지하다", "depender", "no와 함께 쓰는 명령형 · tú(너)에게"], ["de", "~에 (depender de: ~에 의지하다)"], ["propio", "자신의"], ["entendimiento", "이해, 깨달음"]] },
            { ref: 'Proverbios 3:6', es: 'Busca su voluntad en todo lo que hagas, y él te mostrará cuál camino tomar.', ko: '무슨 일을 하든 그분의 뜻을 구하라. 그러면 그분이 어느 길로 가야 할지 보여 주실 것이다.',
              gloss: [["Busca", "구하라, 찾아라", "buscar", "명령형 · tú(너)에게"], ["su", "그의"], ["voluntad", "뜻"], ["en", "~에서"], ["todo lo que", "~하는 모든 것"], ["hagas", "(네가) 하다", "hacer", "접속법 현재 · tú (lo que hagas: 네가 무엇을 하든)"], ["y", "그리고"], ["él", "그분"], ["te", "너에게"], ["mostrará", "보여 줄 것이다", "mostrar", "미래형 · él(그)"], ["cuál", "어느"], ["camino", "길"], ["tomar", "택하다, 가다", "tomar", "동사원형"]] },
            { ref: 'Proverbios 4:23', es: 'Sobre todas las cosas cuida tu corazón, porque este determina el rumbo de tu vida.', ko: '무엇보다 네 마음을 지켜라. 마음이 네 삶의 방향을 정하기 때문이다.',
              gloss: [["Sobre todas las cosas", "무엇보다도"], ["cuida", "지켜라", "cuidar", "명령형 · tú(너)에게"], ["tu", "너의"], ["corazón", "마음"], ["porque", "왜냐하면"], ["este", "이것 (여기서는 마음)"], ["determina", "정한다", "determinar", "현재형 · él(그것)"], ["el", "그 (남성 정관사)"], ["rumbo", "방향"], ["de", "~의"], ["vida", "삶"]] }
          ],
          words: [
            ['confiar en', '~을 믿다, 신뢰하다'],
            ['el corazón', '마음, 심장'],
            ['depender de', '~에 의지하다'],
            ['la voluntad', '뜻, 의지'],
            ['el camino', '길'],
            ['cuidar', '돌보다, 지키다']
          ],
          grammar: [
            {
              title: '동사 + 전치사 짝꿍',
              point: '어떤 동사는 정해진 전치사와 늘 함께 다녀요. confiar는 en, depender는 de와 짝이에요. 한국어 조사(~을, ~에)와 딱 맞지 않으니 “confiar en”처럼 한 덩어리로 외우세요.',
              rows: [
                ['confiar en alguien', '누군가를 믿다'],
                ['depender de algo', '무언가에 의지하다, 달려 있다'],
                ['pensar en alguien', '누군가를 생각하다'],
                ['soñar con algo', '무언가를 꿈꾸다']
              ],
              examples: [
                ['Confío en mi mejor amigo.', '나는 가장 친한 친구를 믿어.'],
                ['Depende de ti.', '너에게 달렸어.'],
                ['Pienso en mi familia.', '나는 가족을 생각해.']
              ],
              quiz: { q: '“나는 하나님을 믿어요”를 바르게 쓴 문장은?', choices: ['Confío de Dios.', 'Confío en Dios.', 'Confío a Dios.'], answer: 1 }
            },
            {
              title: '“~해!” 명령형 (tú에게)',
              point: '친한 사람(tú)에게 “~해, ~하라”고 할 때, 규칙 동사는 현재형 él(그) 모양과 똑같아요. -ar 동사는 -a, -er·-ir 동사는 -e로 끝나요. 본문의 Confía, Busca, cuida가 모두 이 모양이에요.',
              rows: [
                ['confiar → Confía', '믿어라'],
                ['buscar → Busca', '찾아라, 구하라'],
                ['cuidar → Cuida', '지켜라, 돌봐라'],
                ['comer → Come', '먹어라'],
                ['escribir → Escribe', '써라']
              ],
              examples: [
                ['Cuida tu salud.', '건강 잘 챙겨.'],
                ['Come un poco más.', '조금 더 먹어.'],
                ['Escribe tu nombre aquí.', '여기에 네 이름을 써.']
              ],
              note: '처음 보는 사람이나 어른(usted)에게는 모양이 달라져요: Confíe, Coma. 지금은 tú 모양부터 익혀요.',
              quiz: { q: '친구에게 “엄마 잘 돌봐 드려”라고 할 때: ___ a tu mamá.', choices: ['Cuidar', 'Cuida', 'Cuidas'], answer: 1 }
            },
            {
              title: '“~하지 마” 부정 명령',
              point: '명령형 앞에 no를 붙이면 끝모음이 서로 바뀌어요. -ar 동사는 -es, -er·-ir 동사는 -as로 끝나요. 본문의 no dependas(depender: 의지하다)가 이 모양이에요. “Confía”의 반대는 “no confíes”예요.',
              rows: [
                ['depender → no dependas', '의지하지 마'],
                ['confiar → no confíes', '믿지 마'],
                ['hablar → no hables', '말하지 마'],
                ['comer → no comas', '먹지 마'],
                ['preocuparse → no te preocupes', '걱정하지 마']
              ],
              examples: [
                ['No te preocupes.', '걱정하지 마.'],
                ['No hables tan rápido, por favor.', '너무 빨리 말하지 말아 줘.'],
                ['No comas eso.', '그거 먹지 마.']
              ],
              quiz: { q: '“그렇게 말하지 마”를 바르게 쓴 문장은?', choices: ['No habla así.', 'No hablas así.', 'No hables así.'], answer: 2 }
            },
            {
              title: '나의·너의·그의: mi / tu / su',
              point: '소유를 나타내는 말은 명사 앞에 와요. 명사가 복수면 -s를 붙여요(tus planes). su는 “그의, 그녀의, 당신의, 그들의”를 모두 뜻해서 문맥으로 구분해요. 본문의 su voluntad는 “그분(주님)의 뜻”이에요. tu(너의)에는 강세 표시가 없고, tú(너)에는 있어요.',
              rows: [
                ['mi corazón / mis amigos', '나의 마음 / 나의 친구들'],
                ['tu vida / tus planes', '너의 삶 / 너의 계획들'],
                ['su voluntad / sus pasos', '그(분)의 뜻 / 그의 걸음들'],
                ['nuestro camino / nuestra vida', '우리의 길 / 우리의 삶 (남성·여성)']
              ],
              examples: [
                ['Mi casa es tu casa.', '내 집이 네 집이야. (편하게 지내.)'],
                ['¿Cómo está tu familia?', '가족들은 잘 지내?']
              ],
              quiz: { q: '“너의 친구들”을 바르게 쓴 것은?', choices: ['tu amigos', 'tus amigos', 'tú amigos'], answer: 1 }
            },
            {
              title: '미래형: 동사원형 + -á',
              point: '“~할 것이다”는 동사원형을 그대로 두고 끝에 -é, -ás, -á, -emos, -án을 붙여요. -ar·-er·-ir 모두 같은 어미예요. 본문의 mostrará = mostrar + á(그분이 보여 주실 것이다). 그 앞의 te(너에게)처럼 “~에게, ~을”을 뜻하는 대명사는 활용된 동사 바로 앞에 와요.',
              rows: [
                ['yo mostraré', '나는 보여 줄 것이다'],
                ['tú mostrarás', '너는 보여 줄 것이다'],
                ['él / ella / usted mostrará', '그/그녀/당신은 보여 줄 것이다'],
                ['nosotros mostraremos', '우리는 보여 줄 것이다'],
                ['ellos / ustedes mostrarán', '그들/여러분은 보여 줄 것이다']
              ],
              examples: [
                ['Te llamaré mañana.', '내일 너한테 전화할게.'],
                ['Él te ayudará.', '그가 너를 도와줄 거야.']
              ],
              quiz: { q: '“그분이 너에게 길을 보여 주실 거야.” Él te ___ el camino.', choices: ['mostrar', 'mostrará', 'mostraré'], answer: 1 }
            },
            {
              title: 'todo lo que hagas: 네가 무엇을 하든',
              point: 'lo que는 “~하는 것”이에요. todo lo que는 “~하는 모든 것”. 아직 정해지지 않은 일(“네가 무엇을 하든”)을 말할 때는 뒤 동사가 접속법 모양이 돼요: haces(현재) → hagas(접속법). 3:6과 16:3에 똑같이 나오니 한 덩어리로 익혀 두세요.',
              rows: [
                ['lo que haces', '네가 (지금) 하는 것'],
                ['todo lo que hagas', '네가 하는 모든 일 (무엇을 하든)'],
                ['lo que quieras', '네가 원하는 것 (무엇이든)'],
                ['lo que necesito', '내가 필요한 것']
              ],
              examples: [
                ['Haz lo que quieras.', '네가 하고 싶은 대로 해.'],
                ['Gracias por todo lo que haces.', '네가 해 주는 모든 것에 고마워.']
              ],
              quiz: { q: '“Haz lo que quieras.”의 뜻은?', choices: ['네가 하고 싶은 대로 해.', '나는 원하는 것을 했어.', '무엇을 원하니?'], answer: 0 }
            }
          ],
          talk: [
            {"kind": "일상", "situation": "친구가 중요한 면접을 앞두고 불안해해요. 응원해 주세요.", "es": "Confío en ti. Vas a hacerlo muy bien.", "ko": "난 너를 믿어. 정말 잘할 거야.", "parts": [["Confío en ti", "나는 너를 믿어 (confiar en + ti)"], ["Vas a", "너는 ~할 거야 (ir a)"], ["hacerlo", "그것을 하다 (hacer + lo)"], ["muy bien", "아주 잘"]], "explain": "en 같은 전치사 뒤에서는 “너”가 tú가 아니라 ti, “나”가 yo가 아니라 mí로 바뀌어요: confío en ti, confías en mí. “Vas a + 동사원형”은 “~할 거야”라는 가까운 미래 표현으로, 회화에서 정말 많이 써요.", "more": [["¡Tú puedes!", "넌 할 수 있어!"], ["¡Échale ganas!", "힘내! 최선을 다해! (멕시코에서 아주 흔한 응원)"], ["Todo va a salir bien.", "다 잘될 거야."]], "reply": ["Gracias, eso me ayuda mucho.", "고마워, 그 말이 큰 힘이 돼."]},
            {"kind": "일상", "situation": "친구가 고민을 털어놓을까 망설여요. 믿고 말해도 된다고 해 주세요.", "es": "Puedes confiar en mí.", "ko": "나를 믿어도 돼.", "parts": [["Puedes", "너는 ~해도 돼 (poder)"], ["confiar en", "~을 믿다"], ["mí", "나 (전치사 뒤에서 yo → mí)"]], "explain": "“Puedes + 동사원형”은 “~해도 돼”라는 허락 표현이에요. 강세 부호가 있는 mí(나)와 없는 mi(나의)는 다른 단어니 주의하세요: en mí(나를), mi amigo(내 친구).", "more": [["Cuéntame, te escucho.", "말해 봐, 듣고 있어."], ["No le voy a decir a nadie.", "아무한테도 말 안 할게."], ["¿Confías en mí?", "나 믿어?"]], "reply": ["Está bien, te voy a contar.", "알았어, 얘기할게."]},
            {"kind": "신앙", "situation": "소그룹에서 요즘 마음이 어떤지 나눠요.", "es": "Estoy aprendiendo a confiar en Dios cada día.", "ko": "매일 하나님을 신뢰하는 법을 배우고 있어요.", "parts": [["Estoy aprendiendo", "배우고 있어요 (estar + -ando/-iendo: 진행형)"], ["a confiar", "신뢰하는 것을 (aprender a + 동사원형)"], ["en Dios", "하나님을"], ["cada día", "매일"]], "explain": "estar + 동사의 -ando/-iendo 형태는 “지금 ~하고 있다”는 진행형이에요. aprender(배우다)는 뒤에 a를 붙이고 동사원형을 써요: aprender a nadar(수영을 배우다).", "more": [["Últimamente estoy un poco preocupado.", "요즘 좀 걱정이 있어요. (여성은 preocupada)"], ["Quiero confiar más en Dios.", "하나님을 더 신뢰하고 싶어요."], ["Este versículo me ayudó mucho.", "이 구절이 저에게 큰 도움이 됐어요."]], "reply": ["Gracias por compartir.", "나눠 줘서 고마워요."]},
            {"kind": "신앙", "situation": "교회 친구가 이직 같은 큰 결정을 앞두고 고민해요.", "es": "Vamos a orar juntos por tu decisión.", "ko": "네 결정을 위해 함께 기도하자.", "parts": [["Vamos a", "~하자, 우리는 ~할 거야 (ir a)"], ["orar", "기도하다"], ["juntos", "함께 (모두 여성이면 juntas)"], ["por tu decisión", "네 결정을 위해"]], "explain": "“Vamos a + 동사원형”은 “우리 ~하자”라는 제안이에요. orar por는 “~을 위해 기도하다”로, por 뒤에 사람이나 일을 넣으면 돼요: orar por ti, orar por tu familia.", "more": [["Dios está contigo.", "하나님이 너와 함께하셔."], ["Voy a orar por ti.", "너를 위해 기도할게."], ["¿Quieres que oremos ahora?", "지금 같이 기도할까?"]], "reply": ["Sí, por favor. Gracias.", "응, 부탁해. 고마워."]}
          ],
          write: {
            prompt: '내가 믿고 의지하는 사람을 한 문장으로 소개해 보세요.',
            frame: 'Confío en ___ porque ___.',
            sample: 'Confío en mi mamá porque siempre me escucha.',
            sampleKo: '나는 엄마를 믿어요. 항상 내 말을 들어 주시니까요.'
          }
        },
        {
          id: 'b1_6', num: '1-6', title: '말 한마디의 힘', refs: '잠언 12:25, 15:1, 16:3', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbios+12%3B+Proverbios+15%3B+Proverbios+16&version=NTV',
          goal: '-ar 동사로 “그것이 ~한다”를 말하고, 격려 한마디를 건넬 수 있어요.',
          verses: [
            { ref: 'Proverbios 12:25', es: 'La preocupación agobia a la persona; una palabra de aliento la anima.', ko: '걱정은 사람을 짓누르지만, 격려의 말 한마디는 그 사람에게 힘을 준다.',
              gloss: [["La", "그 (여성 정관사)"], ["preocupación", "걱정"], ["agobia", "짓누른다", "agobiar", "현재형 · ella(그것)"], ["a", "(사람 목적어 앞에 붙는 a)"], ["persona", "사람"], ["una", "하나의 (여성 부정관사)"], ["palabra", "말"], ["de", "~의"], ["aliento", "격려"], ["la", "그 사람을 (목적격 대명사)"], ["anima", "힘을 준다", "animar", "현재형 · ella(그것)"]] },
            { ref: 'Proverbios 15:1', es: 'La respuesta apacible desvía el enojo, pero las palabras ásperas encienden los ánimos.', ko: '부드러운 대답은 화를 가라앉히지만, 거친 말은 감정에 불을 붙인다.',
              gloss: [["La", "그 (여성 정관사)"], ["respuesta", "대답"], ["apacible", "부드러운"], ["desvía", "돌린다, 가라앉힌다", "desviar", "현재형 · ella(그것)"], ["el", "그 (남성 정관사)"], ["enojo", "화"], ["pero", "그러나"], ["las", "그 (여성 복수 정관사)"], ["palabras", "말들"], ["ásperas", "거친"], ["encienden", "불을 붙인다", "encender", "현재형 · ellas(그것들)"], ["los", "그 (남성 복수 정관사)"], ["ánimos", "감정, 기분"]] },
            { ref: 'Proverbios 16:3', es: 'Pon todo lo que hagas en manos del Señor, y tus planes tendrán éxito.', ko: '네가 하는 모든 일을 주님의 손에 맡겨라. 그러면 네 계획이 이루어질 것이다.',
              gloss: [["Pon", "놓아라, 맡겨라", "poner", "명령형 · tú(너)에게 (불규칙)"], ["todo lo que", "~하는 모든 것"], ["hagas", "(네가) 하다", "hacer", "접속법 현재 · tú (lo que hagas: 네가 무엇을 하든)"], ["en", "~에"], ["manos", "손 (mano의 복수)"], ["del", "~의 (de + el)"], ["Señor", "주님"], ["y", "그리고"], ["tus", "너의 (복수)"], ["planes", "계획들"], ["tendrán", "가질 것이다", "tener", "미래형 · ellos(그것들)"], ["éxito", "성공 (tener éxito: 성공하다)"]] }
          ],
          words: [
            ['la preocupación', '걱정'],
            ['la palabra', '말, 단어'],
            ['el aliento', '격려, 숨'],
            ['la respuesta', '대답'],
            ['el enojo', '화, 분노'],
            ['el éxito', '성공 (출구 exit가 아니에요)']
          ],
          grammar: [
            {
              title: '현재형 3인칭: -ar 동사는 -a / -an',
              point: '“그것이 ~한다”라고 할 때 -ar 동사는 끝의 -ar를 떼고 -a를 붙여요. 주어가 여럿이면 -an이에요. 본문의 agobia(agobiar), anima(animar), desvía(desviar)가 모두 이 규칙이에요. desvía의 í 강세 표시는 그 자리를 세게 읽으라는 발음 표시예요.',
              rows: [
                ['agobiar → agobia', '짓누르다 → (그것이) 짓누른다'],
                ['animar → anima', '힘을 주다 → (그것이) 힘을 준다'],
                ['desviar → desvía', '돌리다 → (그것이) 돌린다'],
                ['hablar → hablan', '말하다 → (그들이) 말한다']
              ],
              examples: [
                ['Mi trabajo me agobia un poco.', '요즘 일 때문에 좀 힘들어.'],
                ['Tu mensaje me anima mucho.', '네 메시지가 나에게 큰 힘이 돼.']
              ],
              note: '-er 동사는 -e / -en으로 끝나요: encender → enciende / encienden.',
              quiz: { q: '“음악이 나에게 힘을 줘요.” La música me ___.', choices: ['animar', 'anima', 'animan'], answer: 1 }
            },
            {
              title: '모양이 바뀌는 동사: e → ie',
              point: 'encender(불을 붙이다)는 강세가 오는 e가 ie로 바뀌어요: enciendo, enciende, encienden. nosotros(우리)일 때만 바뀌지 않아요(encendemos). querer(원하다), pensar(생각하다), empezar(시작하다)도 같은 무리라 아주 자주 만나요.',
              rows: [
                ['encender → encienden', '(그것들이) 불을 붙인다'],
                ['querer → quiero', '나는 원한다'],
                ['pensar → piensas', '너는 생각한다'],
                ['empezar → empieza', '(그것이) 시작한다'],
                ['querer → queremos', '우리는 원한다 (바뀌지 않음)']
              ],
              examples: [
                ['Quiero un café, por favor.', '커피 한 잔 주세요.'],
                ['¿Qué piensas?', '어떻게 생각해?'],
                ['La clase empieza a las nueve.', '수업은 9시에 시작해.']
              ],
              quiz: { q: '“나는 커피를 원해요.” Yo ___ café.', choices: ['quero', 'quiero', 'queremos'], answer: 1 }
            },
            {
              title: '사람 앞의 a, 그리고 lo / la',
              point: '동사의 목적어가 사람이면 앞에 a를 붙여요(agobia a la persona). 이 a는 따로 해석하지 않아요. 이미 말한 대상을 다시 가리킬 땐 lo(남성)·la(여성)를 활용된 동사 바로 앞에 둬요. 본문의 la anima는 “그 사람(la persona)에게 힘을 준다”예요.',
              rows: [
                ['Veo a María.', '나는 마리아를 본다 (사람 → a)'],
                ['Veo la casa.', '나는 그 집을 본다 (사물 → a 없음)'],
                ['La veo.', '나는 그녀를(그것을) 본다'],
                ['Lo conozco.', '나는 그를 안다']
              ],
              examples: [
                ['Llamo a mi mamá todos los días.', '나는 매일 엄마에게 전화해.'],
                ['¿Conoces a Juan? —Sí, lo conozco.', '후안 알아? — 응, 알아.']
              ],
              quiz: { q: '“나는 내 친구를 도와요.”를 바르게 쓴 문장은?', choices: ['Ayudo mi amigo.', 'Ayudo a mi amigo.', 'Ayudo de mi amigo.'], answer: 1 }
            },
            {
              title: '형용사는 명사 뒤, 성·수를 맞춰요',
              point: '형용사는 보통 명사 뒤에 오고, 명사가 여성·복수면 형용사도 따라 바뀌어요: las palabras(여성 복수) → ásperas. -e로 끝나는 형용사(apacible)나 자음으로 끝나는 형용사(leal)는 남녀 모양이 같고, 복수일 때만 -s / -es를 붙여요.',
              rows: [
                ['la palabra áspera', '거친 말'],
                ['las palabras ásperas', '거친 말들'],
                ['la respuesta apacible', '부드러운 대답'],
                ['los amigos leales', '의리 있는 친구들']
              ],
              examples: [
                ['Tengo una amiga muy buena.', '나에게 아주 좋은 친구가 있어.'],
                ['Son palabras bonitas.', '예쁜 말들이야.']
              ],
              quiz: { q: '“거친 말들”을 바르게 쓴 것은?', choices: ['las palabras áspero', 'las palabras ásperas', 'las ásperas palabra'], answer: 1 }
            },
            {
              title: '“~해라, 그러면 ~할 것이다”: 명령 + y + 미래',
              point: '잠언에 자주 나오는 틀이에요. 16:3 “Pon …, y tus planes tendrán éxito”(맡겨라, 그러면 계획이 이루어질 것이다), 3:6 “Busca …, y él te mostrará”도 같아요. Pon은 poner의 불규칙 명령형, tendrán은 tener의 불규칙 미래형(tendr- + án)이에요.',
              rows: [
                ['poner → Pon', '놓아라 (불규칙 명령)'],
                ['hacer → Haz', '해라 (불규칙 명령)'],
                ['tener → Ten', '가져라 (불규칙 명령)'],
                ['tener → tendrán', '(그들이) 가질 것이다 (불규칙 미래)'],
                ['hacer → harás', '너는 할 것이다 (불규칙 미래)']
              ],
              examples: [
                ['Estudia un poco cada día, y hablarás bien.', '매일 조금씩 공부해, 그러면 말을 잘하게 될 거야.'],
                ['Pon la mesa, por favor.', '상 좀 차려 줘.']
              ],
              note: 'del = de + el (en manos del Señor: 주님의 손에). a + el도 al로 줄여요(Voy al parque).',
              quiz: { q: '“쉬어, 그러면 나아질 거야”에 맞는 문장은?', choices: ['Descansa, y te sentirás mejor.', 'Descansas, y te sientes mejor.', 'Descansar, y sentir mejor.'], answer: 0 }
            }
          ],
          talk: [
            {"kind": "일상", "situation": "동료가 힘든 하루를 보냈어요. 격려의 한마디를 건네요.", "es": "Ánimo, mañana va a ser un mejor día.", "ko": "힘내, 내일은 더 좋은 날일 거야.", "parts": [["Ánimo", "힘내 (ánimo: 기운)"], ["mañana", "내일"], ["va a ser", "~일 거야 (ir a + ser)"], ["un mejor día", "더 좋은 날"]], "explain": "Ánimo는 원래 “기운”이라는 명사지만 혼자 쓰면 “힘내!”가 돼요. mejor(더 좋은)는 보통 명사 앞에 와요: un mejor día. 멕시코에서는 “¡Échale ganas!”도 많이 써요.", "more": [["¿Estás bien? Te veo cansado.", "괜찮아? 피곤해 보여. (여성은 cansada)"], ["Fue un día difícil, ¿verdad?", "힘든 하루였지?"], ["Si necesitas algo, aquí estoy.", "필요한 거 있으면 말해, 내가 있잖아."]], "reply": ["Gracias, lo necesitaba.", "고마워, 그 말이 필요했어."]},
            {"kind": "일상", "situation": "친구가 오해해서 화가 났어요. 부드럽게 대화를 시작해요.", "es": "Perdón, no quise molestarte. ¿Podemos hablar?", "ko": "미안해, 기분 상하게 하려던 건 아니었어. 우리 얘기할 수 있을까?", "parts": [["Perdón", "미안해"], ["no quise", "~하려던 게 아니었어 (querer의 과거)"], ["molestarte", "너를 불편하게 하다 (molestar + te)"], ["¿Podemos hablar?", "우리 얘기할 수 있을까?"]], "explain": "“no quise + 동사원형”은 “~하려던 건 아니었어”라는 사과 표현이에요. 과거형이지만 지금은 통째로 외워 두세요. te(너를) 같은 대명사는 동사원형 끝에 붙일 수 있어요: molestar + te → molestarte.", "more": [["Lo siento mucho.", "정말 미안해."], ["Tienes razón.", "네 말이 맞아."], ["Entiendo cómo te sientes.", "네 기분 이해해."]], "reply": ["Está bien, hablemos.", "알았어, 얘기하자."]},
            {"kind": "신앙", "situation": "교회 친구가 새 직장에 들어가요. 기도해 주겠다고 말해요.", "es": "Voy a orar por tu nuevo trabajo.", "ko": "네 새 직장을 위해 기도할게.", "parts": [["Voy a", "나는 ~할 거야 (ir a)"], ["orar por", "~을 위해 기도하다"], ["tu nuevo trabajo", "너의 새 직장"]], "explain": "“Voy a + 동사원형”은 “~할게”라는 약속에 딱 맞아요. 개신교에서는 주로 orar를 쓰고, rezar는 가톨릭에서 정해진 기도문을 외울 때 많이 써요.", "more": [["¡Felicidades por tu nuevo trabajo!", "새 직장 축하해!"], ["Que Dios te bendiga.", "하나님이 너를 축복하시길."], ["Estoy orando por ti.", "너를 위해 기도하고 있어."]], "reply": ["¡Muchas gracias! Lo aprecio mucho.", "정말 고마워! 큰 힘이 돼."]},
            {"kind": "신앙", "situation": "소그룹에서 새해 계획을 나누며 하나님께 맡기겠다고 말해요.", "es": "Quiero poner mis planes en manos de Dios.", "ko": "제 계획을 하나님 손에 맡기고 싶어요.", "parts": [["Quiero", "나는 ~하고 싶어 (querer)"], ["poner", "놓다, 두다"], ["mis planes", "나의 계획들"], ["en manos de Dios", "하나님 손에"]], "explain": "“Quiero + 동사원형”은 “~하고 싶어요”예요. “poner algo en manos de alguien(무엇을 누구 손에 두다)”은 “맡기다”라는 관용 표현으로 일상에서도 써요: Lo dejo en tus manos(너에게 맡길게).", "more": [["Lo dejo en tus manos.", "너에게 맡길게."], ["Este año quiero leer la Biblia cada día.", "올해는 매일 성경을 읽고 싶어요."], ["¿Cuáles son tus planes para este año?", "올해 계획이 뭐야?"]], "reply": ["Amén. Vamos a orar por eso.", "아멘. 그걸 위해 기도해요."]}
          ],
          write: {
            prompt: '누군가에게 해 주고 싶은 격려 한마디를 써 보세요.',
            frame: 'Para mi ___: ¡___!',
            sample: 'Para mi hermano: ¡Ánimo! Tú puedes.',
            sampleKo: '내 동생에게: 힘내! 넌 할 수 있어.'
          }
        },
        {
          id: 'b1_7', num: '1-7', title: '계획과 친구', refs: '잠언 16:9, 17:17, 22:6, 27:17', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbios+16%3B+Proverbios+17%3B+Proverbios+22%3B+Proverbios+27&version=NTV',
          goal: 'poder + 동사원형으로 “~할 수 있어요 / ~해도 될까요?”를 말할 수 있어요.',
          verses: [
            { ref: 'Proverbios 16:9', es: 'Podemos hacer nuestros planes, pero el Señor determina nuestros pasos.', ko: '우리는 계획을 세울 수 있지만, 우리의 걸음을 정하시는 분은 주님이다.',
              gloss: [["Podemos", "(우리는) ~할 수 있다", "poder", "현재형 · nosotros(우리)"], ["hacer", "하다, 세우다", "hacer", "동사원형 (hacer planes: 계획을 세우다)"], ["nuestros", "우리의"], ["planes", "계획들"], ["pero", "그러나"], ["el", "그 (남성 정관사)"], ["Señor", "주님"], ["determina", "정한다", "determinar", "현재형 · él(그분)"], ["pasos", "걸음들"]] },
            { ref: 'Proverbios 17:17', es: 'Un amigo es siempre leal, y un hermano nace para ayudar en tiempo de necesidad.', ko: '친구는 언제나 변함없고, 형제는 어려울 때 돕기 위해 태어난다.',
              gloss: [["Un", "하나의, 어떤 (남성 부정관사)"], ["amigo", "친구"], ["es", "~이다", "ser", "현재형 · él(그)"], ["siempre", "언제나"], ["leal", "변함없는, 의리 있는"], ["y", "그리고"], ["hermano", "형제"], ["nace", "태어난다", "nacer", "현재형 · él(그)"], ["para", "~하기 위해"], ["ayudar", "돕다", "ayudar", "동사원형"], ["en", "~에"], ["tiempo", "때"], ["de", "~의"], ["necesidad", "어려움, 필요"]] },
            { ref: 'Proverbios 22:6', es: 'Dirige a tus hijos por el camino correcto, y cuando sean mayores, no lo abandonarán.', ko: '자녀를 바른길로 이끌어라. 그러면 나이가 들어도 그 길을 떠나지 않을 것이다.',
              gloss: [["Dirige", "이끌어라", "dirigir", "명령형 · tú(너)에게"], ["a", "(사람 목적어 앞에 붙는 a)"], ["tus", "너의 (복수)"], ["hijos", "자녀들"], ["por", "~을 따라, ~로"], ["el", "그 (남성 정관사)"], ["camino", "길"], ["correcto", "올바른"], ["y", "그리고"], ["cuando", "~할 때"], ["sean", "(그들이) ~이다", "ser", "접속법 현재 · ellos (cuando 뒤 미래의 일)"], ["mayores", "나이 든, 어른인"], ["no", "~하지 않다"], ["lo", "그것을 (그 길을)"], ["abandonarán", "떠날 것이다, 버릴 것이다", "abandonar", "미래형 · ellos(그들)"]] },
            { ref: 'Proverbios 27:17', es: 'Como el hierro se afila con hierro, así un amigo se afila con su amigo.', ko: '쇠가 쇠에 갈려 날카로워지듯, 친구는 친구를 통해 다듬어진다.',
              gloss: [["Como", "~처럼"], ["el", "그 (남성 정관사)"], ["hierro", "쇠"], ["se afila", "날카로워진다", "afilarse", "현재형 · él(그것) · 재귀동사"], ["con", "~으로, ~와"], ["así", "그렇게"], ["un", "하나의 (남성 부정관사)"], ["amigo", "친구"], ["su", "그의"]] }
          ],
          words: [
            ['poder', '~할 수 있다'],
            ['el paso', '걸음'],
            ['leal', '변함없는, 의리 있는'],
            ['ayudar', '돕다'],
            ['la necesidad', '필요, 어려움'],
            ['el hierro', '쇠']
          ],
          grammar: [
            {
              title: 'poder + 동사원형: ~할 수 있다',
              point: 'poder 뒤에 동사원형을 붙이면 “~할 수 있다”, 질문하면 “~해도 될까요?”가 돼요. poder는 o가 ue로 바뀌는 불규칙 동사지만, nosotros(우리)일 때는 바뀌지 않아요: podemos.',
              rows: [
                ['yo puedo', '나는 할 수 있다'],
                ['tú puedes', '너는 할 수 있다'],
                ['él / ella / usted puede', '그/그녀/당신은 할 수 있다'],
                ['nosotros podemos', '우리는 할 수 있다'],
                ['ellos / ustedes pueden', '그들/여러분은 할 수 있다']
              ],
              examples: [
                ['¿Puedo sentarme aquí?', '여기 앉아도 될까요?'],
                ['¿Puedes ayudarme?', '나 좀 도와줄 수 있어?'],
                ['Podemos hablar mañana.', '우리 내일 얘기하자.']
              ],
              quiz: { q: '“나 좀 도와줄 수 있어?”를 바르게 쓴 문장은?', choices: ['¿Puedes ayudarme?', '¿Puedo ayudarme?', '¿Podemos ayudas?'], answer: 0 }
            },
            {
              title: 'ser: ~이다 (정체·성질)',
              point: 'ser는 “누구·무엇이다, 어떤 사람(것)이다”를 말할 때 써요. 17:17 “Un amigo es siempre leal”(친구는 언제나 변함없다)처럼 잘 변하지 않는 성질에 써요. 완전 불규칙이라 모양을 통째로 익혀요. siempre(언제나) 같은 말은 보통 동사 바로 뒤에 와요.',
              rows: [
                ['yo soy', '나는 ~이다'],
                ['tú eres', '너는 ~이다'],
                ['él / ella / usted es', '그/그녀/당신은 ~이다'],
                ['nosotros somos', '우리는 ~이다'],
                ['ellos / ustedes son', '그들/여러분은 ~이다']
              ],
              examples: [
                ['Soy coreano.', '나는 한국 사람이야. (여성은 coreana)'],
                ['Mi hermano es muy alto.', '우리 형은 키가 아주 커.'],
                ['¿Eres estudiante?', '너 학생이야?']
              ],
              note: '기분이나 위치처럼 잠깐의 상태는 estar를 써요: Estoy cansado(나 피곤해), Estoy en casa(나 집에 있어).',
              quiz: { q: '“우리는 친구예요.” Nosotros ___ amigos.', choices: ['son', 'somos', 'es'], answer: 1 }
            },
            {
              title: 'para + 동사원형: ~하기 위해',
              point: '목적을 말할 때 para 뒤에 동사원형을 그대로 붙여요. 17:17 “nace para ayudar”(돕기 위해 태어난다). 사람 앞에서는 “~를 위해”(para ti), 날짜 앞에서는 “~까지”(para mañana)예요.',
              rows: [
                ['para ayudar', '돕기 위해'],
                ['para aprender español', '스페인어를 배우기 위해'],
                ['para ti', '너를 위해'],
                ['para mañana', '내일까지']
              ],
              examples: [
                ['Estudio para hablar con mis amigos.', '친구들이랑 얘기하려고 공부해.'],
                ['Este regalo es para ti.', '이 선물은 너를 위한 거야.']
              ],
              quiz: { q: '“배우려고 여기 있어요.” Estoy aquí ___ aprender.', choices: ['para', 'de', 'en'], answer: 0 }
            },
            {
              title: '재귀동사 se: 스스로 ~하다, ~해지다',
              point: '동사원형 끝에 -se가 붙은 동사(afilarse, llamarse, levantarse)는 동작이 주어 자신에게 돌아와요. 활용할 때 se가 주어에 맞춰 me / te / se / nos / se로 바뀌어 동사 앞에 와요. 27:17 “el hierro se afila”(쇠가 날카로워진다). 주어가 여럿이면 “서로”라는 뜻도 돼요.',
              rows: [
                ['yo me levanto', '나는 일어난다'],
                ['tú te llamas', '너는 ~라고 불린다 (네 이름은 ~)'],
                ['él se afila', '그것은 날카로워진다'],
                ['nosotros nos vemos', '우리는 서로 본다 (만난다)'],
                ['ellos se ayudan', '그들은 서로 돕는다']
              ],
              examples: [
                ['¿Cómo te llamas?', '이름이 뭐야?'],
                ['Me levanto a las siete.', '나는 7시에 일어나.'],
                ['¡Nos vemos mañana!', '내일 봐!']
              ],
              note: '27:17의 “Como A, así B”는 “A처럼, 그렇게 B도”라는 비교 틀이에요.',
              quiz: { q: '“내 이름은 민수예요.” Yo ___ llamo Minsu.', choices: ['se', 'te', 'me'], answer: 2 }
            },
            {
              title: 'cuando + 아직 오지 않은 일: 접속법',
              point: 'cuando(~할 때)가 습관이나 사실을 말하면 현재형을 쓰지만, 아직 일어나지 않은 미래를 말하면 뒤 동사가 접속법 모양이 돼요. 22:6 “cuando sean mayores”(그들이 나이 들었을 때)의 sean은 ser의 접속법이에요. 뒤의 no lo abandonarán은 미래형(abandonar + án)이고, lo는 “그 길을”이에요.',
              rows: [
                ['Cuando tengo tiempo, leo.', '시간이 있을 때 (보통) 책을 읽어. — 습관: 현재형'],
                ['Cuando tenga tiempo, leeré.', '시간이 생기면 읽을 거야. — 미래: 접속법'],
                ['cuando sean mayores', '그들이 나이 들었을 때 (미래)'],
                ['cuando llegues', '네가 도착하면']
              ],
              examples: [
                ['Llámame cuando llegues.', '도착하면 전화해.'],
                ['Cuando sea mayor, quiero vivir en España.', '나이 들면 스페인에서 살고 싶어.']
              ],
              note: '22:6의 Dirige(이끌어라)는 1-5에서 배운 tú 명령형이고, a tus hijos의 a는 1-6에서 배운 “사람 앞의 a”예요.',
              quiz: { q: '“도착하면 전화해”를 바르게 쓴 문장은?', choices: ['Llámame cuando llegas.', 'Llámame cuando llegues.', 'Llámame cuando llegar.'], answer: 1 }
            }
          ],
          talk: [
            {"kind": "일상", "situation": "친구에게 이번 주말에 만날 수 있는지 물어봐요.", "es": "¿Podemos vernos este fin de semana?", "ko": "이번 주말에 만날 수 있을까?", "parts": [["¿Podemos", "우리 ~할 수 있을까? (poder)"], ["vernos", "서로 만나다 (ver + nos)"], ["este fin de semana", "이번 주말"]], "explain": "vernos는 ver(보다)에 nos(우리를, 서로)를 붙인 형태로 “만나다”라는 뜻이에요. 약속 잡을 때 정말 많이 써요. 때만 바꿔 쓰면 돼요: mañana(내일), el sábado(토요일에).", "more": [["¿Qué tal el sábado?", "토요일 어때?"], ["¿A qué hora te queda bien?", "몇 시가 편해?"], ["¿Nos vemos en el café?", "카페에서 볼까?"]], "reply": ["¡Claro! ¿A qué hora?", "좋지! 몇 시에?"]},
            {"kind": "일상", "situation": "이사하는 친구를 도와주겠다고 해요.", "es": "¿Te puedo ayudar con algo?", "ko": "내가 뭐 도와줄까?", "parts": [["Te", "너를"], ["puedo ayudar", "도울 수 있다 (poder + ayudar)"], ["con algo", "무언가를 (ayudar con: ~을 돕다)"]], "explain": "te(너를)는 활용된 동사 앞에 와도 되고(Te puedo ayudar), 동사원형 끝에 붙여도 돼요(Puedo ayudarte). 뜻은 같아요. 무엇을 도울지는 con 뒤에 써요: con la mudanza(이사를).", "more": [["Puedo ayudarte con la mudanza.", "이사 도와줄 수 있어."], ["¿Necesitas ayuda?", "도움 필요해?"], ["Cuenta conmigo.", "언제든 나한테 말해. (나를 믿고 기대)"]], "reply": ["¡Qué amable! Sí, gracias.", "정말 친절하다! 응, 고마워."]},
            {"kind": "신앙", "situation": "소그룹 모임이 끝날 때 친구의 기도 제목을 물어봐요.", "es": "¿Cómo puedo orar por ti?", "ko": "무엇을 위해 기도해 줄까?", "parts": [["¿Cómo", "어떻게"], ["puedo orar", "기도할 수 있을까 (poder + orar)"], ["por ti", "너를 위해"]], "explain": "직역하면 “내가 너를 위해 어떻게 기도할 수 있을까?”로, 기도 제목을 묻는 가장 자연스러운 표현이에요. 윗사람이나 처음 만난 분께는 usted를 써서 “¿Cómo puedo orar por usted?”라고 해요.", "more": [["¿Tienes alguna petición de oración?", "기도 제목 있어?"], ["¿Cómo puedo orar por usted?", "어떻게 기도해 드릴까요? (존댓말)"], ["Gracias por orar por mí.", "나를 위해 기도해 줘서 고마워."]], "reply": ["Por favor, ora por mi familia.", "우리 가족을 위해 기도해 줘."]},
            {"kind": "신앙", "situation": "교회에서 친구를 처음 온 사람에게 소개해요.", "es": "Te presento a mi amigo Juan. Es muy buena persona.", "ko": "내 친구 후안을 소개할게. 정말 좋은 사람이야.", "parts": [["Te presento a", "너에게 ~를 소개할게"], ["mi amigo Juan", "내 친구 후안"], ["Es muy buena persona", "정말 좋은 사람이야"]], "explain": "소개할 때는 “Te presento a + 사람”을 써요. 존댓말은 “Le presento a…”예요. buena persona는 남녀 모두에게 써요. persona가 여성 명사라서 형용사도 buena예요.", "more": [["Mucho gusto.", "반가워요."], ["Bienvenido a nuestra iglesia.", "우리 교회에 온 걸 환영해요. (여성에게는 Bienvenida)"], ["¿Desde cuándo vienes a la iglesia?", "언제부터 교회 나왔어?"]], "reply": ["Mucho gusto. Yo me llamo Ana.", "반가워요. 저는 아나예요."]}
          ],
          write: {
            prompt: '나에게 힘이 되는 친구를 소개하고, 그 친구와 함께 할 수 있는 일을 써 보세요.',
            frame: 'Mi amigo ___ es muy leal. Podemos ___ juntos.',
            sample: 'Mi amigo Juan es muy leal. Podemos orar y comer juntos.',
            sampleKo: '내 친구 후안은 정말 의리 있어요. 우리는 함께 기도하고 밥도 먹을 수 있어요.'
          }
        },
        { id: 'b1_8', num: '1-8', title: '모든 일에는 때가 있다', refs: '전도서 3:1-4', link: 'https://www.biblegateway.com/passage/?search=Eclesiast%C3%A9s+3&version=NTV', ready: false },
        { id: 'b1_9', num: '1-9', title: '사랑할 때와 평화의 때', refs: '전도서 3:5-8', link: 'https://www.biblegateway.com/passage/?search=Eclesiast%C3%A9s+3&version=NTV', ready: false }
      ]
    },
    { id: 'u2', num: 2, title: '산상수훈', focus: '명령형', planned: 47, refs: '마태복음 5:1-16, 6:5-15, 6:25-34, 7:7-12, 7:24-27' },
    { id: 'u3', num: 3, title: '마가복음 장면들', focus: '점과거', planned: 56, refs: '마가복음 1:14-20, 2:1-12, 4:35-41, 5:21-43, 10:46-52' },
    { id: 'u4', num: 4, title: '누가복음의 비유와 만남', focus: '점과거와 선과거, 대화체', planned: 60, refs: '누가복음 10:25-37, 10:38-42, 15:1-10, 15:11-32, 19:1-10' },
    { id: 'u5', num: 5, title: '요한복음의 대화', focus: '질문하기, 대화 이어 가기', planned: 97, refs: '요한복음 2:1-11, 3:1-21, 4:7-26, 11:17-44, 21:1-17' },
    { id: 'u6', num: 6, title: '공동체와 서신', focus: '접속법', planned: 81, refs: '사도행전 2:42-47, 16:25-34 · 로마서 12:9-21 · 고린도전서 13 · 에베소서 4:25-32 · 빌립보서 4:4-13 · 골로새서 3:12-17 · 야고보서 1:19-27 · 요한일서 4:7-12' },
    { id: 'u7', num: 7, title: '절기 특집: 성탄과 부활', focus: '이야기 읽기', planned: 53, refs: '누가복음 2:1-20 · 마태복음 28:1-10 · 누가복음 24:13-35' },
    { id: 'u8', num: 8, title: '소망과 결단', focus: '미래형과 조건문', planned: 35, refs: '창세기 12:1-4 · 여호수아 1:9 · 룻기 1:6-18 · 시편 139:1-12 · 이사야 40:28-31 · 예레미야 29:11' }
  ]
};
