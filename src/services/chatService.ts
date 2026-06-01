import type { CategoryId, Message } from "@/types/chat";

export type ChatServiceRequest = {
  message: string;
  categoryId: CategoryId;
  history: Message[];
};

export async function sendChatMessage(request: ChatServiceRequest): Promise<string> {
  void request;

  return Promise.resolve(
    "This is a dummy response from the Company Investment Bank AI assistant. API integration coming soon."
  );
}
