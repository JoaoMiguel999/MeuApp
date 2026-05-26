import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { PieChart } from "react-native-chart-kit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import colors from "../styles/colors";
import BalanceCard from "../components/BalanceCard";
import TransactionItem from "../components/TransactionItem";
import TransactionForm from "../components/TransactionForm";

const STORAGE_KEY = "@financas";

export default function HomeScreen() {
  const [transactions, setTransactions] = useState([]);
  const [toastVisible, setToastVisible] = useState(false);
  const toastAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadTransactions();
  }, []);

  useEffect(() => {
    saveTransactions();
  }, [transactions]);

  async function saveTransactions() {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }

  async function loadTransactions() {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) setTransactions(JSON.parse(data));
  }

  const handleAdd = useCallback((newTransaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
    showToast();
  }, []);

  function removeTransaction(id) {
    Alert.alert(
      "Remover transação",
      "Tem certeza que deseja remover esta transação?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Remover",
          style: "destructive",
          onPress: () =>
            setTransactions((prev) => prev.filter((item) => item.id !== id)),
        },
      ]
    );
  }

  function showToast() {
    setToastVisible(true);
    Animated.sequence([
      Animated.timing(toastAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.delay(1500),
      Animated.timing(toastAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => setToastVisible(false));
  }

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const hasChartData = income > 0 || expense > 0;

  const chartData = [
    { name: "Receitas", amount: income || 0.001, color: colors.income, legendFontColor: "#fff", legendFontSize: 12 },
    { name: "Gastos",   amount: expense || 0.001, color: colors.expense, legendFontColor: "#fff", legendFontSize: 12 },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Controle Financeiro</Text>

        <BalanceCard income={income} expense={expense} />

        {hasChartData ? (
          <PieChart
            data={chartData}
            width={320}
            height={180}
            chartConfig={{ color: () => "#fff" }}
            accessor="amount"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute
          />
        ) : (
          <View style={styles.emptyChart}>
            <Text style={styles.emptyChartText}>
              Adicione transações para ver o gráfico
            </Text>
          </View>
        )}

        {/* Formulário isolado em componente próprio — sem re-render do header */}
        <TransactionForm onAdd={handleAdd} />

        {transactions.length > 0 && (
          <Text style={styles.hint}>Deslize para a esquerda para remover</Text>
        )}

        {transactions.length === 0 && (
          <Text style={styles.empty}>Nenhuma transação ainda.</Text>
        )}

        {transactions.map((item) => (
          <TouchableOpacity key={item.id} onLongPress={() => removeTransaction(item.id)}>
            <TransactionItem item={item} onDelete={removeTransaction} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {toastVisible && (
        <Animated.View style={[styles.toast, { opacity: toastAnim }]}>
          <Text style={styles.toastText}>✓ Transação adicionada</Text>
        </Animated.View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  emptyChart: {
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  emptyChartText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  hint: {
    color: colors.textSecondary,
    fontSize: 12,
    textAlign: "center",
    marginBottom: 12,
    fontStyle: "italic",
  },
  empty: {
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  toast: {
    position: "absolute",
    bottom: 36,
    alignSelf: "center",
    backgroundColor: colors.income,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
  },
  toastText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});