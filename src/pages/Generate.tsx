import { Seo } from "@/components/Seo";
import EmailComposer from "@/components/EmailComposer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function GeneratePage() {
  return (
    <div>
      <Seo
        title="Generate Email – Mail Genie Express"
        description="Create professional emails with AI, edit instantly, and send to multiple recipients."
        canonicalPath="/generate"
      />
      <main className="container py-10 space-y-6">
        <header className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">AI Email Generator</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Turn your idea into a polished email. Generate with AI, refine, and send.
          </p>
        </header>
        <EmailComposer />
        <div className="flex justify-end">
          <Link to="/about"><Button variant="ghost">How it works</Button></Link>
        </div>
      </main>
    </div>
  );
}
