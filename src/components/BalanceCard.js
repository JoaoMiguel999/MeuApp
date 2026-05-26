import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../styles/colors";
import { money } from "../utils/format";

export default function BalanceCard({ income, expense }) {
  const balance = income - expense;
  const isPositive = balance >= 0;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Saldo Total</Text>

      <Text style={[styles.balance, { color: isPositive ? colors.text : colors.expense }]}>
        {money(balance)}
      </Text>

      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.income}>+ {money(income)}</Text>
          <Text style={styles.small}>Receitas</Text>
        </View>

        <View style={styles.divider} />

        <View style={[styles.col, styles.colRight]}>
          <Text style={styles.expense}>- {money(expense)}</Text>
          <Text style={styles.small}>Gastos</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  label: {
    color: colors.textSecondary,
    marginBottom: 8,
    fontSize: 13,
  },

  balance: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  col: {
    flex: 1,
  },

  colRight: {
    alignItems: "flex-end",
  },

  divider: {
    width: 1,
    height: 36,
    backgroundColor: colors.background,
    marginHorizontal: 12,
  },

  income: {
    color: colors.income,
    fontSize: 17,
    fontWeight: "bold",
  },

  expense: {
    color: colors.expense,
    fontSize: 17,
    fontWeight: "bold",
  },

  small: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
});