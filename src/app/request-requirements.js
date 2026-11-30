
import React from "react";
import { Alert } from "react-native";
import { router } from "expo-router";
import RequestStep, { Field, Chips } from "../components/RequestStep";
import useRequestDraft from "../hooks/useRequestDraft";

export default function RequestRequirementsScreen() {
  const { data, update, ready } = useRequestDraft();

  const next = () => {
    if (!data.moveInDate?.trim()) {
      Alert.alert("Move-in date required", "Enter when you plan to move.");
      return;
    }

    if (!data.description?.trim()) {
      Alert.alert("Tell us what you need", "Add a short description of your ideal home.");
      return;
    }

    router.push("/request-visibility");
  };

  if (!ready) return null;

  return (
    <RequestStep
      step={3}
      title={"Tell us a little\nmore about your needs."}
      subtitle="Add the details that will help landlords understand your expectations."
      onBack={() => router.back()}
      onContinue={next}
    >
      <Field
        label="WHEN DO YOU PLAN TO MOVE?"
        value={data.moveInDate}
        onChangeText={(v) => update("moveInDate", v)}
        placeholder="Example: 2026-12-15"
      />

      <Chips
        label="HOW LONG DO YOU PLAN TO STAY?"
        values={["6 months", "1 year", "More than 1 year", "Flexible"]}
        selected={data.leaseDuration}
        onSelect={(v) => update("leaseDuration", v)}
      />

      <Chips
        label="PETS"
        values={["I have pets", "No pets", "Not decided"]}
        selected={data.pets}
        onSelect={(v) => update("pets", v)}
      />

      <Field
        label="ADDITIONAL REQUIREMENTS"
        value={data.description}
        onChangeText={(v) => update("description", v)}
        placeholder="For example: I need a quiet home near public transport, with a private kitchen..."
        multiline
      />

      <Field
        label="ANYTHING ELSE? (OPTIONAL)"
        value={data.extraNotes}
        onChangeText={(v) => update("extraNotes", v)}
        placeholder="Add any other details you want landlords to know."
        multiline
      />
    </RequestStep>
  );
}
