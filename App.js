import React from 'react';
import { View } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Conteudo from './src/styleSheet/Conteudo';

function App() {
  const banner = {
    imagem: require('./img/banner.avif'),
    manchete: 'Real Madrid derrota Manchester City e avança à final da Champions League 2026',
    data: '07/04/2026 | TERÇA | 21H45',
  };

  const cards = [
    {
      tipo: 'whatsapp',
      icone: require('./img/whatsapp.png'),
      texto: 'Receba os gols e melhores momentos da Champions na hora! Siga no',
      destaque: 'WhatsApp',
    },
    {
      tipo: 'membro',
      icone: require('./img/membro.png'),
      texto: 'Assista a todos os jogos ao vivo com análises táticas exclusivas!',
      destaque: 'Seja Membro',
    },
    {
      tipo: 'google',
      icone: require('./img/google.png'),
      texto: 'Fique por dentro de tudo da Champions League pelo',
      destaque: 'Google News',
    },
  ];

  const tags = ['CHAMPIONS LEAGUE', 'PREMIER LEAGUE', 'LA LIGA'];

  return (
    <View style={estilos.fundo}>
      <Conteudo banner={banner} cards={cards} tags={tags} />
    </View>
  );
}

export default App;
