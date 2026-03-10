import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
  const [ano, setAno] = useState("");
  const [resultado, setResultado] = useState("");
  const [idade, setIdade] = useState(0);

  const verificarIdade = () => {
    if(!isNaN(ano)) {
      let anoAtual = new Date().getFullYear();
      let idadeAtual = anoAtual - parseInt(ano);
      setIdade(idadeAtual);

      if(idadeAtual >= 18) {
        setResultado("Maior de Idade, Liberado!")
      } else {
        setResultado("Menor de Idade, Acesso Negado!")
      }
    } else {
      alert("Digite um valor válido!");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.card}>
        <Text style={styles.title}>Verificador</Text>
        
        <Text style={styles.label}>Ano de nascimento:</Text>
        <TextInput 
          style={styles.inputAno} 
          keyboardType="numeric"
          value={ano}
          onChangeText={setAno}
          placeholder="Ex: 2005"
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.button} onPress={verificarIdade}>
          <Text style={styles.buttonText}>Verificar</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.exibicaoIdade}>Idade: <Text style={styles.bold}>{idade}</Text> anos</Text>
        <Text style={[
          styles.exibicaoResultado, 
          { color: resultado.includes("Liberado") ? "#2e7d32" : "#d32f2f" }
        ]}>
          {resultado}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5', 
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 25,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 1,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontWeight: '600',
  },
  inputAno: {
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E1E4E8',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 25,
  },
  exibicaoIdade: {
    fontSize: 18,
    color: '#444',
    textAlign: 'center',
    marginBottom: 10,
  },
  exibicaoResultado: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  bold: {
    fontWeight: 'bold',
    color: '#000',
  }
});