import type { AiProtocol } from "../types";

type ProtocolLabel = { zh: string; en: string; tw: string };
const protocolLabels: Record<AiProtocol, ProtocolLabel> = {
  "openai-responses": { zh: "OpenAI Responses", en: "OpenAI Responses", tw: "OpenAI Responses" },
  "anthropic-messages": { zh: "Anthropic Messages", en: "Anthropic Messages", tw: "Anthropic Messages" },
};

// Server data can include a protocol introduced by another application version.
export function aiProtocolLabel(protocol: string | null | undefined): ProtocolLabel {
  if (protocol && Object.hasOwn(protocolLabels, protocol)) return protocolLabels[protocol as AiProtocol];
  return protocol
    ? { zh: protocol, en: protocol, tw: protocol }
    : { zh: "未知协议", en: "Unknown protocol", tw: "未知協議" };
}
