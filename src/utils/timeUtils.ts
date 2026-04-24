export const getTimeSinceSubmission = (submissionTime: number): string => {
  const now = Date.now();
  const diffMs = now - submissionTime;
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 1) {
    return "hace unos segundos";
  }
  if (diffMinutes < 60) {
    return `hace ${diffMinutes} minuto${diffMinutes > 1 ? "s" : ""}`;
  }
  if (diffHours < 24) {
    return `hace ${diffHours} hora${diffHours > 1 ? "s" : ""}`;
  }
  return `hace ${diffDays} día${diffDays > 1 ? "s" : ""}`;
};

export const formatDateTime = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleString("es-PE", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};
