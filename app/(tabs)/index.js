// Importamos React y useState para poder usar estados en el componente
import React, { useState } from 'react';

// Importamos componentes básicos de React Native
import { ScrollView, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';

// Importamos el componente Picker (selector desplegable)
import { Picker } from '@react-native-picker/picker';


// =====================================================================
// DATOS: Aquí definimos todas las unidades con sus equivalencias
// =====================================================================
const UNITS = {
  // Categoría: Longitud
  longitud: {
    // Sistema métrico (milímetros, centímetros, metros, kilómetros)
    metric: { mm: 0.001, cm: 0.01, m: 1, km: 1000 },

    // Sistema imperial (pulgadas, pies, yardas, millas)
    imperial: { in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 },
  },

  // Categoría: Masa / Peso
  masa: {
    // Sistema métrico (miligramos, gramos, kilos)
    metric: { mg: 0.001, g: 1, kg: 1000 },

    // Sistema imperial (onzas, libras)
    imperial: { oz: 28.35, lb: 453.59 },
  },
};


// =====================================================================
// COMPONENTE PRINCIPAL
// =====================================================================
export default function HomeScreen() {

  // Estado: categoría seleccionada (longitud o masa)
  const [category, setCategory] = useState('longitud');

  // Estado: sistema desde el cual convertimos
  const [fromSystem, setFromSystem] = useState('metric');

  // Estado: sistema hacia el cual convertimos
  const [toSystem, setToSystem] = useState('imperial');

  // Estado: unidad de origen (m, cm, kg, etc.)
  const [fromUnit, setFromUnit] = useState('m');

  // Estado: unidad de destino (in, ft, oz, etc.)
  const [toUnit, setToUnit] = useState('in');

  // Estado: valor que introduce el usuario
  const [inputValue, setInputValue] = useState('');

  // Estado: resultado final de la conversión
  const [result, setResult] = useState('');


  // =====================================================================
  // FUNCIÓN PARA CONVERTIR VALORES ENTRE SISTEMAS Y UNIDADES
  // =====================================================================
  function convert() {
    // Convertimos el texto a número (reemplazando coma por punto)
    var number = parseFloat(inputValue.replace(',', '.'));

    // Si no es un número válido, borramos resultado
    if (isNaN(number)) {
      setResult('');
      return;
    }

    // Factor de conversión desde la unidad seleccionada
    var fromFactor = UNITS[category][fromSystem][fromUnit];

    // Factor de conversión hacia la unidad seleccionada
    var toFactor = UNITS[category][toSystem][toUnit];

    // Convertimos el valor al "valor base" (metro o gramo)
    var baseValue = number * fromFactor;

    // Convertimos el valor base a la unidad destino
    var finalValue = baseValue / toFactor;

    // Guardamos el resultado con 6 decimales
    setResult(finalValue.toFixed(6));
  }


  // =====================================================================
  // FUNCIÓN PARA INTERCAMBIAR EL SENTIDO DE LA CONVERSIÓN
  // =====================================================================
  function swap() {
    // Guardamos temporalmente los valores actuales
    var tempSystem = fromSystem;
    var tempUnit = fromUnit;

    // Intercambiamos origen con destino
    setFromSystem(toSystem);
    setFromUnit(toUnit);

    // Restauramos los valores previos al lado contrario
    setToSystem(tempSystem);
    setToUnit(tempUnit);
    convert();

  }

  function resetCategory(valor){
     setCategory(valor); 
     setFromUnit (Object.keys(UNITS[valor][fromSystem])[0]); 
     setToUnit(Object.keys(UNITS[valor][toSystem])[0]); 
     
    }





  // =====================================================================
  // RENDERIZADO DEL COMPONENTE
  // =====================================================================
  return (
    // ScrollView permite desplazar el contenido si es largo
    <ScrollView style={styles.container}>

      {/* Título principal */}
      <Text style={styles.title}>Conversor de Unidades</Text>

      {/* Selector de categoría */}
      <Text style={styles.label}>Categoría</Text>
      <Picker selectedValue={category} onValueChange={ resetCategory}>
        <Picker.Item label="Longitud" value="longitud" />
        <Picker.Item label="Masa" value="masa" />
      </Picker>

      {/* Selector del sistema de origen */}
      <Text style={styles.label}>Desde sistema</Text>
      <Picker selectedValue={fromSystem} onValueChange={function(valor){ setFromSystem(valor); }}>
        <Picker.Item label="Métrico" value="metric" />
        <Picker.Item label="Imperial" value="imperial" />
      </Picker>

      {/* Selector de unidad de origen */}
     <Text>{fromUnit} </Text> 
      <Picker selectedValue={fromUnit} onValueChange={function(valor){ setFromUnit(valor); }}>
        {/* Se generan dinámicamente las unidades disponibles */}
        {Object.keys(UNITS[category][fromSystem]).map(function(unidad) {
          return <Picker.Item key={unidad} label={unidad} value={unidad} />;
        })}
      </Picker>

      {/* Selector del sistema destino */}
      <Text style={styles.label}>Hacia sistema</Text>
      <Picker selectedValue={toSystem} onValueChange={function(valor){ setToSystem(valor); }}>
        <Picker.Item label="Métrico" value="metric" />
        <Picker.Item label="Imperial" value="imperial" />
      </Picker>

      {/* Selector de unidad destino */}
      <Text>{toUnit} </Text> 
      <Picker selectedValue={toUnit} onValueChange={function(valor){ setToUnit(valor); }}>
        {Object.keys(UNITS[category][toSystem]).map(function(unidad) {
          return <Picker.Item key={unidad} label={unidad} value={unidad} />;
        })}
      </Picker>

      {/* Campo de entrada para escribir el valor */}
      <Text style={styles.label}>Valor</Text>
      <TextInput
        style={styles.input}
        value={inputValue}
        onChangeText={function(valor){ setInputValue(valor); }}
        keyboardType="numeric"
      />

      {/* Botón para convertir */}
      <TouchableOpacity style={styles.button} onPress={convert}>
        <Text style={styles.buttonText}>Convertir</Text>
      </TouchableOpacity>

      {/* Botón para intercambiar origen/destino */}
      <TouchableOpacity style={styles.button} onPress={swap}>
        <Text style={styles.buttonText}>Intercambiar sentido</Text>
      </TouchableOpacity>

      {/* Mostrar resultado */}
      <Text style={styles.result}>Resultado: {result ? result + " " + toUnit : "—"}</Text>

    </ScrollView>
  );
}


// =====================================================================
// ESTILOS
// =====================================================================
const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 16 },
  label: { marginTop: 12, fontWeight: "600" },
  input: {
    borderWidth: 1, borderColor: "#ccc", padding: 10, marginTop: 8, borderRadius: 6
  },
  button: {
    marginTop: 15, backgroundColor: "#007aff", padding: 12, borderRadius: 8, alignItems: "center"
  },
  buttonText: { color: "#fff", fontWeight: "700" },
  result: { marginTop: 20, fontSize: 18, fontWeight: "bold" }
});
