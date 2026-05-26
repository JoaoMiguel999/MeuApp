    import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  SafeAreaView,
} from "react-native";
import colors from "../styles/colors";

const CATEGORIES = {
  income: [
    { label: "Salário", icon: "💼" },
    { label: "Freelance", icon: "💻" },
    { label: "Investimentos", icon: "📈" },
    { label: "Presente", icon: "🎁" },
    { label: "Aluguel recebido", icon: "🏠" },
    { label: "Outros", icon: "💰" },
  ],
  expense: [
    { label: "Alimentação", icon: "🍔" },
    { label: "Transporte", icon: "🚗" },
    { label: "Moradia", icon: "🏠" },
    { label: "Saúde", icon: "🏥" },
    { label: "Lazer", icon: "🎬" },
    { label: "Educação", icon: "📚" },
    { label: "Roupas", icon: "👕" },
    { label: "Contas", icon: "📄" },
    { label: "Outros", icon: "💸" },
  ],
};

export default function CategoryPicker({ type, value, onChange }) {
  const [modalVisible, setModalVisible] = useState(false);
  const options = CATEGORIES[type] || CATEGORIES.expense;

  // Encontra o ícone da categoria atual
  const current = options.find((c) => c.label === value) || options[0];

  return (
    <>
      <TouchableOpacity
        style={styles.selector}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.selectorLabel}>Categoria</Text>
        <View style={styles.selectorRight}>
          <Text style={styles.selectorValue}>
            {current.icon} {current.label}
          </Text>
          <Text style={styles.chevron}>›</Text>
        </View>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        />

        <SafeAreaView style={styles.sheet}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Escolha uma categoria</Text>

          <FlatList
            data={options}
            keyExtractor={(item) => item.label}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.grid}
            renderItem={({ item }) => {
              const selected = item.label === value;
              return (
                <TouchableOpacity
                  style={[styles.catItem, selected && styles.catItemSelected]}
                  onPress={() => {
                    onChange(item.label);
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.catIcon}>{item.icon}</Text>
                  <Text
                    style={[
                      styles.catLabel,
                      selected && styles.catLabelSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  selector: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  selectorLabel: {
    color: colors.textSecondary,
    fontSize: 14,
  },

  selectorRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  selectorValue: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },

  chevron: {
    color: colors.textSecondary,
    fontSize: 20,
    lineHeight: 22,
  },

  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 24,
    maxHeight: "65%",
  },

  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.card,
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 16,
  },

  sheetTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },

  grid: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },

  columnWrapper: {
    gap: 10,
    marginBottom: 10,
  },

  catItem: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    gap: 6,
    borderWidth: 2,
    borderColor: "transparent",
  },

  catItemSelected: {
    borderColor: colors.primary,
    backgroundColor: "#1e1b4b",
  },

  catIcon: {
    fontSize: 24,
  },

  catLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
  },

  catLabelSelected: {
    color: colors.primary,
    fontWeight: "bold",
  },
});