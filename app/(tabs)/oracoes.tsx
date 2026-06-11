import { useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

const categorias = [
  {
    id: 'coracao',
    titulo: 'Orações ao Coração de Jesus',
    icon: 'heart',
    oracoes: [
      {
        id: 'consagracao',
        titulo: 'Ato de Consagração',
        texto:`
Sagrado Coração de Jesus, que manifestastes a Santa Margarida Maria o desejo de reinar sobre as famílias cristãs, queremos, hoje em diante, viver da vossa vida.
Queremos que floresçam entre nós as virtudes que prometestes.
Queremos afastar de nós o espírito mundano, que vós reprovastes.
Dignai-vos, Coração divino, presidir os nossos encontros, abençoar as nossas atividades espirituais e temporais, afastar de nós as angústias, santificar as nossas alegrias e aliviar as nossas dores.
E, quando chegar a hora da morte de um de nós, que todos estejamos confiantes em vosso Coração.
Nós nos consolaremos com a lembrança de que chegará um dia, em que toda a família, reunida no céu, possa cantar para sempre as vossas maravilhas.
Amém.
`,
      },
      {
        id: 'reparacao',
        titulo: 'Ato de Reparação',
        texto: `

Dulcíssimo Jesus, cuja infinita caridade para com os homens é por eles tão ingratamente correspondida com esquecimentos, friezas e desprezos, eis-nos aqui prostrados na Vossa presença, para Vos desagravarmos, com especiais homenagens, da insensibilidade tão insensata e das nefandas injúrias com que é de toda parte alvejado o Vosso amorosíssimo Coração.
Reconhecendo, porém, com a mais profunda dor, que também nós mais de uma vez cometemos as mesmas indignidades, para nós, em primeiro lugar, imploramos a Vossa misericórdia, prontos a expiar não só as próprias culpas, senão também as daqueles que, errando longe do caminho da salvação, ou se obstinam na sua infidelidade, não Vos querendo como pastor e guia, ou, conculcando as promessas do batismo, sacudiram o suavíssimo jugo da Vossa santa lei.
De todos estes tão deploráveis crimes, Senhor, queremos nós hoje desagravar-Vos, mais particularmente da licença dos costumes e imodéstia do vestido, de tantos laços de corrupção armados à inocência, da violação dos dias santificados, das execrandas blasfêmias contra Vós e Vossos Santos, dos insultos ao Vosso Vigário e a todo o Vosso clero, do desprezo e das horrendas e sacrílegas profanações do Sacramento do divino amor e, enfim, dos atentados e rebeldias das nações contra os direitos e o Magistério da Vossa Igreja.
Oh! Se pudéssemos lavar com o próprio sangue tantas iniquidades!
Entretanto, para reparar a honra divina ultrajada, Vos oferecemos, juntamente com os merecimentos da Virgem Mãe, de todos os santos e almas piedosas, aquela infinita satisfação, que Vós oferecestes ao eterno Pai sobre a Cruz, e que não cessais de renovar todos os dias sobre nossos altares.
Ajudai-nos, Senhor, com o auxílio da Vossa graça, para que possamos, como é nosso firme propósito, com a vivência da fé, com a pureza dos costumes, com a fiel observância da lei e da caridade evangélicas, reparar todos os pecados cometidos por nós e por nosso próximo, impedir, por todos os meios, novas injúrias à Vossa divina Majestade e atrair ao Vosso serviço o maior número de almas possível.
Recebei, ó benigníssimo Jesus, pelas mãos de Maria Santíssima Reparadora, a espontânea homenagem deste nosso desagravo, e concedei-nos a grande graça de perseverarmos constantes, até à morte, no fiel cumprimento de nossos deveres e no Vosso santo serviço, para que possamos chegar todos à pátria bem-aventurada, onde Vós com o Pai e o Espírito Santo viveis e reinais por todos os séculos dos séculos.

Oração Final
Ó Deus, que no Coração do Vosso Filho, ferido por nossos pecados, dignais-Vos prodigalizar-nos os infinitos tesouros do amor, nós Vos rogamos que, rendendo-Lhe o preito de nossa devoção e piedade, também cumpramos dignamente para com Ele o dever de reparação.
Amém.

`

      },
      
      {
        id: 'manso-humilde',
        titulo: 'Jesus, Manso e Humilde',
        texto: 'Jesus, manso e humilde de coração, fazei o nosso coração semelhante ao Vosso',
      },
    ],
  },

  {
    id: 'marianas',
    titulo: 'Orações Marianas',
    icon: 'flower',
    oracoes: [
      {
        id: 'consagracao-maria',
        titulo: 'Consagração à Nossa Senhora',
        texto: `
Ó, minha Senhora e também minha Mãe
Eu me ofereço inteiramente, todo a Vós
E em prova da minha devoção
Eu hoje Vos dou meu coração

Consagro a Vós meus olhos, meus ouvidos, minha boca
Tudo o que sou desejo que a Vós pertença
Incomparável Mãe, guardai-me e defendei-me
Como coisa e propriedade Vossa, amém
Como coisa e propriedade Vossa, amém

Ó, minha Senhora e também minha Mãe
Eu me ofereço inteiramente, todo a Vós
E em prova da minha devoção
Eu hoje Vos dou meu coração

Consagro a Vós meus olhos, meus ouvidos, minha boca
Tudo o que sou desejo que a Vós pertença
Incomparável mãe, guardai-me e defendei-me
Como coisa e propriedade Vossa, 
Amém.
`,
      },
      {
        id: 'novena-gracas',
        titulo: 'Novena de Nossa Senhora das Graças',
        texto: `Meditação do dia
Súplica a Nossa Senhora – Para todos os dias depois da meditação.
Ó Imaculada Virgem Mãe de Deus e nossa Mãe, ao contemplar-vos de braços abertos derramando graças sobre os que vo-las pedem, cheios de confiança na vossa poderosa intercessão, inúmeras vezes manifestada pela Medalha Milagrosa, embora reconhecendo a nossa indignidade por causa de nossas inúmeras culpas, acercamo-nos de vossos pés para vos expor, durante essa oração, as nossas mais prementes necessidades (momento de silêncio e de pedir a graça desejada).
Concedei, pois, ó Virgem da Medalha Milagrosa, este favor que confiantes vos solicitamos, para maior glória de Deus, engrandecimento do vosso nome, e o bem de nossas almas. E para melhor servirmos ao Vosso Divino Filho, inspirai-nos profundo ódio ao pecado e dai-nos coragem de nos afirmar sempre verdadeiros cristãos. 
Amém.

Rezar três Ave-Marias.
Jaculatória: Ó Maria concebida sem pecado, rogai por nós que recorremos a vós.

Oração final
Santíssima Virgem, eu reconheço e confesso vossa Santa e Imaculada Conceição, pura e sem mancha. Ó puríssima Virgem Maria, por vossa Conceição Imaculada e gloriosa prerrogativa de Mãe de Deus, alcançai-me de vosso amado Filho a humildade, caridade, obediência, castidade, santa pureza de coração, de corpo e espírito; alcançai-me a perseverança na prática do bem, uma santa vida, uma boa morte e a graça de (pede-se uma graça) que peço com toda a confiança. 
Amém.
`,
      },
      {
        id: 'medalha',
        titulo: 'Medalha Milagrosa',
        texto: `
Ó Maria concebida sem pecado, rogai por nós que recorremos a vós.`,
      },
      {
        id: 'salve-rainha',
        titulo: 'Salve Rainha',
        texto: `
Salve, Rainha,
Mãe de misericórdia,
vida, doçura e esperança nossa, salve!
A Vós bradamos, os degredados filhos de Eva.
A Vós suspiramos, gemendo e chorando neste vale de lágrimas.
Eia, pois, advogada nossa,
esses Vossos olhos misericordiosos a nós volvei.
E, depois deste desterro,
mostrai-nos Jesus,
bendito fruto do Vosso ventre.
Ó clementem
ó piedosa,
ó doce sempre Virgem Maria.
Rogai por nós, Santa Mãe de Deus,
para que sejamos dignos das promessas de Cristo.
Amém.
`,
      },
      {
        id: 'angelus',
        titulo: 'Angelus',
        texto: `℣. O Anjo do Senhor anunciou à Maria.
℟. E ela concebeu do Espírito Santo.

Ave Maria, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres, e bendito é o fruto do Vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.

℣. Eis aqui a escrava do Senhor.
℟. Faça-se em mim segundo a Vossa palavra.

Reza-se a Ave-Maria.

℣. E o Verbo se fez carne.
℟. E habitou entre nós.

Reza-se a Ave-Maria.

℣. Rogai por nós, santa Mãe de Deus.
℟. Para que sejamos dignos das promessas de Cristo.

℣. Oremos: Derramai, ó Deus, a Vossa graça em nossos corações, para que, conhecendo pela mensagem do Anjo a encarnação do Vosso Filho, cheguemos, por Sua Paixão e Cruz, à glória da ressurreição. Por Cristo, Nosso Senhor.
℟. Amém.

℣. Glória ao Pai, e ao Filho e ao Espírito Santo,
℟. Assim como era no princípio, agora e sempre, por todos os séculos dos séculos. Amém.`,
      },
    ],
  },

  {
    id: 'devocoes',
    titulo: 'Devoções Específicas',
    icon: 'sparkles',
    oracoes: [
      {
        id: 'novena-rosas',
        titulo: 'Novena das Rosas - Santa Teresinha',
        texto: '...',
      },
      {
        id: 'novena-francisco',
        titulo: 'Novena de São Francisco',
        texto: '...',
      },
      {
        id: 'oracao-francisco',
        titulo: 'Oração de São Francisco',
        texto: '...',
      },
      {
        id: 'miguel',
        titulo: 'Oração de São Miguel Arcanjo',
        texto: '...',
      },
      {
        id: 'bento',
        titulo: 'Oração de São Bento',
        texto: '...',
      },
    ],
  },

  {
    id: 'igreja',
    titulo: 'Orações Gerais da Igreja',
    icon: 'book',
    oracoes: [
      {
        id: 'credo',
        titulo: 'Credo',
        texto: '...',
      },
      {
        id: 'contricao',
        titulo: 'Ato de Contrição',
        texto: '...',
      },
      {
        id: 'completas',
        titulo: 'Completas',
        texto: '...',
      },
      {
        id: 'oficio',
        titulo: 'Ofício da Imaculada Conceição',
        texto: '...',
      },
    ],
  },
];

export default function Oracoes() {
  const [categoriaAberta, setCategoriaAberta] =
    useState<string | null>(null);

  const [oracaoAberta, setOracaoAberta] =
    useState<string | null>(null);

  const toggleCategoria = (
    id: string
  ) => {
    setCategoriaAberta(
      categoriaAberta === id
        ? null
        : id
    );
  };

  const toggleOracao = (
    id: string
  ) => {
    setOracaoAberta(
      oracaoAberta === id
        ? null
        : id
    );
  };

  return (
    <ScrollView
      style={styles.container}
    >
      <Text style={styles.title}>
        Orações
      </Text>

      {categorias.map(
        (categoria) => (
          <View
            key={categoria.id}
            style={
              styles.categoryContainer
            }
          >
            <TouchableOpacity
              style={
                styles.categoryCard
              }
              onPress={() =>
                toggleCategoria(
                  categoria.id
                )
              }
            >
              <View
                style={
                  styles.categoryHeader
                }
              >
                <Ionicons
                  name={
                    categoria.icon as any
                  }
                  size={24}
                  color="#0F52BA"
                />

                <Text
                  style={
                    styles.categoryTitle
                  }
                >
                  {categoria.titulo}
                </Text>
              </View>
            </TouchableOpacity>

            {categoriaAberta ===
              categoria.id &&
              categoria.oracoes.map(
                (
                  oracao
                ) => (
                  <TouchableOpacity
                    key={
                      oracao.id
                    }
                    style={
                      styles.prayerCard
                    }
                    onPress={() =>
                      toggleOracao(
                        oracao.id
                      )
                    }
                  >
                    <Text
                      style={
                        styles.prayerTitle
                      }
                    >
                      {
                        oracao.titulo
                      }
                    </Text>

                    {oracaoAberta ===
                      oracao.id && (
                      <Text
                        style={
                          styles.prayerText
                        }
                      >
                        {
                          oracao.texto
                        }
                      </Text>
                    )}
                  </TouchableOpacity>
                )
              )}
          </View>
        )
      )}
    </ScrollView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        '#F7FBFF',
      padding: 20,
    },

    title: {
      color: '#0F52BA',
      fontSize: 32,
      textAlign: 'center',
      fontWeight: 'bold',
      marginBottom: 25,
    },

    categoryContainer: {
      marginBottom: 15,
    },

    categoryCard: {
      backgroundColor:
        '#FFFFFF',

      padding: 18,

      borderRadius: 22,

      shadowColor:
        '#000',

      shadowOffset: {
        width: 0,
        height: 2,
      },

      shadowOpacity:
        0.06,

      shadowRadius: 6,

      elevation: 4,
    },

    categoryHeader: {
      flexDirection:
        'row',

      alignItems:
        'center',
    },

    categoryTitle: {
      marginLeft: 10,

      fontSize: 18,

      fontWeight:
        'bold',

      color: '#0F52BA',
    },

    prayerCard: {
      backgroundColor:
        '#FFFFFF',

      marginTop: 10,

      marginLeft: 20,

      padding: 16,

      borderRadius: 18,

      borderLeftWidth: 4,

      borderLeftColor:
        '#87CEEB',
    },

    prayerTitle: {
      color: '#1E5EFF',

      fontWeight:
        'bold',

      fontSize: 17,
    },

    prayerText: {
      marginTop: 12,

      color: '#4A6C8C',

      fontSize: 16,

      lineHeight: 28,
    },
  });