
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "betlink_request_draft";

export default function useRequestDraft() {
  const [data, setData] = useState({});
  const [ready, setReady] = useState(false);

  useEffect(() => { 
    async function loadDraft() {
      try {
        const saved = await AsyncStorage.getItem(KEY);
        if (saved) setData(JSON.parse(saved));
      } catch (error) {
        console.log("Could not load request draft:", error);
      } finally {
        setReady(true);
      }
    }

    loadDraft();
  }, []);

  useEffect(() => {
    if (!ready) return;

    AsyncStorage.setItem(KEY, JSON.stringify(data)).catch((error) =>
      console.log("Could not save request draft:", error)
    );
  }, [data, ready]);

  const update = (field, value) => {
    setData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };
     
  return { data, update, ready };
}
                 