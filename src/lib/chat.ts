import chatPresetsData from "@/data/chat-presets.json";
import type { ChatPreset } from "@/types/portfolio";

const presets = chatPresetsData as ChatPreset[];

const FALLBACK_RESPONSE =
  "I can tell you about my skills, projects, journey, or how to contact me.";

export function getLocalChatResponse(input: string) {
  const normalized = input.trim().toLowerCase();

  if (!normalized) {
    return FALLBACK_RESPONSE;
  }

  const matchedPreset = presets.find((preset) =>
    preset.triggers.some((trigger) => normalized.includes(trigger.toLowerCase())),
  );

  return matchedPreset?.response ?? FALLBACK_RESPONSE;
}
