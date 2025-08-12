import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

const DEFAULT_MODEL = "llama-3.1-70b-versatile";
const apiKey = import.meta.env.VITE_GROQ_API_KEY;

function parseEmails(raw: string): string[] {
  return raw
    .split(/[;,\n]/)
    .map((e) => e.trim())
    .filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));
}

export default function EmailComposer() {
  const [recipientsRaw, setRecipientsRaw] = useState("");
  const [prompt, setPrompt] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [model] = useState(DEFAULT_MODEL);
  const [loading, setLoading] = useState(false);

  const recipients = useMemo(() => parseEmails(recipientsRaw), [recipientsRaw]);

  useEffect(() => {
    const saved = localStorage.getItem("groq_api_key");
    if (saved) setApiKey(saved);
    else {
      setApiKey(DEFAULT_GROQ_KEY);
      localStorage.setItem("groq_api_key", DEFAULT_GROQ_KEY);
    }
  }, []);

  async function handleGenerate() {
    if (!prompt.trim()) {
      toast.error("Please write a prompt for the email.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: DEFAULT_MODEL,
          temperature: 0.3,
          messages: [
            {
              role: "system",
              content:
                "You are a concise professional email writing assistant. Given a user prompt, craft a polished email. Respond strictly in JSON with keys 'subject' and 'body'. No markdown, no code blocks.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
        }),
      });

      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || `Groq API error (${res.status})`);
      }

      const data = await res.json();
      const content = data?.choices?.[0]?.message?.content ?? "";

      try {
        const parsed = JSON.parse(content);
        setSubject(parsed.subject || "");
        setBody(parsed.body || content || "");
      } catch {
        setSubject(subject || "Generated Email");
        setBody(content);
      }

      toast.success("Draft generated");
    } catch (e: any) {
      console.error(e);
      toast.error(e?.message || "Failed to generate email");
    } finally {
      setLoading(false);
    }
  }

  function handleSend() {
    if (!recipients.length) {
      toast.error("Add at least one valid recipient email.");
      return;
    }
    if (!subject.trim() || !body.trim()) {
      toast.error("Subject and body are required to send.");
      return;
    }

    const mailto = `mailto:${encodeURIComponent(recipients.join(","))}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  return (
    <section className="w-full">
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-b from-background to-muted/40">
          <CardTitle>Compose with AI</CardTitle>
          <CardDescription>
            Enter recipients and a prompt. Generate, edit, and send your email in seconds.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-2">
            <label className="text-sm font-medium" htmlFor="recipients">Recipients</label>
            <Input
              id="recipients"
              placeholder="e.g. alex@example.com, team@company.com"
              value={recipientsRaw}
              onChange={(e) => setRecipientsRaw(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Separate multiple emails with commas, semicolons, or new lines. Parsed: {recipients.length}
            </p>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium" htmlFor="prompt">Prompt for the email</label>
            <Textarea
              id="prompt"
              placeholder="Explain what the email should say, tone, key points, call-to-action, etc."
              rows={5}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <Button variant="hero" onClick={handleGenerate} disabled={loading}>
              {loading ? "Generating…" : "Generate email"}
            </Button>
          </div>

          <Separator />

          <div className="grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="subject">Subject</label>
              <Input
                id="subject"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="body">Email body</label>
              <Textarea
                id="body"
                rows={12}
                placeholder="Your generated email will appear here and is fully editable."
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between gap-3 flex-wrap">
              <p className="text-xs text-muted-foreground">
                Sending uses your default email client (mailto) for now.
              </p>
              <Button onClick={handleSend} disabled={!recipients.length || !subject || !body}>
                Send email
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
