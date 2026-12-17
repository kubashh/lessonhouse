import { useEffect, useState } from "react";
import { api, type Person } from "./client";

type DirectMessage = { id: number; sender: string; body: string; stamp: number };

export default function DirectMessages({ contacts, teacher }: { contacts: Person[]; teacher: boolean }) {
  const [recipient, setRecipient] = useState("");
  const selectedContact = contacts.find((contact) => contact.name === recipient);
  return (
    <section className="mb-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2>
          {teacher ? "Students" : "Teachers"} · {contacts.length}
        </h2>
        <select
          aria-label="Direct messages"
          value={selectedContact?.name ?? ""}
          onChange={(event) => setRecipient(event.target.value)}
        >
          <option value="">Choose someone to message</option>
          {contacts.map((contact) => (
            <option key={contact.name}>{contact.name}</option>
          ))}
        </select>
      </div>
      {selectedContact && <Conversation key={recipient} recipient={recipient} />}
    </section>
  );
}

function Conversation({ recipient }: { recipient: string }) {
  const [messages, setMessages] = useState<DirectMessage[]>([]);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  useEffect(() => {
    let closed = false;
    let refreshTimer: number;
    async function refreshConversation() {
      try {
        const result = await api("conversation", { name: recipient });
        if (!closed) setMessages(result.messages);
      } catch (reason) {
        if (!closed) setError(String(reason));
      } finally {
        if (!closed) refreshTimer = window.setTimeout(refreshConversation, 2500);
      }
    }
    refreshConversation();
    return () => {
      closed = true;
      clearTimeout(refreshTimer);
    };
  }, [recipient]);
  return (
    <>
      <p>Private messages with {recipient}</p>
      <div className="flex flex-col-reverse max-h-64 overflow-auto gap-3 my-4">
        {messages.map((message) => (
          <div key={message.id} className="wrap-anywhere whitespace-pre-wrap">
            <b>{message.sender}</b> · {new Date(message.stamp).toLocaleString()}
            <br />
            {message.body}
          </div>
        ))}
      </div>
      {error && <p role="alert">{error}</p>}
      <form
        className="flex gap-2"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          setSending(true);
          try {
            const result = await api("message", { name: recipient, body: new FormData(form).get("body") });
            setMessages(result.messages);
            form.reset();
            setError("");
          } catch (reason) {
            setError(String(reason));
          } finally {
            setSending(false);
          }
        }}
      >
        <input
          name="body"
          placeholder="Write a private message…"
          maxLength={2000}
          required
          readOnly={sending}
        />
        <button className="primary" disabled={sending}>
          Send
        </button>
      </form>
    </>
  );
}
