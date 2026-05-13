import * as cheerio from "cheerio";

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stripQuestionPrefixFromAnswer(q: string, a: string) {
  // Remove trailing punctuation from question for matching
  const qBase = q.replace(/[?？:：\s]+$/g, "").trim();
  if (!qBase) return a.trim();

  const prefix = new RegExp(`^${escapeRegExp(qBase)}\\s*[:\\-–—]?\\s*`, "i");
  let ans = a.replace(prefix, "").trim();

  // Also remove leading "Answer:" if present
  ans = ans.replace(/^answer\s*[:\\-–—]?\s*/i, "").trim();

  return ans;
}

function extractFaqFromHtml(html: string) {
  const $ = cheerio.load(html || "");
  const faqs: Array<{ q: string; a: string }> = [];
  const allNodes = $("h1, h2, h3, h4, h5, h6, p").toArray();

  const faqHeadingIndex = allNodes.findIndex((node) => {
    const $node = $(node);
    if (!$node.is("h1, h2, h3, h4, h5, h6")) return false;
    const text = $node.text().trim().replace(/\s+/g, " ").toLowerCase();
    return /^faqs?$/.test(text);
  });

  const nodesToParse =
    faqHeadingIndex >= 0 ? allNodes.slice(faqHeadingIndex + 1) : allNodes;

  const isLikelyQuestion = (text: string) =>
    /\?$/.test(text) ||
    /^(what|how|do|can|is|are|does|why|when|which)\b/i.test(text);

  const isQuestionNode = ($node: cheerio.Cheerio<any>) => {
    if ($node.is("h1, h2, h3, h4, h5, h6")) {
      const headingText = $node.text().trim().replace(/\s+/g, " ");
      return isLikelyQuestion(headingText);
    }

    if ($node.is("p")) {
      const strongText = $node
        .find("strong")
        .first()
        .text()
        .trim()
        .replace(/\s+/g, " ");
      return !!strongText && isLikelyQuestion(strongText);
    }

    return false;
  };

  nodesToParse.forEach((node) => {
    const $node = $(node);

    let question = "";
    let answer = "";

    if ($node.is("h1, h2, h3, h4, h5, h6")) {
      question = $node.text().trim().replace(/\s+/g, " ");
    } else if ($node.is("p")) {
      const $strong = $node.find("strong").first();
      if (!$strong.length) return;
      question = $strong.text().trim().replace(/\s+/g, " ");
      answer = $node.clone().children("strong").remove().end().text().trim();
    }

    if (!question || !isLikelyQuestion(question)) return;

    let $next = $node.next();
    while (
      $next.length &&
      !isQuestionNode($next) &&
      !$next.is("h1, h2, h3, h4, h5, h6")
    ) {
      const t = $next.text().trim();
      if (t) answer += (answer ? " " : "") + t;
      $next = $next.next();
    }

    answer = stripQuestionPrefixFromAnswer(question, answer).replace(
      /\s+/g,
      " ",
    );

    if (question && answer) faqs.push({ q: question, a: answer });
  });

  // dedupe by question
  const seen = new Set<string>();
  return faqs.filter(({ q }) => (seen.has(q) ? false : (seen.add(q), true)));
}

export default extractFaqFromHtml;
