import { editedPrompt } from "../content/prompt";
import { useState } from "react";

export default function HomePage() {
  // This is a client component only for copy button UX
  return (
    <main className="container">
      <header className="header">
        <div className="brand">
          <div className="logo" aria-hidden />
          <div>
            <div className="title">LM Arena AI</div>
            <div className="small">Edited assistant prompt</div>
          </div>
        </div>
        <span className="badge">v1</span>
      </header>

      <PromptCard />

      <p className="footer">
        Tip: Tweak the text in <code>content/prompt.ts</code> and redeploy.
      </p>
    </main>
  );
}

function PromptCard() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(editedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section className="card">
      <div className="cardHeader">
        <div className="cardTitle">System Prompt</div>
        <div className="actions">
          <button className="button" onClick={handleCopy}>
            Copy prompt
          </button>
          {copied && <span className="copyOk">Copied</span>}
        </div>
      </div>
      <div className="codeWrap">
        <pre className="code">{editedPrompt}</pre>
      </div>
    </section>
  );
}
