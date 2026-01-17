import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { supabase } from './lib/supabase'; // 👈 Importamos tu cliente

export default function App() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<any>(null); // Aquí guardaremos los datos de la zapatilla

  useEffect(() => {
    const getPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    };
    getPermissions();
  }, []);

  // 1. Cuando la cámara lee el código...
  const handleBarCodeScanned = async ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    setLoading(true);
    
    // 2. Preguntamos a Supabase: "¿Quién tiene este digital_id?"
    try {
      const { data: foundProduct, error } = await supabase
        .from('products')
        .select('*')
        .eq('digital_id', data) // Buscamos por el ID del QR
        .single();

      if (error) throw error;
      setProduct(foundProduct);

      // (Opcional) Guardar historial de escaneo
      await supabase.from('history').insert({
        product_id: foundProduct.id,
        location: 'Movil App',
        scanned_at: new Date().toISOString()
      });

    } catch (err) {
      alert("Producto no encontrado o error de conexión");
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  // Función para resetear y escanear otro
  const resetScan = () => {
    setScanned(false);
    setProduct(null);
  };

  if (hasPermission === null) return <View style={styles.container} />;
  if (hasPermission === false) return <View style={styles.container}><Text style={styles.text}>Sin acceso a cámara</Text></View>;

  return (
    <View style={styles.container}>
      {!scanned ? (
        // --- MODO CÁMARA ---
        <View style={styles.cameraContainer}>
          <CameraView
            onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.overlay}>
             <View style={styles.scanFrame} />
             <Text style={styles.instruction}>Escanea un ProductPassport</Text>
          </View>
        </View>
      ) : (
        // --- MODO RESULTADO ---
        <View style={styles.resultContainer}>
          {loading ? (
             <ActivityIndicator size="large" color="#3b82f6" />
          ) : product ? (
            // SI ENCONTRAMOS EL PRODUCTO:
            <View style={styles.card}>
              <View style={styles.imageContainer}>
                {/* Usamos una imagen genérica si la URL es placeholder, o la real */}
                <Image 
                  source={{ uri: product.image_url || 'https://via.placeholder.com/300' }} 
                  style={styles.productImage} 
                />
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>VERIFIED</Text>
                </View>
              </View>
              
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productDesc}>{product.description}</Text>
              
              <View style={styles.metaInfo}>
                <Text style={styles.metaLabel}>DIGITAL ID:</Text>
                <Text style={styles.metaValue}>{product.digital_id.slice(0, 8)}...</Text>
              </View>

              <TouchableOpacity style={styles.button} onPress={resetScan}>
                <Text style={styles.buttonText}>Escanear otro</Text>
              </TouchableOpacity>
            </View>
          ) : (
            // SI FALLA:
            <View style={styles.errorContainer}>
               <Text style={styles.errorText}>❌ Código no válido</Text>
               <TouchableOpacity style={styles.button} onPress={resetScan}>
                <Text style={styles.buttonText}>Intentar de nuevo</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', justifyContent: 'center' },
  text: { color: '#fff' },
  cameraContainer: { flex: 1, width: '100%' },
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  scanFrame: { width: 250, height: 250, borderWidth: 2, borderColor: '#3b82f6', borderRadius: 20 },
  instruction: { marginTop: 20, color: 'white', backgroundColor: 'rgba(0,0,0,0.6)', padding: 10, borderRadius: 8 },
  
  resultContainer: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: 'white', borderRadius: 20, padding: 20, width: '100%', alignItems: 'center', shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
  imageContainer: { width: '100%', height: 200, marginBottom: 20, position: 'relative' },
  productImage: { width: '100%', height: '100%', borderRadius: 15, resizeMode: 'cover' },
  verifiedBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: '#dbeafe', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  verifiedText: { color: '#1e40af', fontWeight: 'bold', fontSize: 12 },
  productName: { fontSize: 22, fontWeight: 'bold', color: '#1e293b', textAlign: 'center', marginBottom: 10 },
  productDesc: { color: '#64748b', textAlign: 'center', marginBottom: 20 },
  metaInfo: { backgroundColor: '#f1f5f9', padding: 10, borderRadius: 8, width: '100%', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  metaLabel: { color: '#94a3b8', fontWeight: 'bold', fontSize: 12 },
  metaValue: { color: '#475569', fontFamily: 'monospace', fontSize: 12 },
  
  button: { backgroundColor: '#2563eb', paddingVertical: 15, paddingHorizontal: 30, borderRadius: 10, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  errorContainer: { alignItems: 'center' },
  errorText: { color: 'red', fontSize: 18, marginBottom: 20 }
});