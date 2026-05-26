import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
} from "react-native";
import colors from "../styles/colors";
import { money } from "../utils/format";

// Mapa de ícones por categoria
const CATEGORY_ICONS = {
  // Receitas
  "Salário": "💼",
  "Freelance": "💻",
  "Investimentos": "📈",
  "Presente": "🎁",
  "Aluguel recebido": "🏠",
  // Gastos
  "Alimentação": "🍔",
  "Transporte": "🚗",
  "Moradia": "🏠",
  "Saúde": "🏥",
  "Lazer": "🎬",
  "Educação": "📚",
  "Roupas": "👕",
  "Contas": "📄",
  "Outros": "💸",
  // Fallback legado
  "Receita": "💰",
  "Gasto": "💸",
};

// MELHORIA 3: Swipe para revelar botão de delete
export default function TransactionItem({ item, onDelete }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const deleteOpacity = translateX.interpolate({
    inputRange: [-80, -30],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 10 && Math.abs(gestureState.dy) < 20,

      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          translateX.setValue(Math.max(gestureState.dx, -80));
        } else {
          // Permite fechar
          translateX.setValue(Math.min(gestureState.dx, 0));
        }
      },

      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -40) {
          // Abre o painel de delete
          Animated.spring(translateX, {
            toValue: -72,
            useNativeDriver: true,
          }).start();
        } else {
          // Fecha
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  function closeSwipe() {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  }

  const icon = CATEGORY_ICONS[item.category] || "💳";

  return (
    <View style={styles.wrapper}>
      {/* Botão de delete atrás */}
      <Animated.View style={[styles.deleteAction, { opacity: deleteOpacity }]}>
        <Text
          style={styles.deleteText}
          onPress={() => {
            closeSwipe();
            onDelete && onDelete(item.id);
          }}
        >
          🗑️ Remover
        </Text>
      </Animated.View>

      {/* Item arrastável */}
      <Animated.View
        style={[styles.container, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{icon}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.category}>{item.category}</Text>
        </View>

        <Text
          style={[
            styles.amount,
            { color: item.type === "income" ? colors.income : colors.expense },
          ]}
        >
          {item.type === "income" ? "+" : "-"}
          {money(item.amount)}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },

  deleteAction: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: 80,
    backgroundColor: colors.expense,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },

  deleteText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
  },

  container: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    fontSize: 20,
  },

  info: {
    flex: 1,
  },

  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "bold",
  },

  category: {
    color: colors.textSecondary,
    marginTop: 2,
    fontSize: 12,
  },

  amount: {
    fontWeight: "bold",
    fontSize: 15,
  },
});