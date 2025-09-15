import { StyleSheet, Text, TouchableOpacity, View, Linking, ScrollView } from 'react-native';

const filmes = [
  {
    titulo: 'Inception',
    genero: 'Ficção Científica',
    trailer: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
  },
  {
    titulo: 'Titanic',
    genero: 'Romance/Drama',
    trailer: 'https://www.youtube.com/watch?v=kVrqfYjkTdQ',
  },
  {
    titulo: 'O Senhor dos Anéis',
    genero: 'Fantasia',
    trailer: 'https://www.youtube.com/watch?v=r5X-hFf6Bwo',
  },
  {
    titulo: 'Matrix',
    genero: 'Ação/Ficção',
    trailer: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
  },
  {
    titulo: 'Avatar',
    genero: 'Aventura',
    trailer: 'https://www.youtube.com/watch?v=5PSNL1qE6VY',
  },
  {
    titulo: 'Pantera Negra',
    genero: 'Ação',
    trailer: 'https://www.youtube.com/watch?v=xjDjIWPwcPU',
  },
  {
    titulo: 'Frozen',
    genero: 'Animação',
    trailer: 'https://www.youtube.com/watch?v=TbQm5doF_Uc',
  },
  {
    titulo: 'Vingadores: Ultimato',
    genero: 'Ação',
    trailer: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
  },
];

export default function App() {
  return (
    <View style={styles.container}>
      {/* Logotipo (como texto temporário) */}
      <Text style={styles.logo}>🎬 App de Filmes</Text>

      <Text style={styles.titulo}>Filmes em Destaque</Text>

      <ScrollView contentContainerStyle={styles.cardContainer}>
        {filmes.map((filme, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitulo}>{filme.titulo}</Text>
            <Text style={styles.cardGenero}>{filme.genero}</Text>

            <TouchableOpacity 
              style={styles.botao} 
              onPress={() => Linking.openURL(filme.trailer)}
            >
              <Text style={styles.textoBotao}>Assistir Trailer</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // Preto
    alignItems: 'center',
    paddingTop: 50,
  },
  logo: {
    fontSize: 30,
    color: '#FFD700', // Amarelo
    fontWeight: 'bold',
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    color: '#fff', // Branco
    marginBottom: 20,
    fontWeight: 'bold',
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#8B0000', // Vermelho escuro
    width: 160,
    height: 160,
    borderRadius: 10,
    padding: 10,
    justifyContent: 'space-between',
  },
  cardTitulo: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardGenero: {
    color: '#FFD700',
    fontSize: 14,
  },
  botao: {
    backgroundColor: '#FFD700', // Amarelo
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#000', // Preto para contraste
    fontWeight: 'bold',
  },
});

