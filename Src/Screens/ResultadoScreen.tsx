import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { salvarCep } from "../Database/database";
import { salvarMongo } from "../Services/MongoServices";

export default function ResultadoScreen({ route, navigation }: any) {
  const { endereco } = route.params;

  async function salvarLocal() {
    await salvarCep(endereco);
    Alert.alert("Sucesso", "Salvo localmente!");
    navigation.navigate("Lista");
  }

  async function salvarNuvem() {
    await salvarMongo(endereco);
    Alert.alert("Sucesso", "Salvo na nuvem!");
    navigation.navigate("Lista");
  }

  return (
    <LinearGradient colors={["#020617", "#0f172a"]} style={styles.container}>
      <Ionicons name="checkmark-circle" size={70} color="#22c55e" />

      <Text style={styles.title}>CEP Encontrado!</Text>
      <Text style={styles.subtitle}>Confira os detalhes abaixo</Text>

      <View style={styles.card}>
        <Linha icon="location-outline" label="CEP" value={endereco.cep} />
        <Linha icon="map-outline" label="Logradouro" value={endereco.logradouro} />
        <Linha icon="home-outline" label="Bairro" value={endereco.bairro} />
        <Linha icon="business-outline" label="Cidade" value={endereco.localidade} />
        <Linha icon="map" label="Estado" value={endereco.uf} />
      </View>

      <Text style={styles.question}>Onde deseja salvar?</Text>

      <TouchableOpacity style={styles.option} onPress={salvarLocal}>
        <View style={styles.iconBoxGreen}>
          <Feather name="smartphone" size={28} color="white" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.optionTitle}>Salvar Localmente</Text>
          <Text style={styles.optionText}>Salva apenas neste dispositivo</Text>
        </View>

        <Feather name="chevron-right" size={26} color="white" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.option} onPress={salvarNuvem}>
        <View style={styles.iconBoxPurple}>
          <Feather name="cloud" size={28} color="white" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.optionTitle}>Salvar na Nuvem</Text>
          <Text style={styles.optionText}>Salva no MongoDB Atlas</Text>
        </View>

        <Feather name="chevron-right" size={26} color="white" />
      </TouchableOpacity>
    </LinearGradient>
  );
}

function Linha({ icon, label, value }: any) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={24} color="#22c55e" />
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || "Não informado"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 15,
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 16,
    marginTop: 6,
    marginBottom: 25,
  },

  card: {
    width: "100%",
    backgroundColor: "rgba(30, 41, 59, 0.85)",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(34,197,94,0.35)",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  label: {
    color: "#94a3b8",
    marginLeft: 14,
    width: 95,
    fontSize: 15,
  },

  value: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },

  question: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginTop: 35,
    marginBottom: 14,
  },

  option: {
    width: "100%",
    backgroundColor: "rgba(30, 41, 59, 0.85)",
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.2)",
  },

  iconBoxGreen: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#15803d",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  iconBoxPurple: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#6b21a8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  optionTitle: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },

  optionText: {
    color: "#94a3b8",
    marginTop: 4,
  },
});