import { useState } from "react";
import {
  DiagnosticFormPayload,
  LeadClass,
} from "@/app/lib/leadClassifier";

export const useNotionSubmit = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [leadClass, setLeadClass] = useState<LeadClass | null>(null);

  const submitToNotion = async (
    formData: DiagnosticFormPayload,
  ): Promise<LeadClass | null> => {
    setLoading(true);
    setError(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        leadClass?: LeadClass;
      };

      if (!response.ok || !data.leadClass) {
        setError(true);
        return null;
      }

      setLeadClass(data.leadClass);
      setIsSubmitted(true);
      return data.leadClass;
    } catch {
      setError(true);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const resetSubmit = () => {
    setIsSubmitted(false);
    setLeadClass(null);
    setError(false);
  };

  return {
    submitToNotion,
    loading,
    error,
    isSubmitted,
    leadClass,
    resetSubmit,
  };
};
