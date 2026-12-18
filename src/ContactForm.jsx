import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send message.");
      }

      setStatus("Your message was sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input
        type="text"
        placeholder="Your Name"
        aria-label="Your Name"
        value={name}
        maxLength={100}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Your Email"
        aria-label="Your Email"
        value={email}
        maxLength={254}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <textarea
        placeholder="Your Message"
        aria-label="Your Message"
        value={message}
        maxLength={2000}
        onChange={(e) => setMessage(e.target.value)}
        required
      />

      <button type="submit" disabled={sending}>
        {sending ? "Sending..." : "Send Message"}
      </button>

      <p role="status">{status}</p>
    </form>
  );
}