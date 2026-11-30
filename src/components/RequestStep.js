
import React from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";

export const C = {
  wine: "#632638",
  dark: "#351923",
  gold: "#B9966B",
  cream: "#F7F4EF",
  white: "#FFFFFF",
  text: "#292329",
  muted: "#938A8B",
  line: "#EAE4DF",
  soft: "#F8EFF0",
};

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
}) {
  return (
    <View style={s.fieldGroup}>
      <Text style={s.label}>{label}</Text>
      <TextInput
        value={value || ""}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={C.muted}
        keyboardType={keyboardType || "default"}
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
        style={[s.input, multiline && s.multiline]}
      />
    </View>
  );
}

export function Chips({ label, values, selected, onSelect }) {
  return (
    <View style={s.fieldGroup}>
      <Text style={s.label}>{label}</Text>
      <View style={s.chips}>
        {values.map((value) => {
          const active = selected === value;
          return (
            <TouchableOpacity
              key={value}
              onPress={() => onSelect(value)}
              style={[s.chip, active && s.chipActive]}
            >
              <Text style={[s.chipText, active && s.chipTextActive]}>
                {value}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export function OptionCard({
  title,
  description,
  price,
  selected,
  onPress,
  recommended,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[s.option, selected && s.optionSelected]}
    >
      <View style={s.optionTop}>
        <View style={[s.radio, selected && s.radioSelected]}>
          {selected && <View style={s.radioDot} />}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.optionTitle}>{title}</Text>
          <Text style={s.optionDescription}>{description}</Text>
        </View>
        <Text style={s.optionPrice}>{price}</Text>
      </View>
      {recommended && (
        <Text style={s.recommended}>PRIORITY PLACEMENT</Text>
      )}
    </TouchableOpacity>
  );
}

export default function RequestStep({
  step,
  title,
  subtitle,
  children,
  onContinue,
  onBack,
  buttonLabel = "Continue",
}) {
  return (
    <View style={s.screen}>
      <StatusBar barStyle="light-content" backgroundColor={C.dark} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={s.header}>
          <View style={s.nav}>
            <TouchableOpacity onPress={onBack}>
              <Text style={s.back}>‹ Back</Text>
            </TouchableOpacity>
            <Text style={s.logo}>BETLINK</Text>
            <Text style={s.step}>{String(step).padStart(2, "0")} / 05</Text>
          </View>

          <View style={s.progress}>
            {[1, 2, 3, 4, 5].map((item) => (
              <View
                key={item}
                style={[
                  s.progressPart,
                  item <= step && s.progressActive,
                ]}
              />
            ))}
          </View>

          <Text style={s.eyebrow}>YOUR HOME SEARCH</Text>
          <Text style={s.heading}>{title}</Text>
          <Text style={s.subtitle}>{subtitle}</Text>
        </View>

        <View style={s.content}>
          {children}

          <TouchableOpacity
            onPress={onContinue}
            style={s.button}
            activeOpacity={0.85}
          >
            <Text style={s.buttonText}>{buttonLabel}</Text>
            <Text style={s.buttonArrow}>→</Text>
          </TouchableOpacity>

          <Text style={s.footer}>
            YOUR NEXT HOME STARTS WITH BETLINK
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  header: {
    backgroundColor: C.dark,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 35,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  back: { color: "#E6D8D6", fontSize: 14 },
  logo: {
    color: C.gold,
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 4,
  },
  step: { color: "#D8C7C8", fontSize: 11, fontWeight: "700" },
  progress: { flexDirection: "row", gap: 6, marginTop: 27 },
  progressPart: {
    flex: 1,
    height: 4,
    borderRadius: 5,
    backgroundColor: "#624A51",
  },
  progressActive: { backgroundColor: C.gold },
  eyebrow: {
    color: C.gold,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: 38,
  },
  heading: {
    color: C.white,
    fontSize: 32,
    fontWeight: "800",
    lineHeight: 39,
    marginTop: 12,
  },
  subtitle: {
    color: "#D2C4C5",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },
  content: { padding: 21, paddingTop: 28, paddingBottom: 35 },
  fieldGroup: { marginBottom: 23 },
  label: {
    color: "#766A6D",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
    marginBottom: 10,
  },
  input: {
    minHeight: 53,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 12,
    paddingHorizontal: 14,
    color: C.text,
    fontSize: 14,
  },
  multiline: { height: 115, paddingTop: 14 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 9 },
  chip: {
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.white,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  chipActive: {
    backgroundColor: C.wine,
    borderColor: C.wine,
  },
  chipText: { color: "#655A5E", fontSize: 12, fontWeight: "700" },
  chipTextActive: { color: C.white },
  option: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 15,
    padding: 17,
    marginBottom: 13,
  },
  optionSelected: {
    borderColor: C.gold,
    borderWidth: 1.6,
    backgroundColor: "#FBF6F0",
  },
  optionTop: { flexDirection: "row", alignItems: "center", gap: 11 },
  radio: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: C.muted,
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: { borderColor: C.wine },
  radioDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: C.wine,
  },
  optionTitle: { color: C.text, fontSize: 14, fontWeight: "800" },
  optionDescription: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  optionPrice: { color: C.wine, fontSize: 13, fontWeight: "900" },
  recommended: {
    color: "#9A7449",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.2,
    marginTop: 13,
    marginLeft: 30,
  },
  button: {
    height: 57,
    backgroundColor: C.wine,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  buttonText: { color: C.white, fontSize: 14, fontWeight: "800" },
  buttonArrow: { color: "#E8CBA8", fontSize: 20, marginLeft: 14 },
  footer: {
    color: "#A79B98",
    textAlign: "center",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.3,
    marginTop: 22,
  },
});
