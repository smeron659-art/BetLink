
import React from "react";
import { Alert } from "react-native";
import { router } from "expo-router";
import RequestStep, { Field, Chips } from "../components/RequestStep";
import useRequestDraft from "../hooks/useRequestDraft";

export default function CreateRequestScreen() {
  const { data, update, ready } = useRequestDraft();

  const next = () => {
    if (!data.city?.trim() || !data.area?.trim()) {
      Alert.alert("Location required", "Enter your city and preferred area.");
      return;
    }
    router.push("/request-preferences");
  };

  if (!ready) return null;

  return (
    <RequestStep
      step={1}
      title={"Where would you\nlike to live?"}
      subtitle="Start with the location. Tell us where you want your next home."
      onBack={() => router.back()}
      onContinue={next}
    >
      <Field
        label="PREFERRED CITY"
        value={data.city}
        onChangeText={(v) => update("city", v)}
        placeholder="For example, Bahir Dar"
      />

      <Field
        label="PREFERRED NEIGHBORHOOD"
        value={data.area}
        onChangeText={(v) => update("area", v)}
        placeholder="Enter a neighborhood or kebele"
      />

      <Chips
        label="LOCATION FLEXIBILITY"
        values={["Only this area", "Nearby areas are okay", "Anywhere in the city"]}
        selected={data.locationFlexibility}
        onSelect={(v) => update("locationFlexibility", v)}
      />
    </RequestStep>
  );
}
