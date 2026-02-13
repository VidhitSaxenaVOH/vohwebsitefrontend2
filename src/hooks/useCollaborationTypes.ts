"use client";

import { useEffect, useState } from "react";
import { collaborationApi, CollaborationType } from "@/services/api/collaboration.api";

export function useCollaborationTypes() {
  const [types, setTypes] = useState<CollaborationType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTypes() {
      try {
        const data = await collaborationApi.getAllCollaborationTypes();
        setTypes(data.collaboration_types);
      } catch (err) {
        setError("Failed to load collaboration types");
      } finally {
        setLoading(false);
      }
    }

    fetchTypes();
  }, []);

  return { types, loading, error };
}
