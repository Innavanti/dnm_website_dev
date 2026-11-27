"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Modal } from "./modal";

function ConferenceModalInner() {
  const searchParams = useSearchParams();
  const hasConference = Boolean(searchParams.get("conference-id"));
  const [dismissed, setDismissed] = useState(false);

  return (
    <Modal
      isVisible={hasConference && !dismissed}
      onClose={() => setDismissed(true)}
    />
  );
}

export const ConferenceModalTrigger = () => {
  return (
    <Suspense fallback={null}>
      <ConferenceModalInner />
    </Suspense>
  );
};

