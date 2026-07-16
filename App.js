import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

// Componente principal de la aplicación
export default function App() {
  // Lista de elementos que mostraremos dentro del ScrollView
  const elementos = [
    'Elemento 1',
    'Elemento 2',
    'Elemento 3',
    'Elemento 4',
    'Elemento 5',
    'Elemento 6',
    'Elemento 7',
    'Elemento 8',
    'Elemento 9',
    'Elemento 10',
    'Elemento 11',
    'Elemento 12',
  ];

  return (
    <View style={styles.container}>
      {/* Barra de estado de la app */}
      <StatusBar style="auto" />

      {/* Título de la pantalla */}
      <Text style={styles.title}>Ejemplo de ScrollView</Text>

      {/* ScrollView permite desplazar el contenido si no cabe en la pantalla */}
      <ScrollView  style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
        {elementos.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardText}>{item}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// Estilos de la interfaz
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  cardText: {
    fontSize: 16,
    color: '#333',
  },
});
