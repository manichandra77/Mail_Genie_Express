import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <div>
      <Seo
        title="About – Mail Genie Express"
        description="Learn how Mail Genie Express generates, edits, and sends AI-crafted emails."
        canonicalPath="/about"
      />
      <main className="container py-10 space-y-8">
        <header>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">About Mail Genie Express</h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
            A fast, elegant tool to generate professional emails with AI, edit, and send in seconds.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>How it works</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>1. Add recipients and your prompt.</p>
              <p>2. Generate a draft using Groq’s fast LLMs.</p>
              <p>3. Edit the subject and body to fit your voice.</p>
              <p>4. Send via your default email client.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tech & AI</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>• React + Vite + Tailwind + shadcn UI</p>
              <p>• Groq Chat Completions API</p>
              <p>• Lightweight, responsive, keyboard-friendly</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security & Keys</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>• Your API key is stored locally in your browser.</p>
              <p>• For production, we recommend a secure backend (Supabase Edge Functions).</p>
              <p>• No keys are transmitted beyond Groq API calls you authorize.</p>
            </CardContent>
          </Card>
        </section>

        <Separator />

        <div className="flex items-center justify-between flex-wrap gap-3">
          <p className="text-sm text-muted-foreground">Ready to try it out?</p>
          <Link to="/generate"><Button variant="hero">Generate now</Button></Link>
        </div>
      </main>
    </div>
  );
}
