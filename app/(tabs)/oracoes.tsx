import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function Oracoes() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpen(prev => (prev === id ? null : id));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Orações</Text>

      {/* CONSAGRAÇÃO */}
      <TouchableOpacity onPress={() => toggle('1')} style={styles.card}>
        <Text style={styles.cardTitle}>Consagração ao Sagrado Coração</Text>
        {open === '1' && (
          <Text style={styles.cardText}>
Sagrado Coração de Jesus, eu me consagro totalmente a Vós.
Tomai o meu coração, a minha vontade, o meu corpo e toda a minha vida.
Quero viver somente para Vós, amar o que Vós amais,
e rejeitar tudo aquilo que Vos desagrada.
Fazei de mim um instrumento do Vosso amor,
e concedei-me a graça de perseverar até o fim. Amém.
          </Text>
        )}
      </TouchableOpacity>

      {/* MEDALHA MILAGROSA */}
      <TouchableOpacity onPress={() => toggle('2')} style={styles.card}>
        <Text style={styles.cardTitle}>Medalha Milagrosa</Text>
        {open === '2' && (
          <Text style={styles.cardText}>
Ó Maria concebida sem pecado,
rogai por nós que recorremos a vós.
Amém.
          </Text>
        )}
      </TouchableOpacity>

      {/* ANGELUS */}
      <TouchableOpacity onPress={() => toggle('3')} style={styles.card}>
        <Text style={styles.cardTitle}>Angelus</Text>
        {open === '3' && (
          <Text style={styles.cardText}>
O Anjo do Senhor anunciou a Maria.
E ela concebeu do Espírito Santo.

Ave Maria, cheia de graça...

Eis aqui a serva do Senhor.
Faça-se em mim segundo a vossa palavra.

Ave Maria, cheia de graça...

E o Verbo se fez carne.
E habitou entre nós.

Ave Maria, cheia de graça...

Rogai por nós, Santa Mãe de Deus,
para que sejamos dignos das promessas de Cristo.

Oremos:
Infundi, Senhor, em nossas almas a vossa graça,
para que nós, que conhecemos pela anunciação do Anjo
a encarnação de Jesus Cristo, vosso Filho,
cheguemos, pelos méritos de sua paixão e cruz,
à glória da ressurreição. Amém.
          </Text>
        )}
      </TouchableOpacity>

      {/* COMPLETAS */}
      <TouchableOpacity onPress={() => toggle('4')} style={styles.card}>
        <Text style={styles.cardTitle}>Completas</Text>
        {open === '4' && (
          <Text style={styles.cardText}>
Agora, Senhor, segundo a vossa palavra,
deixai o vosso servo ir em paz;

Porque os meus olhos viram a vossa salvação,
que preparastes diante de todos os povos:

Luz para iluminar as nações
e glória de Israel, vosso povo.

Glória ao Pai, ao Filho e ao Espírito Santo,
como era no princípio, agora e sempre. Amém.
          </Text>
        )}
      </TouchableOpacity>

      {/* OFÍCIO DA IMACULADA */}
      <TouchableOpacity onPress={() => toggle('5')} style={styles.card}>
        <Text style={styles.cardTitle}>Ofício da Imaculada Conceição</Text>
        {open === '5' && (
          <Text style={styles.cardText}>
Deus vos salve, Virgem filha de Deus pai
Deus vos salve, Virgem mãe de Deus filho
Deus vos salve, Virgem esposa do Espírito Santo
Deus vos salve, Virgem e sacrário da santíssima trindade
Agora lábios meus, dizei e anunciai
Os grandes louvores da Virgem mãe de Deus
Sede em meu favor, Virgem soberana
Livrai-me do inimigo com o vosso valor
Glória seja ao pai, ao filho e ao amor também
Que é um só Deus, em pessoas, três
Agora e sempre, e sem fim, amém
Deus vos salve Virgem, senhora do mundo
Rainha dos céus e das virgens, Virgem
Estrela da manhã, Deus vos salve, cheia
De graça divina, formosa e louçã
Dai pressa Senhora, em favor do mundo
Pois vos reconhece como defensora
Deus vos nomeou desde a eternidade
Para a mãe do verbo com o qual criou
Terra, mar e céus e vos escolheu
Quando Adão pecou por esposa de Deus
Deus a escolheu e já muito antes
Em seu tabernáculo, morada lhe deu
Ouve mãe de Deus, minha oração
Toquem vosso peito os clamores meus
Oração
Santa Maria, rainha dos céus
Mãe de nosso senhor Jesus Cristo, senhora do mundo
Que a nenhum pecador desamparais nem desprezais
Ponde, senhora, em mim os olhos de vossa piedade
E alcançai-me de vosso amado filho
O perdão de todos os meus pecados
Para que eu que agora venero
Com devoção vossa santa e Imaculada Conceição
Mereça na outra vida alcançar
O prêmio da bem-aventurança
Pelo merecimento de vosso benditíssimo filho
Jesus Cristo, nosso senhor
Que com o pai e o Espírito Santo
Vive e reina para sempre, amém
Sede em meu favor, Virgem soberana
Livrai-me do inimigo com vosso valor
Glória seja ao pai, ao filho e ao amor também
Que é um só Deus, em pessoas, três
Agora e sempre, e sem fim, amém
Deus vos salve mesa, para Deus ornada
Coluna sagrada de grande firmeza
Casa dedicada a Deus sempre terno
Sempre preservada, Virgem do pecado
Antes que nascida, fostes Virgem santa
No ventre ditoso de Ana concebida
Sois mãe criadora dos mortais viventes
Sois dos santos porta, dos anjos senhora
Sois forte esquadrão contra o inimigo
Estrela de Jacó, refúgio do cristão
A Virgem criou Deus no Espírito Santo
E todas as suas obras com elas as ornou
Ouve mãe de Deus, minha oração
Toquem vosso peito os clamores meus
Oração
Santa Maria, rainha dos céus
Mãe de nosso senhor Jesus Cristo, senhora do mundo
Que a nenhum pecador desamparais nem desprezais
Ponde, senhora, em mim os olhos de vossa piedade
E alcançai-me de vosso amado filho
O perdão de todos os meus pecados
Para que eu que agora venero
Com devoção vossa santa e Imaculada Conceição
Mereça na outra vida alcançar
O prêmio da bem-aventurança
Pelo merecimento de vosso benditíssimo filho
Jesus Cristo, nosso senhor
Que com o pai e o Espírito Santo
Vive e reina para sempre, amém
Sede em meu favor, Virgem soberana
Livrai-me do inimigo com vosso valor
Glória seja ao pai, ao filho e ao amor também
Que é um só Deus, em pessoas, três
Agora e sempre, e sem fim, amém
Deus vos salve trono, do grão Salomão
Arca do concerto, velo de Gedeão
Íris do céu clara, sarça da visão
Favo de Sansão, florescente vara
A qual escolheu para ser mãe sua
E de vós nasceu o filho de Deus
Assim vos livrou da culpa original
De nenhum pecado há em vós sinal
Vós que habitais lá nas alturas
E tendes vosso trono sobre as nuvens puras
Ouve mãe de Deus, minha oração
Toquem vosso peito os clamores meus
Oração
Santa Maria, rainha dos céus
Mãe de nosso senhor Jesus Cristo, senhora do mundo
Que a nenhum pecador desamparais nem desprezais
Ponde, senhora, em mim os olhos de vossa piedade
E alcançai-me de vosso amado filho
O perdão de todos os meus pecados
Para que eu que agora venero
Com devoção vossa santa e Imaculada Conceição
Mereça na outra vida alcançar
O prêmio da bem-aventurança
Pelo merecimento de vosso benditíssimo filho
Jesus Cristo, nosso senhor
Que com o pai e o Espírito Santo
Vive e reina para sempre, amém
Sede em meu favor, Virgem soberana
Livrai-me do inimigo com vosso valor
Glória seja ao pai, ao filho e ao amor também
Que é um só Deus em pessoas três
Agora e sempre, e sem fim, amém
Deus vos salve Virgem, da trindade templo
Alegria dos anjos, da pureza, exemplo
Que alegrais os tristes com vossa clemência
Horto de deleites, palma de paciência
Sois da terra bendita e sacerdotal
Sois da castidade, símbolo real
Cidade do Altíssimo, porta oriental
Sois a mesma graça, Virgem singular
Qual lírio cheiroso entre espinhas duras
Tal sois vós senhora entre as criaturas
Ouve mãe de Deus, minha oração
Toquem vosso peito os clamores meus
Oração
Santa Maria, rainha dos céus
Mãe de nosso senhor Jesus Cristo, senhora do mundo
Que a nenhum pecador desamparais nem desprezais
Ponde, senhora, em mim os olhos de vossa piedade
E alcançai-me de vosso amado filho
O perdão de todos os meus pecados
Para que eu que agora venero
Com devoção vossa santa e Imaculada Conceição
Mereça na outra vida alcançar
O prêmio da bem-aventurança
Pelo merecimento de vosso benditíssimo filho
Jesus Cristo, nosso senhor
Que com o pai e o Espírito Santo
Vive e reina para sempre, amém
Sede em meu favor, Virgem soberana
Livrai-me do inimigo com vosso valor
Glória seja ao pai, ao filho e ao amor também
Que é um só Deus, em pessoas, três
Agora e sempre, e sem fim, amém
Deus vos salve cidade de torres guarnecida
De Davi com armas, bem fortalecida
De suma caridade sempre abrasada
Do dragão a força foi por vós prostrada
Ó mulher tão forte, ó invicta Judite!
Que vós alentastes o sumo Davi
Do Egito o curador, de Raquel nasceu
Do mundo o salvador, Maria no-lo deu
Toda é formosa, minha companheira
Nela não há mácula da culpa primeira
Ouve mãe de Deus, minha oração
Toquem vosso peito os clamores meus
Oração
Santa Maria, rainha dos céus
Mãe de nosso senhor Jesus Cristo, senhora do mundo
Que a nenhum pecador desamparais e nem desprezais
Ponde, senhora, em mim os olhos de vossa piedade
E alcançai-me de vosso amado filho
O perdão de todos os meus pecados
Para que eu que agora venero
Com devoção vossa santa e Imaculada Conceição
Mereça na outra vida alcançar
O prêmio da bem-aventurança
Pelo merecimento de vosso benditíssimo filho
Jesus Cristo, nosso senhor
Que com o pai e o Espírito Santo
Vive e reina para sempre, amém
Sede em meu favor, Virgem soberana
Livrai-me do inimigo com vosso valor
Glória seja ao pai, ao filho e ao amor também
Que é um só Deus em pessoas três
Agora e sempre, e sem fim, amém
Deus vos salve relógio que andando atrasado
Serviu de sinal ao verbo encarnado
Para que o homem suba às sumas alturas
Desce Deus do céu para as criaturas
Com os raios claros do sol da justiça
Resplandece a Virgem dando ao sol cobiça
Sois lírio formoso que cheiro respira
Entre os espinhos da serpente, a ira
Vós a quebrantais com o vosso poder
Os cegos errados vós alumiais
Fizestes nascer sol tão fecundo
E como com nuvens cobristes o mundo
Ouve mãe de Deus, minha oração
Toquem vosso peito os clamores meus
Oração
Santa Maria, rainha dos céus
Mãe de nosso senhor Jesus Cristo, senhora do mundo
Que a nenhum pecador desamparais nem desprezais
Ponde, senhora, em mim os olhos de vossa piedade
E alcançai-me de vosso amado filho
O perdão de todos os meus pecados
Para que eu que agora venero
Com devoção vossa santa e Imaculada Conceição
Mereça na outra vida alcançar
O prêmio da bem-aventurança
Pelo merecimento de vosso benditíssimo filho
Jesus Cristo, nosso senhor
Que com o pai e o Espírito Santo
Vive e reina para sempre, amém
Rogai a Deus vós, Virgem nos converta
Que a sua ira se aparte de nós
Sede em meu favor, Virgem soberana
Livrai-me do inimigo com vosso valor
Glória seja ao pai, ao filho e ao amor também
Que é um só Deus em pessoas três
Agora e sempre, e sem fim, amém
Deus vos salve Virgem, mãe Imaculada
Rainha de clemência, de estrelas coroada
Vós acima dos Anjos, sois purificada
De Deus à mão direita estais de ouro ornada
Por vós mãe da graça mereçamos ver
A Deus nas alturas com todo prazer
Pois sois esperança dos pobres errantes
E seguro porto aos navegantes
Estrela-do-mar e saúde certa
E porta que estáis para o céu aberta
É óleo derramado, Virgem vosso nome
E os servos vossos, vos hão sempre amado
Ouve mãe de Deus, minha oração
Toquem vosso peito os clamores meus
Oração
Santa Maria, rainha dos céus
Mãe de nosso senhor Jesus Cristo, senhora do mundo
Que a nenhum pecador desamparais nem desprezais
Ponde, senhora, em mim os olhos de vossa piedade
E alcançai-me de vosso amado filho
O perdão de todos os meus pecados
Para que eu que agora venero
Com devoção vossa santa e Imaculada Conceição
Mereça na outra vida alcançar
O prêmio da bem-aventurança
Pelo merecimento de vosso benditíssimo filho
Jesus Cristo, nosso senhor
Que com o pai e o Espírito Santo
Vive e reina para sempre, amém
Humildes oferecemos a vós Virgem pia
Estas orações para que em nossa guia
Vades vós adiante e na agonia
Vós nos animeis, ó doce Maria, amém!
          </Text>
        )}
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3E1F16',
    padding: 20
  },
  title: {
    color: '#FFF5BF',
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: '#5A2A27',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12
  },
  cardTitle: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 18
  },
  cardText: {
    color: '#FFF5BF',
    marginTop: 10,
    fontSize: 16,
    lineHeight: 24
  }
});