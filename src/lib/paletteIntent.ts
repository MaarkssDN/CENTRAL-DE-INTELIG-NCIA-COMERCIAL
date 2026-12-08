export const OPEN_COMMAND_PALETTE_EVENT = 'atlas:open-command-palette';
export const OPEN_AI_CHAT_EVENT = 'atlas:open-ai-chat';

export type PaletteIntent =
  | { type: 'open-create' }
  | { type: 'prefill-search'; value: string };
