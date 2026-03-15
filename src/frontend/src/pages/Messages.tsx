import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { MessageSquare, Phone, Send, Video } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetConversations,
  useGetMessages,
  useSendMessage,
} from "../hooks/useQueries";

function truncatePrincipal(p: string) {
  if (p.length <= 12) return p;
  return `${p.slice(0, 6)}...${p.slice(-4)}`;
}

// Deterministic gradient from a string
function avatarGradient(str: string) {
  const gradients = [
    "linear-gradient(135deg, oklch(0.74 0.19 195) 0%, oklch(0.6 0.2 230) 100%)",
    "linear-gradient(135deg, oklch(0.72 0.18 280) 0%, oklch(0.58 0.22 300) 100%)",
    "linear-gradient(135deg, oklch(0.80 0.16 65) 0%, oklch(0.65 0.18 45) 100%)",
    "linear-gradient(135deg, oklch(0.65 0.2 155) 0%, oklch(0.55 0.18 175) 100%)",
    "linear-gradient(135deg, oklch(0.68 0.19 30) 0%, oklch(0.58 0.2 15) 100%)",
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++)
    hash = (hash * 31 + str.charCodeAt(i)) & 0xffffff;
  return gradients[hash % gradients.length];
}

export function Messages() {
  const { identity } = useInternetIdentity();
  const myPrincipal = identity?.getPrincipal().toString() ?? "";
  const { data: conversations = [], isLoading } = useGetConversations();
  const [selectedId, setSelectedId] = useState<bigint | null>(null);
  const [msgText, setMsgText] = useState("");
  const sendMessage = useSendMessage();

  const selectedConvo = conversations.find((c) => c.id === selectedId) ?? null;
  const { data: messages = [], isLoading: msgsLoading } =
    useGetMessages(selectedId);

  const otherParticipant = (convo: (typeof conversations)[number]) => {
    const other = convo.participants.find((p) => p.toString() !== myPrincipal);
    return other?.toString() ?? convo.participants[0].toString();
  };

  const handleSend = async () => {
    if (!msgText.trim() || !selectedConvo) return;
    const recipient = otherParticipant(selectedConvo);
    try {
      await sendMessage.mutateAsync({ recipient, content: msgText.trim() });
      setMsgText("");
    } catch {
      toast.error("Failed to send message");
    }
  };

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Conversations sidebar */}
      <aside
        className="w-full md:w-80 flex flex-col shrink-0 border-r"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.09 0.008 265) 0%, oklch(0.075 0.006 268) 100%)",
          borderColor: "oklch(0.18 0.011 263)",
        }}
      >
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{ borderBottom: "1px solid oklch(0.16 0.01 265)" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "oklch(0.74 0.19 195 / 0.15)" }}
            >
              <MessageSquare
                className="h-4 w-4"
                style={{ color: "oklch(0.78 0.19 195)" }}
              />
            </div>
            <h1 className="font-display text-lg font-bold tracking-tight">
              Messages
            </h1>
          </div>
          <Button
            size="sm"
            data-ocid="messages.open_modal_button"
            className="rounded-xl text-xs gap-1.5 h-8 px-3 font-medium btn-gradient text-primary-foreground border-0"
          >
            <MessageSquare className="h-3 w-3" />
            New
          </Button>
        </div>

        <ScrollArea className="flex-1">
          {isLoading ? (
            <div data-ocid="messages.loading_state" className="p-3 space-y-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-3 p-3">
                  <Skeleton
                    className="h-11 w-11 rounded-full"
                    style={{ background: "oklch(0.16 0.01 265)" }}
                  />
                  <div className="flex-1 space-y-2">
                    <Skeleton
                      className="h-3 w-28"
                      style={{ background: "oklch(0.16 0.01 265)" }}
                    />
                    <Skeleton
                      className="h-2.5 w-44"
                      style={{ background: "oklch(0.14 0.009 265)" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : conversations.length === 0 ? (
            <div
              data-ocid="messages.empty_state"
              className="flex flex-col items-center justify-center h-56 gap-3 text-center px-6"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background: "oklch(0.74 0.19 195 / 0.08)",
                  border: "1px solid oklch(0.74 0.19 195 / 0.15)",
                }}
              >
                <MessageSquare
                  className="h-6 w-6"
                  style={{ color: "oklch(0.74 0.19 195 / 0.6)" }}
                />
              </div>
              <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
                No conversations yet
              </p>
            </div>
          ) : (
            <div className="p-2 space-y-0.5">
              {conversations.map((convo, i) => {
                const other = otherParticipant(convo);
                const lastMsg = convo.messages[convo.messages.length - 1];
                const isSelected = convo.id === selectedId;
                const grad = avatarGradient(other);
                return (
                  <button
                    type="button"
                    key={convo.id.toString()}
                    data-ocid={`messages.item.${i + 1}`}
                    onClick={() => setSelectedId(convo.id)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200"
                    style={{
                      background: isSelected
                        ? "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.12) 0%, oklch(0.74 0.19 195 / 0.06) 100%)"
                        : "transparent",
                      border: isSelected
                        ? "1px solid oklch(0.74 0.19 195 / 0.2)"
                        : "1px solid transparent",
                    }}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-11 w-11">
                        <AvatarFallback
                          className="text-white text-xs font-bold"
                          style={{ background: grad }}
                        >
                          {other.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      {/* Online dot */}
                      <span
                        className="absolute bottom-0 right-0 w-3 h-3 rounded-full"
                        style={{
                          background: "oklch(0.7 0.2 155)",
                          border: "2px solid oklch(0.09 0.008 265)",
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-semibold truncate"
                        style={{
                          color: isSelected
                            ? "oklch(0.78 0.19 195)"
                            : "oklch(0.92 0.005 250)",
                        }}
                      >
                        {truncatePrincipal(other)}
                      </p>
                      {lastMsg && (
                        <p
                          className="text-xs truncate mt-0.5"
                          style={{ color: "oklch(0.48 0.014 255)" }}
                        >
                          {lastMsg.content}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </aside>

      {/* Message thread */}
      <div
        className={`flex-1 flex-col ${selectedConvo ? "flex" : "hidden md:flex"}`}
        style={{ background: "oklch(0.08 0.006 265)" }}
      >
        {selectedConvo ? (
          <>
            {/* Thread header */}
            <div
              className="px-5 py-3.5 flex items-center justify-between"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.1 0.008 263) 0%, oklch(0.085 0.007 265) 100%)",
                borderBottom: "1px solid oklch(0.16 0.01 265)",
              }}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback
                      className="text-white text-xs font-bold"
                      style={{
                        background: avatarGradient(
                          otherParticipant(selectedConvo),
                        ),
                      }}
                    >
                      {otherParticipant(selectedConvo)
                        .slice(0, 2)
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full"
                    style={{
                      background: "oklch(0.7 0.2 155)",
                      border: "2px solid oklch(0.1 0.008 263)",
                    }}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    {truncatePrincipal(otherParticipant(selectedConvo))}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.7 0.2 155)" }}
                  >
                    Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Link to="/call">
                  <Button
                    variant="ghost"
                    size="icon"
                    data-ocid="messages.call.button"
                    className="rounded-xl h-9 w-9 transition-colors"
                    style={{ color: "oklch(0.65 0.015 255)" }}
                  >
                    <Phone className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/video-call">
                  <Button
                    variant="ghost"
                    size="icon"
                    data-ocid="messages.video.button"
                    className="rounded-xl h-9 w-9 transition-colors"
                    style={{ color: "oklch(0.65 0.015 255)" }}
                  >
                    <Video className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-5">
              {msgsLoading ? (
                <div
                  data-ocid="messages.thread.loading_state"
                  className="space-y-3"
                >
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`flex ${i % 2 === 0 ? "justify-end" : "justify-start"}`}
                    >
                      <Skeleton
                        className="h-10 w-52 rounded-2xl"
                        style={{ background: "oklch(0.14 0.009 265)" }}
                      />
                    </div>
                  ))}
                </div>
              ) : messages.length === 0 ? (
                <div
                  data-ocid="messages.thread.empty_state"
                  className="flex flex-col items-center justify-center h-40 gap-2"
                >
                  <p
                    className="text-sm"
                    style={{ color: "oklch(0.48 0.014 255)" }}
                  >
                    No messages yet. Say hello! 👋
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {messages.map((msg) => {
                    const isMine = msg.sender.toString() === myPrincipal;
                    return (
                      <div
                        key={msg.id.toString()}
                        className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className="max-w-xs px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                          style={{
                            background: isMine
                              ? "linear-gradient(135deg, oklch(0.78 0.19 195) 0%, oklch(0.65 0.21 200) 100%)"
                              : "linear-gradient(135deg, oklch(0.145 0.011 262) 0%, oklch(0.12 0.009 266) 100%)",
                            color: isMine
                              ? "oklch(0.07 0.01 200)"
                              : "oklch(0.9 0.005 250)",
                            borderRadius: isMine
                              ? "1rem 1rem 0.25rem 1rem"
                              : "1rem 1rem 1rem 0.25rem",
                            boxShadow: isMine
                              ? "0 2px 12px oklch(0.74 0.19 195 / 0.25)"
                              : "0 1px 4px oklch(0 0 0 / 0.3)",
                          }}
                        >
                          {msg.content}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>

            {/* Input area */}
            <div
              className="px-4 py-3 flex items-center gap-3"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.085 0.007 265) 0%, oklch(0.1 0.008 263) 100%)",
                borderTop: "1px solid oklch(0.16 0.01 265)",
              }}
            >
              <div className="flex-1 relative">
                <Input
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type a message..."
                  data-ocid="messages.input"
                  className="rounded-2xl text-sm pr-4 py-3 h-11"
                  style={{
                    background: "oklch(0.13 0.009 265)",
                    border: "1px solid oklch(0.22 0.013 263)",
                    color: "oklch(0.92 0.005 250)",
                  }}
                />
              </div>
              <Button
                onClick={handleSend}
                disabled={!msgText.trim() || sendMessage.isPending}
                data-ocid="messages.submit_button"
                size="icon"
                className="rounded-2xl h-11 w-11 shrink-0 btn-gradient border-0 text-primary-foreground"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-5">
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center"
              style={{
                background: "oklch(0.74 0.19 195 / 0.06)",
                border: "1px solid oklch(0.74 0.19 195 / 0.12)",
              }}
            >
              <MessageSquare
                className="h-9 w-9"
                style={{ color: "oklch(0.74 0.19 195 / 0.5)" }}
              />
            </div>
            <div className="text-center">
              <p className="font-semibold mb-1">Select a conversation</p>
              <p className="text-sm" style={{ color: "oklch(0.48 0.014 255)" }}>
                Choose from the left to start chatting
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
