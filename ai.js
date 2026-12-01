"use strict";

/**
 * Placeholder AI module for a 3-minute voice pitch → finished deck.
 *
 * Default path: deterministic 6-slide mock of the "即成" pitch. No network calls.
 *
 * To swap in a real model (speech-to-text + slide structure + layout):
 *   1. Set AI_API_KEY in the environment (see .env.example).
 *   2. Implement the marked section in callRealModel() below.
 */

const MOCK = {
  title: "即成",
  slides: [
    {
      kicker: "Hackathon Demo · 2026-12-02",
      title: "即成",
      lines: ["不用想，就能拿到成品", "A headless AI app"],
      notes: "開場先停兩秒，讓標題自己說話。接著用一句話說明：我們不做網站，做的是對話進、成品出的 Headless app。",
    },
    {
      kicker: "問題",
      title: "人性就是懶",
      lines: ["現在用 AI，還是要會寫 prompt", "還要註冊、開網站、切十個分頁", "真正的 AI 力量，只在少數人手上"],
      notes: "這裡對齊今天討論的第一個核心：人天生不想多想。不要攻擊現有工具，只要點出摩擦還在。",
    },
    {
      kicker: "解法",
      title: "對話進，成品出",
      lines: ["Headless：沒有畫面，只有對話框", "不用網站、不用登入、不用 email", "照片、語音、信件進去，成品直接回來"],
      notes: "用三個「不用」把 Headless 講清楚。可以補一句：user 不用想，就能拿到成品。",
    },
    {
      kicker: "怎麼做",
      title: "每個成品，都是一個 Nusa job",
      lines: ["Nusa / New Star 把算力包起來", "用戶只看到單價，例如 NT$ 8 / 份", "面向 agent，也吃得下 MCP"],
      notes: "強調用戶不用理解 GPU。他們只看到這份簡報多少錢；背後的算力由系統媒合。",
    },
    {
      kicker: "為什麼是現在",
      title: "小團隊就做得到",
      lines: ["Instinct、Poke 證明精簡團隊可以很快做出頭", "MCP 上的 AI call for me 幾乎還是空的", "投資人要的是小團隊、asset light、零燒錢"],
      notes: "案例點到為止，不要展開。重點是市場空缺，加上現在的融資敘事剛好站在我們這邊。",
    },
    {
      kicker: "下一步",
      title: "先交出看得到的成品",
      lines: ["今天這份 demo，就是證明", "小團隊、乾淨 cap table", "下一步：把算力包進每一個任務裡"],
      notes: "收在「看得到的成品」上，不要收在願景上。若被問下一步，就回到 Nusa 按件計價。",
    },
  ],
  provider: "mock",
};

function mockTransform(_input) {
  return JSON.parse(JSON.stringify(MOCK));
}

async function callRealModel(input) {
  // === SWAP IN A REAL MODEL HERE ===
  // Use process.env.AI_API_KEY to turn input.transcript into slides and notes.
  console.warn(
    "AI_API_KEY is set, but callRealModel() is still a stub. Returning mock output.",
  );
  const result = mockTransform(input);
  result.provider = "mock-stub-with-key";
  return result;
}

async function transform(input) {
  if (process.env.AI_API_KEY) {
    return callRealModel(input);
  }
  return mockTransform(input);
}

module.exports = { transform };
