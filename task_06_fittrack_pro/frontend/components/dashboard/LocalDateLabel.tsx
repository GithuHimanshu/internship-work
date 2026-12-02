"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getServerSnapshot() {
  return "";
}

export default function LocalDateLabel() {
  const date = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div className="today-label">
      <span className="live-dot" />
      {date || "Loading date..."}
    </div>
  );
}
