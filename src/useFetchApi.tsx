import { useEffect, useState } from "react";
import axios from "axios";
import apiClient from "./api/client";

function useFetch<T>(endpoint: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (!endpoint) {
      setData(null);
      setError("");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await apiClient.get(endpoint);
      setData(response.data);
      setLoading(false);
    } catch (err: unknown) {
      let message = "Request failed";
      if (axios.isAxiosError(err)) {
        message =
          (err.response?.data?.message as string | undefined) ??
          err.message ??
          message;
      } else if (err instanceof Error) {
        message = err.message;
      }
      setData(null);
      setError(message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  return {
    refetch: fetchData,
    error,
    data,
    loading,
  };
}

export default useFetch;
