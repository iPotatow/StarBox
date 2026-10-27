import assert from "node:assert/strict";
import test from "node:test";
import { aiProtocolLabel } from "../.test-build/client/src/lib/ai-protocol.js";

test("AI settings labels tolerate services from older and newer deployments", () => {
  assert.equal(aiProtocolLabel("openai-responses").zh, "OpenAI Responses");
  assert.equal(aiProtocolLabel("anthropic-messages").tw, "Anthropic Messages");
  for (const protocol of ["openai-compatible", "google-gemini", "future-protocol", "constructor", "__proto__"]) {
    assert.deepEqual(aiProtocolLabel(protocol), { zh: protocol, en: protocol, tw: protocol });
  }
  for (const protocol of [undefined, null, ""]) {
    assert.deepEqual(aiProtocolLabel(protocol), { zh: "未知协议", en: "Unknown protocol", tw: "未知協議" });
  }
});
