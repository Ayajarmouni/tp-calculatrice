import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [operateur, setOperateur] = useState(null);
  const [resultat, setResultat] = useState(null);

  const handleCalculer = () => {
    const a = parseFloat(val1);
    const b = parseFloat(val2);

    if (isNaN(a) || isNaN(b) || !operateur) {
      alert('Erreur : vérifie les valeurs.');
      return;
    }

    let res;
    if (operateur === '+') res = a + b;
    if (operateur === '-') res = a - b;
    if (operateur === '*') res = a * b;

    setResultat(res);
  };

  const handleClear = () => {
    setVal1('');
    setVal2('');
    setOperateur(null);
    setResultat(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculatrice</Text>

      <TextInput
        style={styles.input}
        placeholder="Valeur 1"
        keyboardType="numeric"
        value={val1}
        onChangeText={setVal1}
      />

      <TextInput
        style={styles.input}
        placeholder="Valeur 2"
        keyboardType="numeric"
        value={val2}
        onChangeText={setVal2}
      />

      <View style={styles.row}>
        <Button title="+" onPress={() => setOperateur('+')} />
        <Button title="-" onPress={() => setOperateur('-')} />
        <Button title="*" onPress={() => setOperateur('*')} />
      </View>

      <Button title="Calculer" onPress={handleCalculer} />

      {resultat !== null && (
        <Text style={styles.result}>Résultat : {resultat}</Text>
      )}

      <Button title="Clear" onPress={handleClear} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-between',
    width: '60%',
  },
  result: {
    fontSize: 22,
    marginVertical: 15,
    fontWeight: '600',
  },
});
