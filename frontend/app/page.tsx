"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ScrollCards from "@/components/landing/scroll-cards";
import { ArrowRight, Sparkles, Loader2, Code } from "lucide-react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [showWhatsNew, setShowWhatsNew] = useState(false);

  const router = useRouter();

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    try {
      const response = await fetch("http://localhost:4001/api/generate-schema", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || data.error || "Generation failed");
      }
      
      if (data.id) {
        router.push(`/builder/${data.id}`);
      } else {
        console.error("No project ID returned", data);
        setResult(data);
      }
    } catch (error: any) {
      console.error("Failed to generate", error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExport = async () => {
    if (!result) return;
    setIsExporting(true);
    try {
      const response = await fetch("http://localhost:4001/api/export/github", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ repoName: result.appName || "flowstate-app", schema: result }),
      });
      const data = await response.json();
      if (data.url) {
        window.open(data.url, '_blank');
      } else {
        alert("Export mocked successfully. Check backend console.");
      }
    } catch (error) {
      console.error("Failed to export", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main className="flex-1 relative">
      <div className="absolute top-6 right-8 z-50">
        <button onClick={() => setShowWhatsNew(true)} className="px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> What's new!
        </button>
      </div>

      {showWhatsNew && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-zinc-900 border border-white/10 p-8 rounded-2xl shadow-2xl max-w-2xl w-full relative animate-in fade-in zoom-in duration-200">
            <button onClick={() => setShowWhatsNew(false)} className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10">
              ✕
            </button>
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <Sparkles className="text-blue-400 w-8 h-8" /> 
              What we modified today
            </h2>
            <div className="space-y-4 text-white/80 text-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-400 mt-2.5 shrink-0" />
                <p><strong>Multi-Stage AI Pipeline Refactor:</strong> Fully implemented the 4-stage compiler pipeline (Intent → DB → API/Auth → UI → Refinement).</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-400 mt-2.5 shrink-0" />
                <p><strong>Mock Fallback Safety:</strong> Integrated Graceful Mock Generation Fallback for flawless demo execution during High API Load (Bypasses 503 & 429 errors).</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-pink-400 mt-2.5 shrink-0" />
                <p><strong>Environment Fixes:</strong> Bypassed <code>Redis</code> hard dependencies by mocking <code>BullQueue</code> to ensure seamless local operation.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-orange-400 mt-2.5 shrink-0" />
                <p><strong>Port Standardization:</strong> Resolved <code>EADDRINUSE</code> errors by migrating backend services and standardizing API calls to <code>port 4001</code>.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400 mt-2.5 shrink-0" />
                <p><strong>Builder UI Fixes:</strong> Re-linked essential missing React UI component dependencies (<code>Button</code> and Lucide Icons) for the dynamic Dashboard visualizer.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden min-h-[90vh] flex items-center justify-center">
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center w-full">

          <h1 className="text-6xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
            Build apps <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-pink-400 to-orange-400">at the speed of thought</span>
          </h1>
          
          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            A metadata-driven runtime that takes your ideas and dynamically generates a working application, from beautifully designed pages to robust backend APIs.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 max-w-3xl mx-auto">
            <div className="relative w-full flex items-center">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="e.g. Build me an inventory tracker..."
                className="w-full bg-black/40 border border-white/20 text-white px-8 py-5 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-[0_0_40px_rgba(255,255,255,0.05)] backdrop-blur-md"
              />
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt}
                className="absolute right-2 top-2 bottom-2 bg-white text-black px-8 rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2 disabled:opacity-50 disabled:hover:scale-100"
              >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Start building <ArrowRight className="w-5 h-5" /></>}
              </button>
            </div>
            {result && (
              <div className="mt-8 flex flex-col items-center gap-4 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                <button
                  onClick={handleExport}
                  disabled={isExporting}
                  className="bg-[#24292e] text-white px-8 py-4 rounded-full font-medium hover:bg-[#2f363d] transition-colors flex items-center gap-3 border border-white/10"
                >
                  {isExporting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Code className="w-5 h-5" />}
                  Export to GitHub
                </button>
                <div className="p-6 bg-black/40 border border-white/10 rounded-2xl text-left overflow-auto max-h-96 w-full backdrop-blur-md">
                  <h3 className="text-white font-medium mb-4 text-xl">Generated JSON Configuration:</h3>
                  <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Scroll Cards Section */}
      <section className="relative z-10 bg-black/40 backdrop-blur-xl border-t border-white/10">
        <ScrollCards />
      </section>
      
    </main>
  );
}
