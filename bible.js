// Bible reading course data. The Spanish text is the NTV (Nueva Traducción Viviente). scripts/test-data.cjs checks that
// the app stays within Tyndale's quotation allowance (no more than 500 verses in the whole app, never a complete book, text unaltered).
// The English translations are this app's own study translations, not a published English Bible.
// explain: the app's own simple-Spanish explanation of each verse (not NTV text, so it does not count toward the 500-verse limit).
// Lessons with ready:false are planned entries whose text has not been added yet.
window.BIBLE = {
  credit: 'La Santa Biblia, Nueva Traducción Viviente, © Tyndale House Foundation, 2010. Todos los derechos reservados.',
  // Verb dictionary: infinitive → [meaning, present tense yo / tú / él·ella·usted / nosotros / ellos·ustedes]
  verbs: {
    "confiar": ["to trust", ["confío", "confías", "confía", "confiamos", "confían"]],
    "depender": ["to depend, to rely", ["dependo", "dependes", "depende", "dependemos", "dependen"]],
    "buscar": ["to look for, to seek", ["busco", "buscas", "busca", "buscamos", "buscan"]],
    "hacer": ["to do, to make", ["hago", "haces", "hace", "hacemos", "hacen"]],
    "mostrar": ["to show", ["muestro", "muestras", "muestra", "mostramos", "muestran"]],
    "tomar": ["to take, to choose, to drink", ["tomo", "tomas", "toma", "tomamos", "toman"]],
    "cuidar": ["to take care of, to guard", ["cuido", "cuidas", "cuida", "cuidamos", "cuidan"]],
    "determinar": ["to determine, to decide", ["determino", "determinas", "determina", "determinamos", "determinan"]],
    "agobiar": ["to weigh down, to overwhelm", ["agobio", "agobias", "agobia", "agobiamos", "agobian"]],
    "animar": ["to cheer up, to encourage", ["animo", "animas", "anima", "animamos", "animan"]],
    "desviar": ["to turn aside, to deflect", ["desvío", "desvías", "desvía", "desviamos", "desvían"]],
    "encender": ["to light, to switch on", ["enciendo", "enciendes", "enciende", "encendemos", "encienden"]],
    "poner": ["to put, to place", ["pongo", "pones", "pone", "ponemos", "ponen"]],
    "tener": ["to have", ["tengo", "tienes", "tiene", "tenemos", "tienen"]],
    "poder": ["can, to be able to", ["puedo", "puedes", "puede", "podemos", "pueden"]],
    "ser": ["to be", ["soy", "eres", "es", "somos", "son"]],
    "nacer": ["to be born", ["nazco", "naces", "nace", "nacemos", "nacen"]],
    "ayudar": ["to help", ["ayudo", "ayudas", "ayuda", "ayudamos", "ayudan"]],
    "dirigir": ["to lead, to guide", ["dirijo", "diriges", "dirige", "dirigimos", "dirigen"]],
    "abandonar": ["to abandon, to leave", ["abandono", "abandonas", "abandona", "abandonamos", "abandonan"]],
    "afilarse": ["to become sharp (afilar: to sharpen)", ["me afilo", "te afilas", "se afila", "nos afilamos", "se afilan"]]
  },
  units: [
    {
      id: 'u1', num: 1, title: 'Short psalms and proverbs', focus: 'Present tense and basic phrases', planned: 32,
      lessons: [
        { id: 'b1_1', num: '1-1', title: 'The Lord is my shepherd', refs: 'Psalm 23:1-3', link: 'https://www.biblegateway.com/passage/?search=Salmos+23&version=NTV', ready: false },
        { id: 'b1_2', num: '1-2', title: 'Even in the darkest valley', refs: 'Psalm 23:4-6', link: 'https://www.biblegateway.com/passage/?search=Salmos+23&version=NTV', ready: false },
        { id: 'b1_3', num: '1-3', title: 'Where does my help come from?', refs: 'Psalm 121:1-4', link: 'https://www.biblegateway.com/passage/?search=Salmos+121&version=NTV', ready: false },
        { id: 'b1_4', num: '1-4', title: 'The one who watches over me', refs: 'Psalm 121:5-8', link: 'https://www.biblegateway.com/passage/?search=Salmos+121&version=NTV', ready: false },
        {
          id: 'b1_5', num: '1-5', title: 'Trust with all your heart', refs: 'Proverbs 3:5-6, 4:23', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbios+3%3B+Proverbios+4&version=NTV',
          goal: 'I can say who I trust with confiar en.',
          verses: [
            { ref: 'Proverbios 3:5', es: 'Confía en el Señor con todo tu corazón; no dependas de tu propio entendimiento.', en: 'Trust in the Lord with all your heart; do not rely on your own understanding.',
              gloss: [["Confía", "trust", "confiar", "command · to tú"], ["en", "in (confiar en: to trust in)"], ["el", "the (masculine)"], ["Señor", "Lord"], ["con", "with"], ["todo", "all, whole"], ["tu", "your"], ["corazón", "heart"], ["no", "don't, not"], ["dependas", "rely, depend", "depender", "negative command · to tú"], ["de", "on (depender de: to depend on)"], ["propio", "own"], ["entendimiento", "understanding"]],
              explain: { es: 'Dios quiere tu confianza completa. Cuando no entiendes algo, puedes confiar en él.', en: 'God wants your complete trust. When you don’t understand something, you can trust him.',
                words: [["tu confianza", "your trust"], ["completa", "complete, whole"], ["cuando", "when"], ["no entiendes", "you don’t understand (entender)"], ["puedes confiar en él", "you can trust him"]] } },
            { ref: 'Proverbios 3:6', es: 'Busca su voluntad en todo lo que hagas, y él te mostrará cuál camino tomar.', en: 'Seek his will in everything you do, and he will show you which path to take.',
              gloss: [["Busca", "seek, look for", "buscar", "command · to tú"], ["su", "his"], ["voluntad", "will"], ["en", "in"], ["todo lo que", "everything that"], ["hagas", "(you) do", "hacer", "present subjunctive · tú (lo que hagas: whatever you do)"], ["y", "and"], ["él", "he"], ["te", "(to) you"], ["mostrará", "will show", "mostrar", "future · él"], ["cuál", "which"], ["camino", "path, way"], ["tomar", "to take", "tomar", "infinitive"]],
              explain: { es: 'En el trabajo, en la casa y con los amigos, pregunta a Dios qué quiere él. Dios te guía paso a paso.', en: 'At work, at home and with friends, ask God what he wants. God guides you step by step.',
                words: [["el trabajo", "work, job"], ["pregunta", "ask (command, preguntar)"], ["qué quiere él", "what he wants"], ["te guía", "guides you (guiar)"], ["paso a paso", "step by step"]] } },
            { ref: 'Proverbios 4:23', es: 'Sobre todas las cosas cuida tu corazón, porque este determina el rumbo de tu vida.', en: 'Above all else, guard your heart, because it determines the course of your life.',
              gloss: [["Sobre todas las cosas", "above all else"], ["cuida", "guard, take care of", "cuidar", "command · to tú"], ["tu", "your"], ["corazón", "heart"], ["porque", "because"], ["este", "this one (here: the heart)"], ["determina", "determines", "determinar", "present · él (it)"], ["el", "the (masculine)"], ["rumbo", "course, direction"], ["de", "of"], ["vida", "life"]],
              explain: { es: 'Lo que pensamos y sentimos cambia lo que hacemos. Por eso es importante cuidar el corazón.', en: 'What we think and feel changes what we do. That’s why it’s important to guard our heart.',
                words: [["lo que pensamos", "what we think"], ["sentimos", "we feel (sentir)"], ["cambia", "changes (cambiar)"], ["por eso", "that’s why"], ["importante", "important"]] } }
          ],
          words: [
            ['confiar en', 'to trust (in)'],
            ['el corazón', 'heart'],
            ['depender de', 'to depend on, to rely on'],
            ['la voluntad', 'will, wish'],
            ['el camino', 'path, way'],
            ['cuidar', 'to take care of, to guard']
          ],
          grammar: [
            {
              title: 'Verb + preposition pairs',
              point: 'Some verbs always travel with a set preposition. confiar goes with en, depender goes with de. They don’t always match English (pensar en is “think about”, soñar con is “dream of”), so learn them as one chunk, like “confiar en”.',
              rows: [
                ['confiar en alguien', 'to trust someone'],
                ['depender de algo', 'to depend on something'],
                ['pensar en alguien', 'to think about someone'],
                ['soñar con algo', 'to dream of something']
              ],
              examples: [
                ['Confío en mi mejor amigo.', 'I trust my best friend.'],
                ['Depende de ti.', 'It’s up to you.'],
                ['Pienso en mi familia.', 'I think about my family.']
              ],
              quiz: { q: 'Which sentence correctly says “I trust God”?', choices: ['Confío de Dios.', 'Confío en Dios.', 'Confío a Dios.'], answer: 1 }
            },
            {
              title: 'Commands to tú: “Do it!”',
              point: 'To tell a friend (tú) to do something, regular verbs use the same form as the present tense for él. -ar verbs end in -a, and -er/-ir verbs end in -e. Confía, Busca and cuida in this passage all follow this pattern.',
              rows: [
                ['confiar → Confía', 'trust'],
                ['buscar → Busca', 'look for, seek'],
                ['cuidar → Cuida', 'take care of, guard'],
                ['comer → Come', 'eat'],
                ['escribir → Escribe', 'write']
              ],
              examples: [
                ['Cuida tu salud.', 'Take care of your health.'],
                ['Come un poco más.', 'Eat a little more.'],
                ['Escribe tu nombre aquí.', 'Write your name here.']
              ],
              note: 'With strangers or older people (usted), the form changes: Confíe, Coma. Start with the tú forms for now.',
              quiz: { q: 'To tell a friend “Take good care of your mom”: ___ a tu mamá.', choices: ['Cuidar', 'Cuida', 'Cuidas'], answer: 1 }
            },
            {
              title: 'Negative commands: “Don’t …”',
              point: 'When you put no before a command, the ending vowels swap. -ar verbs end in -es, and -er/-ir verbs end in -as. no dependas (depender: to rely) in this passage has this form. The opposite of “Confía” is “no confíes”.',
              rows: [
                ['depender → no dependas', 'don’t rely'],
                ['confiar → no confíes', 'don’t trust'],
                ['hablar → no hables', 'don’t talk'],
                ['comer → no comas', 'don’t eat'],
                ['preocuparse → no te preocupes', 'don’t worry']
              ],
              examples: [
                ['No te preocupes.', 'Don’t worry.'],
                ['No hables tan rápido, por favor.', 'Please don’t talk so fast.'],
                ['No comas eso.', 'Don’t eat that.']
              ],
              quiz: { q: 'Which sentence correctly says “Don’t talk like that”?', choices: ['No habla así.', 'No hablas así.', 'No hables así.'], answer: 2 }
            },
            {
              title: 'My, your, his: mi / tu / su',
              point: 'Possessive words go before the noun. If the noun is plural, add -s (tus planes). su can mean “his, her, your (usted), their”, so context tells you which. su voluntad in this passage is “his (the Lord’s) will”. tu (your) has no accent mark; tú (you) does.',
              rows: [
                ['mi corazón / mis amigos', 'my heart / my friends'],
                ['tu vida / tus planes', 'your life / your plans'],
                ['su voluntad / sus pasos', 'his will / his steps'],
                ['nuestro camino / nuestra vida', 'our path / our life (masculine / feminine)']
              ],
              examples: [
                ['Mi casa es tu casa.', 'My home is your home. (Make yourself at home.)'],
                ['¿Cómo está tu familia?', 'How is your family?']
              ],
              quiz: { q: 'Which is correct for “your friends”?', choices: ['tu amigos', 'tus amigos', 'tú amigos'], answer: 1 }
            },
            {
              title: 'Future tense: infinitive + -á',
              point: 'For “will do”, keep the whole infinitive and add -é, -ás, -á, -emos, -án. The endings are the same for -ar, -er and -ir verbs. mostrará in this passage = mostrar + á (he will show). Pronouns meaning “to you, me, him”, like te just before it, go right before the conjugated verb.',
              rows: [
                ['yo mostraré', 'I will show'],
                ['tú mostrarás', 'you will show'],
                ['él / ella / usted mostrará', 'he / she / you (formal) will show'],
                ['nosotros mostraremos', 'we will show'],
                ['ellos / ustedes mostrarán', 'they / you all will show']
              ],
              examples: [
                ['Te llamaré mañana.', 'I’ll call you tomorrow.'],
                ['Él te ayudará.', 'He will help you.']
              ],
              quiz: { q: '“He will show you the way.” Él te ___ el camino.', choices: ['mostrar', 'mostrará', 'mostraré'], answer: 1 }
            },
            {
              title: 'todo lo que hagas: whatever you do',
              point: 'lo que means “what, the thing that”. todo lo que is “everything that”. When you talk about something not yet known (“whatever you do”), the verb after it takes the subjunctive form: haces (present) → hagas (subjunctive). It appears in both 3:6 and 16:3, so learn it as one chunk.',
              rows: [
                ['lo que haces', 'what you do (now)'],
                ['todo lo que hagas', 'everything you do, whatever you do'],
                ['lo que quieras', 'whatever you want'],
                ['lo que necesito', 'what I need']
              ],
              examples: [
                ['Haz lo que quieras.', 'Do whatever you want.'],
                ['Gracias por todo lo que haces.', 'Thank you for everything you do.']
              ],
              quiz: { q: 'What does “Haz lo que quieras.” mean?', choices: ['Do whatever you want.', 'I did what I wanted.', 'What do you want?'], answer: 0 }
            }
          ],
          talk: [
            {"kind": "Everyday", "situation": "Your friend is nervous before an important job interview. Cheer them on.", "es": "Confío en ti. Vas a hacerlo muy bien.", "en": "I believe in you. You’re going to do great.", "parts": [["Confío en ti", "I trust you (confiar en + ti)"], ["Vas a", "you’re going to (ir a)"], ["hacerlo", "to do it (hacer + lo)"], ["muy bien", "very well"]], "explain": "After a preposition like en, “you” becomes ti instead of tú, and “me” becomes mí instead of yo: confío en ti, confías en mí. “Vas a + infinitive” means “you’re going to …”, the near future, and it’s extremely common in conversation.", "more": [["¡Tú puedes!", "You can do it!"], ["¡Échale ganas!", "Give it your all! (a very common Mexican way to cheer someone on)"], ["Todo va a salir bien.", "Everything will turn out fine."]], "reply": ["Gracias, eso me ayuda mucho.", "Thanks, that really helps."]},
            {"kind": "Everyday", "situation": "Your friend isn’t sure whether to tell you what’s bothering them. Tell them they can trust you.", "es": "Puedes confiar en mí.", "en": "You can trust me.", "parts": [["Puedes", "you can (poder)"], ["confiar en", "to trust"], ["mí", "me (after a preposition, yo → mí)"]], "explain": "“Puedes + infinitive” means “you can …”, a way to give permission. mí with an accent (me) and mi without one (my) are different words: en mí (in me), mi amigo (my friend).", "more": [["Cuéntame, te escucho.", "Tell me, I’m listening."], ["No le voy a decir a nadie.", "I won’t tell anyone."], ["¿Confías en mí?", "Do you trust me?"]], "reply": ["Está bien, te voy a contar.", "Okay, I’ll tell you."]},
            {"kind": "Faith", "situation": "In your small group, you share how you’ve been doing lately.", "es": "Estoy aprendiendo a confiar en Dios cada día.", "en": "I’m learning to trust God every day.", "parts": [["Estoy aprendiendo", "I’m learning (estar + -ando/-iendo: progressive)"], ["a confiar", "to trust (aprender a + infinitive)"], ["en Dios", "in God"], ["cada día", "every day"]], "explain": "estar + the -ando/-iendo form of a verb means “to be doing something right now”, like English -ing. aprender (to learn) takes a before the next verb: aprender a nadar (to learn to swim).", "more": [["Últimamente estoy un poco preocupado.", "Lately I’ve been a little worried. (a woman says preocupada)"], ["Quiero confiar más en Dios.", "I want to trust God more."], ["Este versículo me ayudó mucho.", "This verse helped me a lot."]], "reply": ["Gracias por compartir.", "Thank you for sharing."]},
            {"kind": "Faith", "situation": "A friend from church is facing a big decision, like changing jobs.", "es": "Vamos a orar juntos por tu decisión.", "en": "Let’s pray together about your decision.", "parts": [["Vamos a", "let’s, we’re going to (ir a)"], ["orar", "to pray"], ["juntos", "together (juntas if everyone is female)"], ["por tu decisión", "for your decision"]], "explain": "“Vamos a + infinitive” is a suggestion: “let’s …”. orar por means “to pray for”; put a person or a situation after por: orar por ti, orar por tu familia.", "more": [["Dios está contigo.", "God is with you."], ["Voy a orar por ti.", "I’ll pray for you."], ["¿Quieres que oremos ahora?", "Do you want us to pray now?"]], "reply": ["Sí, por favor. Gracias.", "Yes, please. Thank you."]}
          ],
          write: {
            prompt: 'In one sentence, introduce someone you trust and rely on.',
            frame: 'Confío en ___ porque ___.',
            sample: 'Confío en mi mamá porque siempre me escucha.',
            sampleEn: 'I trust my mom because she always listens to me.'
          }
        },
        {
          id: 'b1_6', num: '1-6', title: 'The power of a single word', refs: 'Proverbs 12:25, 15:1, 16:3', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbios+12%3B+Proverbios+15%3B+Proverbios+16&version=NTV',
          goal: 'I can say “it does …” with -ar verbs and offer a word of encouragement.',
          verses: [
            { ref: 'Proverbios 12:25', es: 'La preocupación agobia a la persona; una palabra de aliento la anima.', en: 'Worry weighs a person down; an encouraging word cheers them up.',
              gloss: [["La", "the (feminine)"], ["preocupación", "worry"], ["agobia", "weighs down", "agobiar", "present · ella (it)"], ["a", "(personal a before a person as object)"], ["persona", "person"], ["una", "a, one (feminine)"], ["palabra", "word"], ["de", "of"], ["aliento", "encouragement"], ["la", "her, them (object pronoun for la persona)"], ["anima", "cheers up", "animar", "present · ella (it)"]],
              explain: { es: 'Todos tenemos días difíciles. Unas palabras buenas pueden cambiar el día de otra persona.', en: 'We all have hard days. A few kind words can change someone else’s day.',
                words: [["todos tenemos", "we all have"], ["días difíciles", "hard days"], ["unas palabras buenas", "a few kind words"], ["pueden cambiar", "can change"], ["otra persona", "another person"]] } },
            { ref: 'Proverbios 15:1', es: 'La respuesta apacible desvía el enojo, pero las palabras ásperas encienden los ánimos.', en: 'A gentle answer turns away anger, but harsh words stir up tempers.',
              gloss: [["La", "the (feminine)"], ["respuesta", "answer"], ["apacible", "gentle"], ["desvía", "turns away", "desviar", "present · ella (it)"], ["el", "the (masculine)"], ["enojo", "anger"], ["pero", "but"], ["las", "the (feminine plural)"], ["palabras", "words"], ["ásperas", "harsh"], ["encienden", "light up, stir up", "encender", "present · ellas (they)"], ["los", "the (masculine plural)"], ["ánimos", "feelings, tempers"]],
              explain: { es: 'Si alguien está enojado, una respuesta tranquila ayuda. Gritar no ayuda; solo hace más grande el problema.', en: 'If someone is angry, a calm answer helps. Shouting doesn’t help; it only makes the problem bigger.',
                words: [["si alguien", "if someone"], ["enojado", "angry"], ["tranquila", "calm"], ["gritar", "to shout"], ["más grande", "bigger"]] } },
            { ref: 'Proverbios 16:3', es: 'Pon todo lo que hagas en manos del Señor, y tus planes tendrán éxito.', en: 'Put everything you do in the Lord’s hands, and your plans will succeed.',
              gloss: [["Pon", "put", "poner", "command · to tú (irregular)"], ["todo lo que", "everything that"], ["hagas", "(you) do", "hacer", "present subjunctive · tú (lo que hagas: whatever you do)"], ["en", "in"], ["manos", "hands (plural of mano)"], ["del", "of the (de + el)"], ["Señor", "Lord"], ["y", "and"], ["tus", "your (plural)"], ["planes", "plans"], ["tendrán", "will have", "tener", "future · ellos (they)"], ["éxito", "success (tener éxito: to succeed)"]],
              explain: { es: 'Antes de empezar algo, ora y habla con Dios de tus planes. Él te acompaña en todo.', en: 'Before you start something, pray and talk to God about your plans. He is with you in everything.',
                words: [["antes de empezar", "before starting"], ["ora", "pray (command, orar)"], ["habla con Dios de", "talk to God about"], ["te acompaña", "goes with you (acompañar)"], ["en todo", "in everything"]] } }
          ],
          words: [
            ['la preocupación', 'worry'],
            ['la palabra', 'word'],
            ['el aliento', 'encouragement, breath'],
            ['la respuesta', 'answer'],
            ['el enojo', 'anger'],
            ['el éxito', 'success (not “exit”)']
          ],
          grammar: [
            {
              title: 'Present tense, third person: -ar verbs end in -a / -an',
              point: 'To say “it does …” with an -ar verb, drop the -ar and add -a. If the subject is plural, add -an. agobia (agobiar), anima (animar) and desvía (desviar) in this passage all follow this rule. The accent on the í in desvía tells you to stress that syllable.',
              rows: [
                ['agobiar → agobia', 'to weigh down → (it) weighs down'],
                ['animar → anima', 'to cheer up → (it) cheers up'],
                ['desviar → desvía', 'to turn aside → (it) turns aside'],
                ['hablar → hablan', 'to speak → (they) speak']
              ],
              examples: [
                ['Mi trabajo me agobia un poco.', 'My job is wearing me down a bit.'],
                ['Tu mensaje me anima mucho.', 'Your message really encourages me.']
              ],
              note: '-er verbs end in -e / -en: encender → enciende / encienden.',
              quiz: { q: '“Music cheers me up.” La música me ___.', choices: ['animar', 'anima', 'animan'], answer: 1 }
            },
            {
              title: 'Stem-changing verbs: e → ie',
              point: 'In encender (to light), the stressed e changes to ie: enciendo, enciende, encienden. Only the nosotros (we) form keeps the e (encendemos). querer (to want), pensar (to think) and empezar (to begin) belong to the same group, and you’ll meet them all the time.',
              rows: [
                ['encender → encienden', '(they) light up'],
                ['querer → quiero', 'I want'],
                ['pensar → piensas', 'you think'],
                ['empezar → empieza', '(it) begins'],
                ['querer → queremos', 'we want (no change)']
              ],
              examples: [
                ['Quiero un café, por favor.', 'I’d like a coffee, please.'],
                ['¿Qué piensas?', 'What do you think?'],
                ['La clase empieza a las nueve.', 'Class starts at nine.']
              ],
              quiz: { q: '“I want coffee.” Yo ___ café.', choices: ['quero', 'quiero', 'queremos'], answer: 1 }
            },
            {
              title: 'The personal a, and lo / la',
              point: 'When the object of a verb is a person, put a in front of it (agobia a la persona). This a isn’t translated. To refer back to someone or something already mentioned, put lo (masculine) or la (feminine) right before the conjugated verb. la anima in this passage means “cheers her (la persona) up”.',
              rows: [
                ['Veo a María.', 'I see María. (person → a)'],
                ['Veo la casa.', 'I see the house. (thing → no a)'],
                ['La veo.', 'I see her / it.'],
                ['Lo conozco.', 'I know him.']
              ],
              examples: [
                ['Llamo a mi mamá todos los días.', 'I call my mom every day.'],
                ['¿Conoces a Juan? —Sí, lo conozco.', 'Do you know Juan? —Yes, I know him.']
              ],
              quiz: { q: 'Which sentence correctly says “I help my friend”?', choices: ['Ayudo mi amigo.', 'Ayudo a mi amigo.', 'Ayudo de mi amigo.'], answer: 1 }
            },
            {
              title: 'Adjectives go after the noun and agree with it',
              point: 'Adjectives usually come after the noun, and they change to match a feminine or plural noun: las palabras (feminine plural) → ásperas. Adjectives ending in -e (apacible) or a consonant (leal) are the same for masculine and feminine; just add -s / -es for the plural.',
              rows: [
                ['la palabra áspera', 'a harsh word'],
                ['las palabras ásperas', 'harsh words'],
                ['la respuesta apacible', 'a gentle answer'],
                ['los amigos leales', 'loyal friends']
              ],
              examples: [
                ['Tengo una amiga muy buena.', 'I have a really good friend.'],
                ['Son palabras bonitas.', 'Those are lovely words.']
              ],
              quiz: { q: 'Which is correct for “harsh words”?', choices: ['las palabras áspero', 'las palabras ásperas', 'las ásperas palabra'], answer: 1 }
            },
            {
              title: '“Do this, and that will happen”: command + y + future',
              point: 'Proverbs uses this pattern a lot. 16:3 “Pon …, y tus planes tendrán éxito” (put …, and your plans will succeed), and 3:6 “Busca …, y él te mostrará” work the same way. Pon is the irregular command of poner, and tendrán is the irregular future of tener (tendr- + án).',
              rows: [
                ['poner → Pon', 'put (irregular command)'],
                ['hacer → Haz', 'do (irregular command)'],
                ['tener → Ten', 'have (irregular command)'],
                ['tener → tendrán', '(they) will have (irregular future)'],
                ['hacer → harás', 'you will do (irregular future)']
              ],
              examples: [
                ['Estudia un poco cada día, y hablarás bien.', 'Study a little every day, and you’ll speak well.'],
                ['Pon la mesa, por favor.', 'Please set the table.']
              ],
              note: 'del = de + el (en manos del Señor: in the Lord’s hands). a + el also shortens to al (Voy al parque).',
              quiz: { q: 'Which sentence means “Rest, and you’ll feel better”?', choices: ['Descansa, y te sentirás mejor.', 'Descansas, y te sientes mejor.', 'Descansar, y sentir mejor.'], answer: 0 }
            }
          ],
          talk: [
            {"kind": "Everyday", "situation": "A coworker has had a rough day. Give them a word of encouragement.", "es": "Ánimo, mañana va a ser un mejor día.", "en": "Hang in there, tomorrow will be a better day.", "parts": [["Ánimo", "cheer up (ánimo: spirit, energy)"], ["mañana", "tomorrow"], ["va a ser", "is going to be (ir a + ser)"], ["un mejor día", "a better day"]], "explain": "Ánimo is a noun meaning “spirit” or “energy”, but on its own it means “Hang in there!” mejor (better) usually goes before the noun: un mejor día. In Mexico you’ll also hear “¡Échale ganas!” a lot.", "more": [["¿Estás bien? Te veo cansado.", "Are you okay? You look tired. (cansada for a woman)"], ["Fue un día difícil, ¿verdad?", "It was a hard day, wasn’t it?"], ["Si necesitas algo, aquí estoy.", "If you need anything, I’m here."]], "reply": ["Gracias, lo necesitaba.", "Thanks, I needed that."]},
            {"kind": "Everyday", "situation": "Your friend misunderstood something and got upset. Start the conversation gently.", "es": "Perdón, no quise molestarte. ¿Podemos hablar?", "en": "Sorry, I didn’t mean to upset you. Can we talk?", "parts": [["Perdón", "sorry"], ["no quise", "I didn’t mean to (past tense of querer)"], ["molestarte", "to upset you (molestar + te)"], ["¿Podemos hablar?", "Can we talk?"]], "explain": "“no quise + infinitive” is a way to apologize: “I didn’t mean to …”. It’s a past tense form, but just learn it as a whole phrase for now. Pronouns like te (you) can attach to the end of an infinitive: molestar + te → molestarte.", "more": [["Lo siento mucho.", "I’m really sorry."], ["Tienes razón.", "You’re right."], ["Entiendo cómo te sientes.", "I understand how you feel."]], "reply": ["Está bien, hablemos.", "Okay, let’s talk."]},
            {"kind": "Faith", "situation": "A friend from church is starting a new job. Tell them you’ll pray for them.", "es": "Voy a orar por tu nuevo trabajo.", "en": "I’m going to pray for your new job.", "parts": [["Voy a", "I’m going to (ir a)"], ["orar por", "to pray for"], ["tu nuevo trabajo", "your new job"]], "explain": "“Voy a + infinitive” is perfect for a promise: “I’ll …”. Protestants mostly say orar, while rezar is used more by Catholics, especially for reciting set prayers.", "more": [["¡Felicidades por tu nuevo trabajo!", "Congratulations on your new job!"], ["Que Dios te bendiga.", "God bless you."], ["Estoy orando por ti.", "I’m praying for you."]], "reply": ["¡Muchas gracias! Lo aprecio mucho.", "Thank you so much! I really appreciate it."]},
            {"kind": "Faith", "situation": "In your small group, you share your plans for the new year and say you’ll entrust them to God.", "es": "Quiero poner mis planes en manos de Dios.", "en": "I want to put my plans in God’s hands.", "parts": [["Quiero", "I want (querer)"], ["poner", "to put"], ["mis planes", "my plans"], ["en manos de Dios", "in God’s hands"]], "explain": "“Quiero + infinitive” means “I want to …”. “poner algo en manos de alguien” (to put something in someone’s hands) means to entrust it to them, and it’s used in everyday life too: Lo dejo en tus manos (I’ll leave it in your hands).", "more": [["Lo dejo en tus manos.", "I’ll leave it in your hands."], ["Este año quiero leer la Biblia cada día.", "This year I want to read the Bible every day."], ["¿Cuáles son tus planes para este año?", "What are your plans for this year?"]], "reply": ["Amén. Vamos a orar por eso.", "Amen. Let’s pray for that."]}
          ],
          write: {
            prompt: 'Write a word of encouragement you’d like to give someone.',
            frame: 'Para mi ___: ¡___!',
            sample: 'Para mi hermano: ¡Ánimo! Tú puedes.',
            sampleEn: 'To my brother: Hang in there! You can do it.'
          }
        },
        {
          id: 'b1_7', num: '1-7', title: 'Plans and friends', refs: 'Proverbs 16:9, 17:17, 22:6, 27:17', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbios+16%3B+Proverbios+17%3B+Proverbios+22%3B+Proverbios+27&version=NTV',
          goal: 'I can say “I can …” and ask “May I …?” with poder + infinitive.',
          verses: [
            { ref: 'Proverbios 16:9', es: 'Podemos hacer nuestros planes, pero el Señor determina nuestros pasos.', en: 'We can make our plans, but the Lord determines our steps.',
              gloss: [["Podemos", "(we) can", "poder", "present · nosotros (we)"], ["hacer", "to make, to do", "hacer", "infinitive (hacer planes: to make plans)"], ["nuestros", "our"], ["planes", "plans"], ["pero", "but"], ["el", "the (masculine)"], ["Señor", "Lord"], ["determina", "determines", "determinar", "present · él (he)"], ["pasos", "steps"]],
              explain: { es: 'Está bien hacer planes. Pero Dios ve más que nosotros, y él guía nuestro camino.', en: 'It’s good to make plans. But God sees more than we do, and he guides our path.',
                words: [["está bien", "it’s good, it’s fine"], ["ve", "sees (ver)"], ["más que nosotros", "more than we do"], ["guía", "guides (guiar)"], ["nuestro camino", "our path"]] } },
            { ref: 'Proverbios 17:17', es: 'Un amigo es siempre leal, y un hermano nace para ayudar en tiempo de necesidad.', en: 'A friend is always loyal, and a brother is born to help in a time of need.',
              gloss: [["Un", "a (masculine)"], ["amigo", "friend"], ["es", "is", "ser", "present · él (he)"], ["siempre", "always"], ["leal", "loyal"], ["y", "and"], ["hermano", "brother"], ["nace", "is born", "nacer", "present · él (he)"], ["para", "in order to"], ["ayudar", "to help", "ayudar", "infinitive"], ["en", "in"], ["tiempo", "time"], ["de", "of"], ["necesidad", "need, hardship"]],
              explain: { es: 'Un buen amigo no se va en los momentos difíciles. Se queda contigo y te ayuda.', en: 'A good friend doesn’t leave in hard times. They stay with you and help you.',
                words: [["no se va", "doesn’t leave (irse)"], ["los momentos difíciles", "hard times"], ["se queda", "stays (quedarse)"], ["contigo", "with you"], ["te ayuda", "helps you"]] } },
            { ref: 'Proverbios 22:6', es: 'Dirige a tus hijos por el camino correcto, y cuando sean mayores, no lo abandonarán.', en: 'Direct your children onto the right path, and when they are older, they will not leave it.',
              gloss: [["Dirige", "direct, lead", "dirigir", "command · to tú"], ["a", "(personal a before a person as object)"], ["tus", "your (plural)"], ["hijos", "children"], ["por", "along, by"], ["el", "the (masculine)"], ["camino", "path"], ["correcto", "right, correct"], ["y", "and"], ["cuando", "when"], ["sean", "(they) are", "ser", "present subjunctive · ellos (the future, after cuando)"], ["mayores", "older, grown up"], ["no", "not"], ["lo", "it (the path)"], ["abandonarán", "will leave, will abandon", "abandonar", "future · ellos (they)"]],
              explain: { es: 'Los niños aprenden mucho de sus padres. Lo que aprenden de pequeños, lo recuerdan toda la vida.', en: 'Children learn a lot from their parents. What they learn when they’re little, they remember all their lives.',
                words: [["los niños", "children"], ["sus padres", "their parents"], ["de pequeños", "when they’re little"], ["recuerdan", "they remember (recordar)"], ["toda la vida", "all their lives"]] } },
            { ref: 'Proverbios 27:17', es: 'Como el hierro se afila con hierro, así un amigo se afila con su amigo.', en: 'As iron sharpens iron, so a friend sharpens a friend.',
              gloss: [["Como", "as, like"], ["el", "the (masculine)"], ["hierro", "iron"], ["se afila", "gets sharpened", "afilarse", "present · él (it) · reflexive verb"], ["con", "with"], ["así", "so, in the same way"], ["un", "a (masculine)"], ["amigo", "friend"], ["su", "his, their"]],
              explain: { es: 'Un cuchillo se afila con otro metal. Así también, los buenos amigos nos ayudan a ser mejores.', en: 'A knife is sharpened with another piece of metal. In the same way, good friends help us become better.',
                words: [["un cuchillo", "a knife"], ["otro metal", "another metal"], ["así también", "in the same way"], ["nos ayudan a ser", "help us (to) be"], ["mejores", "better"]] } }
          ],
          words: [
            ['poder', 'can, to be able to'],
            ['el paso', 'step'],
            ['leal', 'loyal'],
            ['ayudar', 'to help'],
            ['la necesidad', 'need, hardship'],
            ['el hierro', 'iron']
          ],
          grammar: [
            {
              title: 'poder + infinitive: can',
              point: 'Put an infinitive after poder for “can …”; as a question it means “Can I …? / May I …?”. poder is irregular (o changes to ue), but the nosotros (we) form doesn’t change: podemos.',
              rows: [
                ['yo puedo', 'I can'],
                ['tú puedes', 'you can'],
                ['él / ella / usted puede', 'he / she / you (formal) can'],
                ['nosotros podemos', 'we can'],
                ['ellos / ustedes pueden', 'they / you all can']
              ],
              examples: [
                ['¿Puedo sentarme aquí?', 'May I sit here?'],
                ['¿Puedes ayudarme?', 'Can you help me?'],
                ['Podemos hablar mañana.', 'We can talk tomorrow.']
              ],
              quiz: { q: 'Which sentence correctly says “Can you help me?”', choices: ['¿Puedes ayudarme?', '¿Puedo ayudarme?', '¿Podemos ayudas?'], answer: 0 }
            },
            {
              title: 'ser: to be (identity and character)',
              point: 'Use ser to say who or what someone is, or what they’re like. As in 17:17 “Un amigo es siempre leal” (a friend is always loyal), it’s used for qualities that don’t change easily. It’s completely irregular, so learn the forms as a set. Words like siempre (always) usually come right after the verb.',
              rows: [
                ['yo soy', 'I am'],
                ['tú eres', 'you are'],
                ['él / ella / usted es', 'he / she / you (formal) is'],
                ['nosotros somos', 'we are'],
                ['ellos / ustedes son', 'they / you all are']
              ],
              examples: [
                ['Soy estadounidense.', 'I’m American.'],
                ['Mi hermano es muy alto.', 'My brother is very tall.'],
                ['¿Eres estudiante?', 'Are you a student?']
              ],
              note: 'For temporary states like moods or locations, use estar: Estoy cansado (I’m tired), Estoy en casa (I’m at home).',
              quiz: { q: '“We are friends.” Nosotros ___ amigos.', choices: ['son', 'somos', 'es'], answer: 1 }
            },
            {
              title: 'para + infinitive: in order to',
              point: 'To give a purpose, put the infinitive right after para. 17:17 “nace para ayudar” (is born to help). Before a person it means “for” (para ti), and before a time it means “by” (para mañana).',
              rows: [
                ['para ayudar', 'to help, in order to help'],
                ['para aprender español', 'to learn Spanish'],
                ['para ti', 'for you'],
                ['para mañana', 'by tomorrow']
              ],
              examples: [
                ['Estudio para hablar con mis amigos.', 'I study so I can talk with my friends.'],
                ['Este regalo es para ti.', 'This gift is for you.']
              ],
              quiz: { q: '“I’m here to learn.” Estoy aquí ___ aprender.', choices: ['para', 'de', 'en'], answer: 0 }
            },
            {
              title: 'Reflexive verbs with se: oneself, to get / become',
              point: 'Verbs with -se on the end of the infinitive (afilarse, llamarse, levantarse) describe an action that comes back to the subject. When you conjugate them, se changes to match the subject (me / te / se / nos / se) and goes before the verb. 27:17 “el hierro se afila” (iron gets sharpened). With a plural subject, it can also mean “each other”.',
              rows: [
                ['yo me levanto', 'I get up'],
                ['tú te llamas', 'you are called (your name is …)'],
                ['él se afila', 'it gets sharpened'],
                ['nosotros nos vemos', 'we see each other (we meet)'],
                ['ellos se ayudan', 'they help each other']
              ],
              examples: [
                ['¿Cómo te llamas?', 'What’s your name?'],
                ['Me levanto a las siete.', 'I get up at seven.'],
                ['¡Nos vemos mañana!', 'See you tomorrow!']
              ],
              note: '“Como A, así B” in 27:17 is a comparison frame: “As A, so B”.',
              quiz: { q: '“My name is Minsu.” Yo ___ llamo Minsu.', choices: ['se', 'te', 'me'], answer: 2 }
            },
            {
              title: 'cuando + something that hasn’t happened yet: subjunctive',
              point: 'When cuando (when) describes a habit or a fact, use the present tense. When it refers to a future that hasn’t happened yet, the verb takes the subjunctive form. In 22:6 “cuando sean mayores” (when they are older), sean is the subjunctive of ser. The following no lo abandonarán is future tense (abandonar + án), and lo means “it (the path)”.',
              rows: [
                ['Cuando tengo tiempo, leo.', 'When I have time, I read. — habit: present'],
                ['Cuando tenga tiempo, leeré.', 'When I have time, I’ll read. — future: subjunctive'],
                ['cuando sean mayores', 'when they are older (future)'],
                ['cuando llegues', 'when you arrive']
              ],
              examples: [
                ['Llámame cuando llegues.', 'Call me when you arrive.'],
                ['Cuando sea mayor, quiero vivir en España.', 'When I’m older, I want to live in Spain.']
              ],
              note: 'Dirige (direct) in 22:6 is the tú command from 1-5, and the a in a tus hijos is the personal a from 1-6.',
              quiz: { q: 'Which sentence correctly says “Call me when you arrive”?', choices: ['Llámame cuando llegas.', 'Llámame cuando llegues.', 'Llámame cuando llegar.'], answer: 1 }
            }
          ],
          talk: [
            {"kind": "Everyday", "situation": "Ask a friend if you can meet up this weekend.", "es": "¿Podemos vernos este fin de semana?", "en": "Can we get together this weekend?", "parts": [["¿Podemos", "can we (poder)"], ["vernos", "to see each other (ver + nos)"], ["este fin de semana", "this weekend"]], "explain": "vernos is ver (to see) plus nos (us, each other), meaning “to meet up”. You’ll use it all the time to make plans. Just swap the time: mañana (tomorrow), el sábado (on Saturday).", "more": [["¿Qué tal el sábado?", "How about Saturday?"], ["¿A qué hora te queda bien?", "What time works for you?"], ["¿Nos vemos en el café?", "Shall we meet at the café?"]], "reply": ["¡Claro! ¿A qué hora?", "Sure! What time?"]},
            {"kind": "Everyday", "situation": "Offer to help a friend who is moving.", "es": "¿Te puedo ayudar con algo?", "en": "Can I help you with anything?", "parts": [["Te", "you"], ["puedo ayudar", "I can help (poder + ayudar)"], ["con algo", "with something (ayudar con: to help with)"]], "explain": "te (you) can go before the conjugated verb (Te puedo ayudar) or attach to the end of the infinitive (Puedo ayudarte). Both mean the same thing. Say what you’ll help with after con: con la mudanza (with the move).", "more": [["Puedo ayudarte con la mudanza.", "I can help you with the move."], ["¿Necesitas ayuda?", "Do you need help?"], ["Cuenta conmigo.", "Count on me."]], "reply": ["¡Qué amable! Sí, gracias.", "That’s so kind! Yes, thanks."]},
            {"kind": "Faith", "situation": "At the end of small group, ask a friend for their prayer request.", "es": "¿Cómo puedo orar por ti?", "en": "How can I pray for you?", "parts": [["¿Cómo", "how"], ["puedo orar", "can I pray (poder + orar)"], ["por ti", "for you"]], "explain": "This is the most natural way to ask for someone’s prayer request, just like in English. With someone older or someone you’ve just met, use usted: “¿Cómo puedo orar por usted?”", "more": [["¿Tienes alguna petición de oración?", "Do you have a prayer request?"], ["¿Cómo puedo orar por usted?", "How can I pray for you? (formal)"], ["Gracias por orar por mí.", "Thank you for praying for me."]], "reply": ["Por favor, ora por mi familia.", "Please pray for my family."]},
            {"kind": "Faith", "situation": "At church, introduce your friend to someone who is visiting for the first time.", "es": "Te presento a mi amigo Juan. Es muy buena persona.", "en": "This is my friend Juan. He’s a really good person.", "parts": [["Te presento a", "let me introduce you to"], ["mi amigo Juan", "my friend Juan"], ["Es muy buena persona", "he’s a really good person"]], "explain": "To introduce someone, say “Te presento a + person”. The formal version is “Le presento a…”. buena persona works for both men and women: persona is a feminine noun, so the adjective is always buena.", "more": [["Mucho gusto.", "Nice to meet you."], ["Bienvenido a nuestra iglesia.", "Welcome to our church. (Bienvenida to a woman)"], ["¿Desde cuándo vienes a la iglesia?", "How long have you been coming to church?"]], "reply": ["Mucho gusto. Yo me llamo Ana.", "Nice to meet you. My name is Ana."]}
          ],
          write: {
            prompt: 'Introduce a friend who supports you, and write something you can do together.',
            frame: 'Mi amigo ___ es muy leal. Podemos ___ juntos.',
            sample: 'Mi amigo Juan es muy leal. Podemos orar y comer juntos.',
            sampleEn: 'My friend Juan is very loyal. We can pray and eat together.'
          }
        },
        { id: 'b1_8', num: '1-8', title: 'A time for everything', refs: 'Ecclesiastes 3:1-4', link: 'https://www.biblegateway.com/passage/?search=Eclesiast%C3%A9s+3&version=NTV', ready: false },
        { id: 'b1_9', num: '1-9', title: 'A time to love, a time for peace', refs: 'Ecclesiastes 3:5-8', link: 'https://www.biblegateway.com/passage/?search=Eclesiast%C3%A9s+3&version=NTV', ready: false }
      ]
    },
    { id: 'u2', num: 2, title: 'The Sermon on the Mount', focus: 'Commands', planned: 47, refs: 'Matthew 5:1-16, 6:5-15, 6:25-34, 7:7-12, 7:24-27' },
    { id: 'u3', num: 3, title: 'Scenes from Mark', focus: 'Preterite (simple past)', planned: 56, refs: 'Mark 1:14-20, 2:1-12, 4:35-41, 5:21-43, 10:46-52' },
    { id: 'u4', num: 4, title: 'Parables and encounters in Luke', focus: 'Preterite vs. imperfect, dialogue', planned: 60, refs: 'Luke 10:25-37, 10:38-42, 15:1-10, 15:11-32, 19:1-10' },
    { id: 'u5', num: 5, title: 'Conversations in John', focus: 'Asking questions, keeping a conversation going', planned: 97, refs: 'John 2:1-11, 3:1-21, 4:7-26, 11:17-44, 21:1-17' },
    { id: 'u6', num: 6, title: 'Community and letters', focus: 'Subjunctive', planned: 81, refs: 'Acts 2:42-47, 16:25-34 · Romans 12:9-21 · 1 Corinthians 13 · Ephesians 4:25-32 · Philippians 4:4-13 · Colossians 3:12-17 · James 1:19-27 · 1 John 4:7-12' },
    { id: 'u7', num: 7, title: 'Seasonal special: Christmas and Easter', focus: 'Reading a story', planned: 53, refs: 'Luke 2:1-20 · Matthew 28:1-10 · Luke 24:13-35' },
    { id: 'u8', num: 8, title: 'Hope and commitment', focus: 'Future tense and conditionals', planned: 35, refs: 'Genesis 12:1-4 · Joshua 1:9 · Ruth 1:6-18 · Psalm 139:1-12 · Isaiah 40:28-31 · Jeremiah 29:11' }
  ]
};
