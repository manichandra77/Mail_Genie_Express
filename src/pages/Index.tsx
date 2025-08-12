import EmailComposer from "@/components/EmailComposer";

const Index = () => {
  return (
    <div>
      <header className="container py-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          AI Email Generator & Sender
        </h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
          Generate polished emails with AI, edit instantly, and send to multiple recipients.
        </p>
      </header>
      <main className="container pb-16">
        <EmailComposer />
      </main>
    </div>
  );
};

export default Index;
