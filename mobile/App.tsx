import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ProductPassport Mobile</Text>
      <Text style={styles.subtitle}>Conectando con tu móvil...</Text>
      <View style={styles.badge}>
         <Text style={styles.badgeText}>Zirqat Ready</Text>
      </View>
    </View>
  );
}

// En React Native los estilos no son CSS, son objetos JS (StyleSheet)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // Color oscuro (slate-900)
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 16,
  },
  badge: {
    marginTop: 20,
    backgroundColor: '#1e40af',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});