import { useEffect, useState } from "react";
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { ScrollView } from "react-native";

import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { criarTabela } from "../Database/database";
import { buscarCep } from "../Services/services";

export default function HomeScreen({ navigation }: any) {
  const [cep, setCep] = useState("");

  useEffect(() => {
    criarTabela();
  }, []);

  async function handleBuscarCep() {
    try {
      const dados = await buscarCep(cep);

      navigation.navigate("Resultado", {
        endereco: dados,
      });

      setCep("");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  }

  return (
    <LinearGradient colors={["#020617", "#0f172a", "#052e16"]} style={styles.container}>
        <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        >
        <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
        >

        <View style={styles.logoArea}>
          <Image
            source={require("../Assets/logo.png")}
            style={styles.logo}
          />

          <Text style={styles.title}>CEP Finder</Text>
          <Text style={styles.subtitle}>
            Encontre endereços e salve localmente ou na nuvem
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Buscar endereço</Text>
          <Text style={styles.cardText}>
            Digite um CEP válido para consultar os dados automaticamente.
          </Text>

          <View style={styles.inputArea}>
            <Feather name="search" size={22} color="#94a3b8" />

            <TextInput
              placeholder="Digite o CEP"
              placeholderTextColor="#94a3b8"
              style={styles.input}
              keyboardType="numeric"
              value={cep}
              onChangeText={setCep}
              maxLength={8}
            />
          </View>

          <TouchableOpacity style={styles.buttonBuscar} onPress={handleBuscarCep}>
            <Text style={styles.buttonText}>Buscar CEP</Text>
            <Feather name="arrow-right" size={22} color="white" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.savedButton}
          onPress={() => navigation.navigate("Lista")}
        >
          <Feather name="database" size={22} color="#22c55e" />
          <Text style={styles.savedText}>Ver endereços salvos</Text>
        </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
   flexGrow: 1,
  },

  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },

  logoArea: {
    alignItems: "center",
    marginBottom: 38,
  },

  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(34,197,94,0.12)",
    borderWidth: 1,
    borderColor: "rgba(34,197,94,0.4)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },

  card: {
    backgroundColor: "rgba(15,23,42,0.88)",
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.22)",
  },

  cardTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  cardText: {
    color: "#94a3b8",
    fontSize: 15,
    marginTop: 8,
    marginBottom: 22,
    lineHeight: 21,
  },

  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#020617",
    borderRadius: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "rgba(34,197,94,0.25)",
    marginBottom: 18,
  },

  input: {
    flex: 1,
    color: "white",
    padding: 16,
    fontSize: 18,
  },

  buttonBuscar: {
    backgroundColor: "#16a34a",
    padding: 17,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 17,
  },

  savedButton: {
    marginTop: 24,
    backgroundColor: "rgba(15,23,42,0.75)",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "rgba(34,197,94,0.25)",
  },

  savedText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  logo: {
  width: 110,
  height: 110,
  borderRadius: 55,
  marginBottom: 20,
  borderWidth: 3,
  borderColor: "rgba(34,197,94,0.5)",
},
});