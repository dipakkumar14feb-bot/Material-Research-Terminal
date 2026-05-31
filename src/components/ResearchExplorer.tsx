import React, { useState } from "react";
import { FileText, Upload, Plus, Search, BookOpen, Database, BrainCircuit, Activity, Trash2, Microscope, Network, ExternalLink, Globe, Check, Download } from "lucide-react";
import { ResearchPaper, ExtractedProperty } from "../types";
import { cn } from "../lib/utils";
import { KnowledgeGraph } from "./KnowledgeGraph";

interface ResearchExplorerProps {
  papers: ResearchPaper[];
  extractedData: ExtractedProperty[];
  onUpload: (files: FileList) => void;
  onRemovePaper: (id: string) => void;
  onAddPaper?: (paper: { title: string; author?: string; year?: string; content: string }) => void;
}

export const ResearchExplorer: React.FC<ResearchExplorerProps> = ({ papers, extractedData, onUpload, onRemovePaper, onAddPaper }) => {
  const [activeView, setActiveView] = useState<'papers' | 'database' | 'graph' | 'scholar'>('papers');
  const [searchQuery, setSearchQuery] = useState("");
  const [scholarSearchQuery, setScholarSearchQuery] = useState("");
  const [scholarResults, setScholarResults] = useState<{title: string; author?: string; year?: string; source?: string; link?: string; content: string}[]>([]);
  const [isSearchingScholar, setIsSearchingScholar] = useState(false);
  const [scholarError, setScholarError] = useState("");
  const [scholarProvider, setScholarProvider] = useState<"serpapi" | "gemini" | "offline" | "">("");
  const [scholarWarning, setScholarWarning] = useState("");

  const handleScholarSearch = async () => {
    if (!scholarSearchQuery.trim() || isSearchingScholar) return;
    setIsSearchingScholar(true);
    setScholarError("");
    setScholarProvider("");
    setScholarWarning("");
    try {
      const resp = await fetch("/api/scholar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: scholarSearchQuery })
      });
      if (!resp.ok) {
        let errMsg = `Uplink error: ${resp.status}`;
        try {
          const errData = await resp.json();
          if (errData && errData.error) {
            errMsg = `Uplink error: ${errData.error}`;
          }
        } catch (e) {
          if (resp.statusText) {
            errMsg = `Uplink error: ${resp.statusText} (${resp.status})`;
          } else {
            errMsg = `Uplink error: Internal Server Error (${resp.status})`;
          }
        }
        throw new Error(errMsg);
      }
      const data = await resp.json();
      if (data.warning) {
        setScholarWarning(data.warning);
      }
      if (data.papers) {
        setScholarResults(data.papers);
        setScholarProvider(data.provider || "gemini");
      } else {
        setScholarResults([]);
        setScholarError("No academic literature indexes retrieved.");
      }
    } catch (err: any) {
      console.error(err);
      setScholarError(err.message || "Uplink handshake failed");
    } finally {
      setIsSearchingScholar(false);
    }
  };

  const handleExportToCSV = () => {
    if (scholarResults.length === 0) return;

    const escapeCSV = (val: string) => {
      if (val === undefined || val === null) return '';
      const stringified = String(val);
      if (stringified.includes(',') || stringified.includes('"') || stringified.includes('\n') || stringified.includes('\r')) {
        return `"${stringified.replace(/"/g, '""')}"`;
      }
      return stringified;
    };

    const headers = ["Title", "Authors", "Year", "Source", "URL", "Abstract/Summary"];
    const rows = scholarResults.map(paper => [
      paper.title,
      paper.author || '',
      paper.year || '',
      paper.source || 'Scholar Index',
      paper.link || '',
      paper.content
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(','),
      ...rows.map(row => row.map(escapeCSV).join(','))
    ].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `scholar_search_${scholarSearchQuery.trim().replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'export'}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredPapers = papers.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredData = extractedData.filter(d => 
    d.material.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.property.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg shadow-2xl flex flex-col h-[700px] overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-[var(--border-color)] bg-[var(--bg-primary)] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <BookOpen size={20} className="text-[var(--accent-primary)]" />
          <div>
            <h2 className="text-xs font-display font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] text-glow">Semantic Engineering Archive</h2>
            <p className="text-[10px] text-[var(--text-muted)] font-mono mt-0.5 uppercase">Offline Multiphysics Repository</p>
          </div>
        </div>

        <div className="flex gap-2 p-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded">
          <button 
            onClick={() => setActiveView('papers')}
            className={cn(
              "px-4 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all",
              activeView === 'papers' ? "bg-[var(--accent-primary)] text-white shadow-lg" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            Papers
          </button>
          <button 
            onClick={() => setActiveView('database')}
            className={cn(
              "px-4 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all",
              activeView === 'database' ? "bg-[var(--accent-primary)] text-white shadow-lg" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            Database
          </button>
          <button 
            onClick={() => setActiveView('graph')}
            className={cn(
              "px-4 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all",
              activeView === 'graph' ? "bg-[var(--accent-primary)] text-white shadow-lg" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            Graph
          </button>
          <button 
            onClick={() => setActiveView('scholar')}
            className={cn(
              "px-4 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all border border-purple-500/10",
              activeView === 'scholar' ? "bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-lg" : "text-[var(--text-muted)] hover:text-purple-300"
            )}
          >
            Scholar Search
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Controls & Upload */}
        <div className="w-1/3 border-r border-[var(--border-color)] p-6 space-y-8 bg-[var(--bg-primary)]">
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-[var(--text-muted)] flex items-center gap-2">
               <Upload size={12} /> Knowledge Ingestion Routine
            </h3>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[var(--border-color)] hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/5 transition-all cursor-pointer rounded-lg bg-[var(--bg-secondary)] group">
              <Plus className="text-[var(--border-color)] group-hover:text-[var(--accent-primary)] mb-2" size={24} />
              <span className="text-[10px] text-[var(--text-muted)] uppercase font-bold group-hover:text-[var(--accent-primary)]">Ingest Scientific Literature</span>
              <span className="text-[8px] text-[var(--text-muted)] mt-1 opacity-50">PDF, DOCX, CSV supported</span>
              <input type="file" multiple className="hidden" onChange={(e) => e.target.files && onUpload(e.target.files)} />
            </label>
          </div>

          <div className="space-y-4 pt-8 border-t border-[var(--border-color)]">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-[var(--text-muted)] flex items-center gap-2">
               <BrainCircuit size={12} /> Neural State
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-[var(--bg-secondary)] p-3 border border-[var(--border-color)] rounded">
                <span className="text-[9px] text-[var(--text-muted)] uppercase">Memory Purity</span>
                <span className="text-[10px] text-green-500 font-bold tabular-nums">98.4%</span>
              </div>
              <div className="flex justify-between items-center bg-[var(--bg-secondary)] p-3 border border-[var(--border-color)] rounded">
                <span className="text-[9px] text-[var(--text-muted)] uppercase">Vector Nodes</span>
                <span className="text-[10px] text-[var(--accent-primary)] font-bold tabular-nums">{papers.length * 42}</span>
              </div>
              <div className="flex justify-between items-center bg-[var(--bg-secondary)] p-3 border border-[var(--border-color)] rounded">
                <span className="text-[9px] text-[var(--text-muted)] uppercase">Active Entities</span>
                <span className="text-[10px] text-emerald-500 font-bold tabular-nums">{extractedData.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar bg-[var(--bg-tertiary)]/30">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={14} />
            <input 
              type="text" 
              placeholder="QUERY ARCHIVE INFRASTRUCTURE..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded py-2 pl-9 pr-4 text-xs font-mono focus:outline-none focus:border-[var(--accent-primary)]/50 text-[var(--text-primary)]"
            />
          </div>

          {activeView === 'papers' ? (
            <div className="grid grid-cols-1 gap-4">
              {filteredPapers.map(paper => (
                <div key={paper.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-4 flex gap-4 items-start group hover:border-[var(--border-hover)] transition-all rounded">
                  <div className="p-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded shadow-inner">
                    <FileText size={20} className={paper.status === 'learned' ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] truncate uppercase">{paper.title}</h4>
                      <button onClick={() => onRemovePaper(paper.id)} className="text-[var(--text-muted)] hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 size={12} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                       <span className="text-[9px] text-[var(--text-muted)] font-mono italic text-opacity-70">AUTHOR: {paper.author || "N/A"}</span>
                       <span className="text-[9px] text-[var(--text-muted)] font-mono italic text-opacity-70">YEAR: {paper.year || "N/A"}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className={cn(
                        "text-[8px] font-bold px-2 py-0.5 border rounded-sm uppercase tracking-widest",
                        paper.status === 'learned' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-yellow-500/10 border-yellow-500/20 text-yellow-500"
                      )}>
                        {paper.status}
                      </span>
                      {paper.status === 'learned' && (
                        <div className="flex gap-1 h-1 w-12 items-center">
                          <div className="h-full bg-[var(--accent-primary)]/40 w-1/4 rounded-full" />
                          <div className="h-full bg-[var(--accent-primary)]/40 w-1/4 rounded-full" />
                          <div className="h-full bg-[var(--accent-primary)]/40 w-1/4 rounded-full" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {filteredPapers.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-[var(--text-muted)]">
                   <Microscope size={48} className="mb-4 opacity-10" />
                   <span className="text-[10px] uppercase font-bold tracking-[0.2em]">No Documents Detected</span>
                </div>
              )}
            </div>
          ) : activeView === 'database' ? (
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded p-4 font-mono overflow-auto shadow-inner">
              <table className="w-full text-left text-[10px]">
                <thead className="border-b border-[var(--border-color)]">
                  <tr className="uppercase text-[var(--text-muted)] tracking-widest leading-loose">
                    <th className="pb-2 font-bold pl-2">Material</th>
                    <th className="pb-2 font-bold">Property</th>
                    <th className="pb-2 font-bold">Value</th>
                    <th className="pb-2 font-bold pr-2">Reference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {filteredData.map((data, i) => (
                    <tr key={i} className="hover:bg-[var(--bg-tertiary)] transition-colors group">
                      <td className="py-3 pl-2 text-[var(--accent-primary)] font-bold">{data.material}</td>
                      <td className="py-3 text-[var(--text-secondary)]">{data.property}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded font-bold text-[var(--text-primary)] tabular-nums">
                          {data.value} {data.unit}
                        </span>
                      </td>
                      <td className="py-3 pr-2 text-[var(--text-muted)] text-[9px] italic group-hover:text-[var(--accent-primary)]/50 transition-colors">
                        {papers.find(p => p.id === data.sourceId)?.title.substring(0, 20)}...
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredData.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-[var(--text-muted)]">
                   <Database size={48} className="mb-4 opacity-10" />
                   <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Local Entity Database: Null</span>
                </div>
              )}
            </div>
          ) : activeView === 'graph' ? (
            <div className="space-y-6">
               <div className="flex items-center gap-2 mb-2">
                 <Network size={14} className="text-[var(--accent-primary)]" />
                 <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-widest">Neural Relationship Map</span>
               </div>
               <KnowledgeGraph papers={papers} extractedData={extractedData} />
               <div className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded">
                 <p className="text-[10px] text-[var(--text-muted)] font-mono leading-relaxed uppercase">
                   Spatial clustering derived from cosine similarity of vector embeddings. Nodes represent learned material entities and source documents. Primary edges denote empirical property extraction.
                 </p>
               </div>
            </div>
          ) : (
            <div className="flex flex-col h-full space-y-4">
              {/* Scholar search input */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="text"
                    value={scholarSearchQuery}
                    onChange={(e) => setScholarSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleScholarSearch()}
                    placeholder="Query peer-reviewed papers (e.g., 'AlSi10Mg laser absorption', 'Ti-6Al-4V rapid cooling stability')..."
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded px-9 py-2 text-[10px] font-mono text-[var(--text-primary)] focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                </div>
                <button
                  onClick={handleScholarSearch}
                  disabled={isSearchingScholar}
                  className="bg-purple-600/30 hover:bg-purple-600/45 px-4 rounded text-[10px] font-bold font-mono uppercase tracking-widest text-purple-200 border border-purple-500/20 hover:border-purple-500/40 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {isSearchingScholar ? (
                    <>
                      <Activity size={12} className="animate-spin text-purple-400" />
                      <span>SEARCHING...</span>
                    </>
                  ) : (
                    <>
                      <Globe size={12} className="text-purple-400" />
                      <span>SEARCH SCHOLAR</span>
                    </>
                  )}
                </button>
                {scholarResults.length > 0 && (
                  <button
                    onClick={handleExportToCSV}
                    className="bg-emerald-600/30 hover:bg-emerald-600/45 px-4 rounded text-[10px] font-bold font-mono uppercase tracking-widest text-emerald-200 border border-emerald-500/20 hover:border-emerald-500/40 transition-all flex items-center gap-2 shrink-0"
                    title="Export currently retrieved scholar search results to CSV"
                  >
                    <Download size={12} className="text-emerald-400" />
                    <span>EXPORT CSV</span>
                  </button>
                )}
              </div>

              {scholarWarning && (
                <div className="p-3 bg-amber-950/20 border border-amber-500/20 text-amber-200 rounded text-[9px] font-mono leading-relaxed animate-fade-in space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider text-[8px]">
                    <span>⚠️ SerpAPI Authorization Warning</span>
                  </div>
                  <div>{scholarWarning}</div>
                </div>
              )}

              {scholarResults.length > 0 && scholarProvider && (
                <div className={cn(
                  "flex flex-col md:flex-row md:items-center justify-between gap-1.5 px-3 py-2 border rounded text-[9px] font-mono animate-fade-in",
                  scholarProvider === "offline" 
                    ? "bg-amber-950/25 border-amber-500/20 text-amber-200" 
                    : "bg-purple-950/25 border-purple-500/15 text-[var(--text-muted)]"
                )}>
                  <div className="flex items-center gap-2">
                    <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", scholarProvider === "offline" ? "bg-amber-400" : "bg-purple-400")} />
                    <span>
                      Engine: {
                        scholarProvider === "serpapi" 
                          ? "Google Scholar via SerpAPI Scraper" 
                          : scholarProvider === "offline" 
                            ? "Offline Pre-Indexed Material Science Core" 
                            : "Google Search Grounded AI Index Fallback"
                      }
                    </span>
                  </div>
                  <span className={cn("text-[8px] uppercase tracking-wider font-bold", scholarProvider === "offline" ? "text-amber-400" : "text-purple-400")}>
                    {
                      scholarProvider === "serpapi" 
                        ? "⭐ Active Scraper Mode" 
                        : scholarProvider === "offline" 
                          ? "⚠️ Local Offline Fallback" 
                          : "🧠 AI Fallback Index"
                    }
                  </span>
                </div>
              )}

              {/* Scholar search message or error */}
              {scholarError && (
                <div className="p-3 bg-red-950/20 border border-red-500/20 text-red-400 rounded text-[9px] font-mono uppercase tracking-wider">
                  {scholarError}
                </div>
              )}

              {/* Scholar Search Results List */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 min-h-[430px]">
                {scholarResults.length > 0 ? (
                  scholarResults.map((paper, i) => {
                    // Check if already in system
                    const isAlreadyAdded = papers.some(p => p.title.toLowerCase().trim() === paper.title.toLowerCase().trim());
                    return (
                      <div key={i} className="p-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded shadow-md hover:border-purple-500/30 transition-colors group">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            {/* Academic Badge */}
                            <div className="flex items-center gap-2">
                              <span className="px-1.5 py-0.5 bg-purple-950/40 border border-purple-500/30 text-purple-300 text-[8px] rounded font-mono uppercase font-bold tracking-wider">
                                {paper.source || "ACADEMIC INDEX"}
                              </span>
                              {paper.year && (
                                <span className="text-[9px] text-[var(--text-muted)] font-mono">
                                  [{paper.year}]
                                </span>
                              )}
                            </div>
                            <h3 className="text-xs font-display font-semibold text-[var(--text-primary)] group-hover:text-purple-200 transition-colors mt-1">
                              {paper.title}
                            </h3>
                            {paper.author && (
                              <p className="text-[9px] text-[var(--text-muted)] font-mono">
                                {paper.author}
                              </p>
                            )}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-2">
                            {paper.link && (
                              <a
                                href={paper.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-purple-300 hover:border-purple-500/30 rounded transition-colors"
                                title="View Publisher Node"
                              >
                                <ExternalLink size={12} />
                              </a>
                            )}
                            {isAlreadyAdded ? (
                              <div className="flex items-center gap-1 px-2 py-1 bg-green-950/30 border border-green-500/30 rounded text-green-400 font-mono text-[8px] font-bold uppercase tracking-wider">
                                <Check size={10} />
                                <span>INTEGRATED</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => onAddPaper && onAddPaper({
                                  title: paper.title,
                                  author: paper.author,
                                  year: paper.year,
                                  content: paper.content
                                })}
                                className="flex items-center gap-1 px-2.5 py-1 bg-purple-950/50 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-500/50 rounded text-purple-200 hover:text-white font-mono text-[8px] font-bold uppercase tracking-wider transition-all"
                              >
                                <Plus size={10} />
                                <span>INGEST TO RAG</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Abstract/Summary details */}
                        <div className="mt-3 p-3 bg-[var(--bg-secondary)] border-l-2 border-purple-500/30 rounded-r text-[10px] text-[var(--text-secondary)] leading-relaxed font-mono">
                          {paper.content}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-[var(--text-muted)]">
                    <Microscope size={48} className="mb-4 text-purple-500 opacity-20 animate-pulse" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[var(--text-muted)]">Query Global Academic Networks</span>
                    <p className="text-[9px] text-[var(--text-muted)]/60 font-mono mt-2 uppercase text-center max-w-sm">
                      Instantly query across Google Scholar, arXiv, and publishers to inject direct peer-reviewed experimental references into your RAG pipeline.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Footer / Status Bar */}
      <div className="h-10 bg-[var(--bg-secondary)] border-t border-[var(--border-color)] px-6 flex items-center justify-between">
        <div className="flex items-center gap-4 text-[9px] font-mono uppercase text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <Activity size={10} className="text-green-500" />
            <span>Learning Core: Passive</span>
          </div>
          <div className="w-px h-3 bg-[var(--border-color)]" />
          <span>Storage Utilization: 14.2 GB</span>
        </div>
        <div className="text-[9px] font-mono text-[var(--accent-primary)]/50 font-bold tracking-widest uppercase">
          Scientific Research Platform v1.2
        </div>
      </div>
    </div>
  );
};
