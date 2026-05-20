import { useEffect, useState } from "react";

import {
    Alert,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import {
    alterarCep,
    excluirCep,
    listarCeps,
} from "../Database/database";

import {
    alterarMongo,
    excluirMongo,
    listarMongo,
} from "../Services/MongoServices";

import { Feather } from "@expo/vector-icons";

export default function ListaScreen() {
  const [lista, setLista] = useState<any[]>([]);
  const [tipo, setTipo] = useState<"local" | "nuvem">("local");

  const [modalVisible, setModalVisible] = useState(false);
  const [itemEditando, setItemEditando] = useState<any>(null);

  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");

  useEffect(() => {
    carregar();
  }, [tipo]);

  async function carregar() {
    if (tipo === "local") {
      const dados = await listarCeps();
      setLista(dados);
    } else {
      const dados = await listarMongo();
      setLista(dados);
    }
  }

  async function handleExcluir(item: any) {
    Alert.alert(
      "Excluir",
      "Deseja excluir este CEP?",
      [
        {
          text: "Cancelar",
        },
        {
          text: "Excluir",
          onPress: async () => {
            if (tipo === "local") {
              await excluirCep(item.id);
            } else {
              await excluirMongo(item._id);
            }

            carregar();
          },
        },
      ]
    );
  }

  function abrirModal(item: any) {
    setItemEditando(item);

    setLogradouro(item.logradouro);
    setBairro(item.bairro);
    setCidade(item.cidade);
    setEstado(item.estado);

    setModalVisible(true);
  }

  async function salvarEdicao() {
    const enderecoAtualizado = {
      cep: itemEditando.cep,
      logradouro,
      bairro,
      cidade,
      estado,
    };

    if (tipo === "local") {
      await alterarCep(itemEditando.id, enderecoAtualizado);
    } else {
      await alterarMongo(itemEditando._id, enderecoAtualizado);
    }

    setModalVisible(false);

    carregar();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CEPs Salvos</Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tipo === "local" && styles.tabActive]}
          onPress={() => setTipo("local")}
        >
          <Text style={styles.tabText}>Local</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, tipo === "nuvem" && styles.tabActive]}
          onPress={() => setTipo("nuvem")}
        >
          <Text style={styles.tabText}>Nuvem</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) => String(item.id || item._id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cep}>{item.cep}</Text>

            <Text style={styles.text}>{item.logradouro}</Text>
            <Text style={styles.text}>{item.bairro}</Text>

            <Text style={styles.text}>
              {item.cidade} - {item.estado}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => abrirModal(item)}
              >
                <Feather name="edit-2" size={18} color="white" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleExcluir(item)}
              >
                <Feather name="trash-2" size={18} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Editar CEP</Text>

            <TextInput
              style={styles.input}
              value={logradouro}
              onChangeText={setLogradouro}
              placeholder="Logradouro"
              placeholderTextColor="#94a3b8"
            />

            <TextInput
              style={styles.input}
              value={bairro}
              onChangeText={setBairro}
              placeholder="Bairro"
              placeholderTextColor="#94a3b8"
            />

            <TextInput
              style={styles.input}
              value={cidade}
              onChangeText={setCidade}
              placeholder="Cidade"
              placeholderTextColor="#94a3b8"
            />

            <TextInput
              style={styles.input}
              value={estado}
              onChangeText={setEstado}
              placeholder="Estado"
              placeholderTextColor="#94a3b8"
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={salvarEdicao}
            >
              <Text style={styles.buttonText}>Salvar Alterações</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#0f172a",
    borderRadius: 16,
    padding: 4,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    padding: 13,
    borderRadius: 13,
    alignItems: "center",
  },

  tabActive: {
    backgroundColor: "#15803d",
  },

  tabText: {
    color: "white",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#0f172a",
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.2)",
  },

  cep: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  text: {
    color: "#cbd5e1",
    marginTop: 5,
  },

  actions: {
    flexDirection: "row",
    marginTop: 15,
  },

  editButton: {
    backgroundColor: "#2563eb",
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  deleteButton: {
    backgroundColor: "#dc2626",
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    padding: 20,
  },

  modal: {
    backgroundColor: "#0f172a",
    borderRadius: 24,
    padding: 20,
  },

  modalTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#1e293b",
    borderRadius: 14,
    padding: 15,
    color: "white",
    marginBottom: 14,
  },

  saveButton: {
    backgroundColor: "#16a34a",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});