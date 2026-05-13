import * as cheerio from "cheerio";

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeText(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function stripQuestionLabel(text: string) {
  return normalizeText(text)
    .replace(/^(q(?:uestion)?)[\s.:：-]*/i, "")
    .trim();
}

function stripAnswerLabel(text: string) {
  return normalizeText(text)
    .replace(/^(a(?:nswer)?)[\s.:：-]*/i, "")
    .trim();
}

function isLikelyQuestion(text: string) {
  return (
    /\?$/.test(text) ||
    /^(what|how|do|can|is|are|does|did|why|when|which|who|will|should|could|would)\b/i.test(
      text,
    )
  );
}

function dedupeFaqs(faqs: Array<{ q: string; a: string }>) {
  const seen = new Set<string>();
  return faqs.filter(({ q }) => {
    const key = q.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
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

function extractFaqFromSection($: cheerio.CheerioAPI) {
  const blockNodes = $("h1, h2, h3, h4, h5, h6, p, li").toArray();
  const faqHeadingIndex = blockNodes.findIndex((node) => {
    const $node = $(node);
    if (!$node.is("h1, h2, h3, h4, h5, h6")) return false;
    const text = normalizeText($node.text()).toLowerCase();
    return /(frequently asked questions|faqs?)/i.test(text);
  });

  if (faqHeadingIndex < 0) return [];

  const faqs: Array<{ q: string; a: string }> = [];
  let currentQuestion = "";
  let currentAnswerParts: string[] = [];
  let seenFirstQuestion = false;

  const flushCurrentFaq = () => {
    const answer = stripQuestionPrefixFromAnswer(
      currentQuestion,
      currentAnswerParts.join(" "),
    );

    if (currentQuestion && answer) {
      faqs.push({
        q: normalizeText(currentQuestion),
        a: normalizeText(answer),
      });
    }

    currentQuestion = "";
    currentAnswerParts = [];
  };

  for (const node of blockNodes.slice(faqHeadingIndex + 1)) {
    const $node = $(node);
    const text = normalizeText($node.text());

    if (!text) continue;

    if (
      seenFirstQuestion &&
      $node.is("h1, h2, h3, h4, h5, h6") &&
      !/(frequently asked questions|faqs?)/i.test(text)
    ) {
      break;
    }

    if (/^(q(?:uestion)?)[\s.:：-]*/i.test(text)) {
      if (currentQuestion) flushCurrentFaq();
      currentQuestion = stripQuestionLabel(text);
      seenFirstQuestion = true;
      continue;
    }

    if (!currentQuestion) continue;

    if (/^(a(?:nswer)?)[\s.:：-]*/i.test(text)) {
      currentAnswerParts.push(stripAnswerLabel(text));
      continue;
    }

    if (isLikelyQuestion(text)) {
      flushCurrentFaq();
      currentQuestion = text;
      seenFirstQuestion = true;
      continue;
    }

    currentAnswerParts.push(text);
  }

  if (currentQuestion) flushCurrentFaq();

  return dedupeFaqs(faqs);
}

function extractGenericFaq($: cheerio.CheerioAPI) {
  const faqs: Array<{ q: string; a: string }> = [];
  const allNodes = $("h1, h2, h3, h4, h5, h6, p").toArray();

  const isQuestionNode = ($node: cheerio.Cheerio<any>) => {
    const text = normalizeText($node.text());
    if (!text) return false;

    if ($node.is("h1, h2, h3, h4, h5, h6")) {
      return isLikelyQuestion(text);
    }

    const strongText = normalizeText($node.find("strong").first().text());
    return isLikelyQuestion(stripQuestionLabel(strongText || text));
  };

  allNodes.forEach((node) => {
    const $node = $(node);
    const nodeText = normalizeText($node.text());

    if (!nodeText) return;

    let question = "";
    let answer = "";

    if ($node.is("h1, h2, h3, h4, h5, h6")) {
      question = nodeText;
    } else if ($node.is("p")) {
      const strongText = normalizeText($node.find("strong").first().text());
      const candidate = stripQuestionLabel(strongText || nodeText);
      if (!candidate || !isLikelyQuestion(candidate)) return;

      question = candidate;
      answer = stripAnswerLabel(nodeText).replace(
        new RegExp(`^${escapeRegExp(question)}\\s*`, "i"),
        "",
      );
    }

    if (!question || !isLikelyQuestion(question)) return;

    let $next = $node.next();
    while (
      $next.length &&
      !$next.is("h1, h2, h3, h4, h5, h6") &&
      !isQuestionNode($next)
    ) {
      const nextText = normalizeText($next.text());
      if (nextText) answer += (answer ? " " : "") + stripAnswerLabel(nextText);
      $next = $next.next();
    }

    answer = normalizeText(stripQuestionPrefixFromAnswer(question, answer));

    if (question && answer) {
      faqs.push({ q: question, a: answer });
    }
  });

  return dedupeFaqs(faqs);
}

function extractFaqFromHtml(html: string) {
  const $ = cheerio.load(html || "");
  const faqSectionFaqs = extractFaqFromSection($);
  if (faqSectionFaqs.length) return faqSectionFaqs;

  return extractGenericFaq($);
}

export default extractFaqFromHtml;
