"use client";
import { useState } from "react";
export default function Home() {
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ wordCount: "", genre: "", pointOfView: "", dialogueStyle: "", submissionTarget: "" });
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setOutput(""); try { const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); const data = await res.json(); setOutput(data.result || "No output."); } catch { setOutput("Error."); } finally { setLoading(false); } };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setForm({ ...form, [e.target.name]: e.target.value }); };
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: "hsl(330deg, 70%, 65%)" }}>📄 Manuscript Formatter</h1>
        <p className="text-gray-400 text-center mb-8">Get industry-standard manuscript formatting specs and guidance</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Word Count</label>
            <select name="wordCount" value={form.wordCount} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-400">
              <option value="">Select word count</option>
              {["Under 30,000","30,000-50,000","50,000-70,000","70,000-90,000","90,000-120,000","120,000+"].map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Genre</label>
            <select name="genre" value={form.genre} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-400">
              <option value="">Select genre</option>
              {["Literary Fiction","Commercial Fiction","Romance","Mystery/Thriller","Science Fiction/Fantasy","Young Adult","Memoir","Historical Fiction"].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Point of View</label>
            <select name="pointOfView" value={form.pointOfView} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-400">
              <option value="">Select POV</option>
              <option value="First Person (Single)">First Person (Single)</option>
              <option value="First Person (Multiple)">First Person (Multiple)</option>
              <option value="Third Person Limited">Third Person Limited</option>
              <option value="Third Person Omniscient">Third Person Omniscient</option>
              <option value="Second Person">Second Person</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Dialogue Style</label>
            <select name="dialogueStyle" value={form.dialogueStyle} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-400">
              <option value="">Select dialogue style</option>
              <option value="Standard American">Standard American</option>
              <option value="British English">British English</option>
              <option value="Heavily Dialected">Heavily Dialected</option>
              <option value="Minimal Dialogue">Minimal Dialogue</option>
              <option value="High Dialogue Volume">High Dialogue Volume</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Submission Target</label>
            <select name="submissionTarget" value={form.submissionTarget} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-400">
              <option value="">Select target</option>
              <option value="Traditional Publisher (Agent)">Traditional Publisher (Agent)</option>
              <option value="Traditional Publisher (Direct)">Traditional Publisher (Direct)</option>
              <option value="Small Press">Small Press</option>
              <option value="Self-Publishing">Self-Publishing</option>
              <option value="Literary Magazine">Literary Magazine</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(330deg, 70%, 55%)" }}>
            {loading ? "Formatting..." : "Generate Formatting Guide"}
          </button>
        </form>
        {output && <div className="mt-8 bg-gray-800/80 border border-gray-700 rounded-xl p-6"><h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(330deg, 70%, 65%)" }}>Manuscript Formatting Guide</h2><pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono">{output}</pre></div>}
      </div>
    </main>
  );
}
