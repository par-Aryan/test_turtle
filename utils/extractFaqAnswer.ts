function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function cleanAnswerText(q: string, a: string) {
  // 1) remove the question if it leaked into the answer
  const qBase = q.replace(/[?？:：\s]+$/g, "").trim();
  if (qBase) {
    const qPrefix = new RegExp(`^${escapeRegExp(qBase)}\\s*[:\\-–—]?\\s*`, "i");
    a = a.replace(qPrefix, "");
  }
  // 2) remove leading "Answer:" or "Answer -"
  a = a.replace(/^answer\s*[:\-–—]?\s*/i, "");
  // 3) remove leading punctuation like "?" ":" "-" and whitespace
  a = a.replace(/^[\s?？:：\-–—]+/, "");
  // 4) collapse spaces
  return a.replace(/\s+/g, " ").trim();
}
export default cleanAnswerText;