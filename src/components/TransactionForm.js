import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import colors from "../styles/colors";
import CategoryPicker from "./CategoryPicker";

export default function TransactionForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Alimentação");

  useEffect(() => {
    setCategory(type === "income" ? "Salário" : "Alimentação");
  }, [type]);

  function parseAmount(raw) {
    const normalized = raw.replace(",", ".");
    const parsed = parseFloat(normalized);
    return isNaN(parsed) || parsed <= 0 ? null : parsed;
  }

  function handleAdd() {
    if (!title.trim()) {
      Alert.alert("Campo obrigatório", "Informe uma descrição.");
      return;
    }
    const parsedAmount = parseAmount(amount);
    if (parsedAmount === null) {
      Alert.alert("Valor inválido", "Informe um valor numérico maior que zero.");
      return;
    }
    onAdd({
      id: Date.now().toString(),
      title: title.trim(),
      amount: parsedAmount,
      type,
      category,
    });
    setTitle("");
    setAmount("");
  }

  return (
    <View style={styles.form}>
      <TextInput
        placeholder="Descrição"
        placeholderTextColor="#999"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        returnKeyType="next"
      />

      <TextInput
        placeholder="Valor (ex: 49,90)"
        placeholderTextColor="#999"
        style={styles.input}
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={setAmount}
        returnKeyType="done"
        onSubmitEditing={handleAdd}
      />

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.typeButton, { backgroundColor: type === "income" ? colors.income : colors.card }]}
          onPress={() => setType("income")}
        >
          <Text style={styles.typeText}>Receita</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeButton, { backgroundColor: type === "expense" ? colors.expense : colors.card }]}
          onPress={() => setType("expense")}
        >
          <Text style={styles.typeText}>Gasto</Text>
        </TouchableOpacity>
      </View>

      <CategoryPicker type={type} value={category} onChange={setCategory} />

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    color: colors.text,
    fontSize: 15,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  typeButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  typeText: {
    color: "#fff",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
});