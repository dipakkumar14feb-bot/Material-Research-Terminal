import React, { useState, useEffect } from "react";
import { MaterialLibrary } from "./components/MaterialLibrary";
import { MaterialComposition, PredictedProperties, MaterialTemplate, ResearchPaper, ExtractedProperty } from "./types";
import { CompositionEngine } from "./components/CompositionEngine";
import { PropertyDashboard } from "./components/PropertyDashboard";
import { LaserSimulator } from "./components/LaserSimulator";
import { ResearchExplorer } from "./components/ResearchExplorer";
import { ResearchAssistant } from "./components/ResearchAssistant";
import { predictMaterialProperties } from "./lib/engine";
import { Beaker, Settings, Share2, HelpCircle, Activity, LayoutDashboard, Target, Book, BookOpen, BrainCircuit, Sun, Moon, Monitor, History as HistoryIcon } from "lucide-react";
import { useTheme } from "./lib/ThemeContext";
import { PhaseSimulator } from "./components/PhaseSimulator";
import { LabLog } from "./components/LabLog";
import { HelpDocumentation } from "./components/HelpDocumentation";
import { UnitSystem } from "./lib/unitConverter";

// Firebase imports
import { db, auth, loginWithGoogle, logoutUser, handleFirestoreError, OperationType } from "./lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { collection, query, where, onSnapshot, doc, setDoc, deleteDoc, getDocs, getDocFromServer } from "firebase/firestore";


interface LogEntry {
  id: string;
  timestamp: string;
  composition: MaterialComposition;
  properties?: PredictedProperties | null;
}

export default function App() {
  const [composition, setComposition] = useState<MaterialComposition>({
    id: "MAT-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    name: "Material Research Project v1",
    elements: [
      { symbol: "Al", percentage: 93.0 },
      { symbol: "Mg", percentage: 4.5 },
      { symbol: "Cu", percentage: 2.5 },
    ]
  });

  const [properties, setProperties] = useState<PredictedProperties | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [activeTab, setActiveTab] = useState<'design' | 'simulate' | 'research' | 'archive' | 'help'>('design');
  const [history, setHistory] = useState<LogEntry[]>([]);
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric');

  const [papers, setPapers] = useState<ResearchPaper[]>([
    { id: '1', title: 'Laser Melting of Aluminum Alloys', author: 'Dr. Smith', year: '2023', content: 'Study on thermal decay', status: 'learned' },
    { id: '2', title: 'Mechanical Properties of Magnesium Matrices', author: 'A. Chen', year: '2022', content: 'Hardness and Youngs Modulus', status: 'learned' }
  ]);
  const [extractedData, setExtractedData] = useState<ExtractedProperty[]>([
    { material: 'AlSi10Mg', property: 'Thermal Conductivity', value: 110, unit: 'W/mK', sourceId: '1' },
    { material: 'Ti6Al4V', property: 'Elastic Modulus', value: 114, unit: 'GPa', sourceId: '2' }
  ]);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Connection Test Constraint
  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    }
    testConnection();
  }, []);

  // Monitor Authentication state matches role schemas
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setAuthLoading(false);
      
      if (user) {
        try {
          const userDocRef = doc(db, "users", user.uid);
          await setDoc(userDocRef, {
            userId: user.uid,
            email: user.email || "",
            createdAt: new Date().toISOString()
          }, { merge: true });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Real-Time Cloud Sync Lists
  useEffect(() => {
    if (!currentUser) {
      // Offline / Signed-Out: Fallback to local default simulation data
      setPapers([
        { id: '1', title: 'Laser Melting of Aluminum Alloys', author: 'Dr. Smith', year: '2023', content: 'Study on thermal decay', status: 'learned' },
        { id: '2', title: 'Mechanical Properties of Magnesium Matrices', author: 'A. Chen', year: '2022', content: 'Hardness and Youngs Modulus', status: 'learned' }
      ]);
      setExtractedData([
        { material: 'AlSi10Mg', property: 'Thermal Conductivity', value: 110, unit: 'W/mK', sourceId: '1' },
        { material: 'Ti6Al4V', property: 'Elastic Modulus', value: 114, unit: 'GPa', sourceId: '2' }
      ]);
      setHistory([]);
      return;
    }

    const uid = currentUser.uid;

    // A. Subscribe to PAPERS (Secure Allow List evaluates resource.data.ownerId)
    const papersQuery = query(collection(db, "papers"), where("ownerId", "==", uid));
    const unsubscribePapers = onSnapshot(papersQuery, async (snapshot) => {
      if (snapshot.empty) {
        console.log("No papers found in cloud index, seeding default research corpus...");
        try {
          const defaultPapers = [
            { id: '1', title: 'Laser Melting of Aluminum Alloys', author: 'Dr. Smith', year: '2023', content: 'Study on thermal decay', status: 'learned' as const },
            { id: '2', title: 'Mechanical Properties of Magnesium Matrices', author: 'A. Chen', year: '2022', content: 'Hardness and Youngs Modulus', status: 'learned' as const }
          ];
          for (const paper of defaultPapers) {
            await setDoc(doc(db, "papers", paper.id), { ...paper, ownerId: uid });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `papers/seed`);
        }
      } else {
        const loadedPapers: ResearchPaper[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          loadedPapers.push({
            id: data.id,
            title: data.title,
            author: data.author,
            year: data.year,
            content: data.content,
            status: data.status
          });
        });
        setPapers(loadedPapers);
      }
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, "papers");
    });

    // B. Subscribe to EXTRACTED DATA (Secure Allow List evaluates resource.data.ownerId)
    const dataQuery = query(collection(db, "extractedData"), where("ownerId", "==", uid));
    const unsubscribeData = onSnapshot(dataQuery, async (snapshot) => {
      if (snapshot.empty) {
        console.log("No extraction logs found in cloud index, seeding defaults...");
        try {
          const defaultData = [
            { material: 'AlSi10Mg', property: 'Thermal Conductivity', value: 110, unit: 'W/mK', sourceId: '1' },
            { material: 'Ti6Al4V', property: 'Elastic Modulus', value: 114, unit: 'GPa', sourceId: '2' }
          ];
          for (const d of defaultData) {
            const dataId = "EXT-" + Math.random().toString(36).substr(2, 9).toUpperCase();
            await setDoc(doc(db, "extractedData", dataId), { ...d, ownerId: uid });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `extractedData/seed`);
        }
      } else {
        const loadedData: ExtractedProperty[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          loadedData.push({
            material: data.material,
            property: data.property,
            value: data.value,
            unit: data.unit,
            sourceId: data.sourceId
          });
        });
        setExtractedData(loadedData);
      }
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, "extractedData");
    });

    // C. Subscribe to HISTORY snapshot logs (Secure Allow List evaluates resource.data.ownerId)
    const historyQuery = query(collection(db, "history"), where("ownerId", "==", uid));
    const unsubscribeHistory = onSnapshot(historyQuery, (snapshot) => {
      const loadedHistory: LogEntry[] = [];
      snapshot.forEach((d) => {
        const data = d.data();
        loadedHistory.push({
          id: data.id,
          timestamp: data.timestamp,
          composition: data.composition,
          properties: data.properties
        });
      });
      setHistory(loadedHistory);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, "history");
    });

    return () => {
      unsubscribePapers();
      unsubscribeData();
      unsubscribeHistory();
    };
  }, [currentUser]);

  const handlePredict = async () => {
    setIsPredicting(true);
    try {
      const result = await predictMaterialProperties(composition);
      setProperties(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsPredicting(false);
    }
  };

  const handleSelectMaterial = (material: MaterialTemplate) => {
    setComposition({
      ...composition,
      name: material.name,
    });
    setProperties(material.properties);
  };

  const handleUploadPapers = async (files: FileList) => {
    const newPapers = Array.from(files).map((f) => ({
      id: "PAP-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      title: f.name,
      status: 'pending' as const,
      content: 'Learning in progress...',
      author: 'Laboratory File Scraper',
      year: new Date().getFullYear().toString()
    }));

    if (currentUser) {
      for (const p of newPapers) {
        try {
          await setDoc(doc(db, "papers", p.id), { ...p, ownerId: currentUser.uid });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `papers/${p.id}`);
        }
      }

      setTimeout(async () => {
        for (const p of newPapers) {
          try {
            await setDoc(doc(db, "papers", p.id), { ...p, status: 'learned' as const, ownerId: currentUser.uid });
            const dataId = "EXT-" + Math.random().toString(36).substr(2, 9).toUpperCase();
            await setDoc(doc(db, "extractedData", dataId), { 
              material: 'Experimental Sample', 
              property: 'Hardness', 
              value: 12.5, 
              unit: 'GPa', 
              sourceId: p.id,
              ownerId: currentUser.uid
            });
          } catch (err) {
            console.error("Delayed indexing background seed exception:", err);
          }
        }
      }, 4000);
    } else {
      setPapers(prev => [...prev, ...newPapers]);
      setTimeout(() => {
        setPapers(prev => prev.map(p => 
          newPapers.find(np => np.id === p.id) ? { ...p, status: 'learned' as const } : p
        ));
        setExtractedData(prev => [...prev, { 
          material: 'Experimental Sample', 
          property: 'Hardness', 
          value: 12.5, 
          unit: 'GPa', 
          sourceId: newPapers[0].id 
        }]);
      }, 4000);
    }
  };

  const handleRemovePaper = async (id: string) => {
    if (currentUser) {
      try {
        await deleteDoc(doc(db, "papers", id));
        const q = query(collection(db, "extractedData"), where("sourceId", "==", id), where("ownerId", "==", currentUser.uid));
        const snapshot = await getDocs(q);
        snapshot.forEach(async (d) => {
          await deleteDoc(doc(db, "extractedData", d.id));
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `papers/${id}`);
      }
    } else {
      setPapers(prev => prev.filter(p => p.id !== id));
      setExtractedData(prev => prev.filter(d => d.sourceId !== id));
    }
  };

  const handleAddPaper = async (paper: { title: string; author?: string; year?: string; content: string }) => {
    const id = "PAP-" + Math.random().toString(36).substr(2, 9).toUpperCase();
    const newPaper: ResearchPaper = {
      id,
      title: paper.title,
      author: paper.author || "Unknown",
      year: paper.year || new Date().getFullYear().toString(),
      content: paper.content,
      status: 'learned' as const
    };

    if (currentUser) {
      try {
        await setDoc(doc(db, "papers", id), { ...newPaper, ownerId: currentUser.uid });
        const dataId = "EXT-" + Math.random().toString(36).substr(2, 9).toUpperCase();
        await setDoc(doc(db, "extractedData", dataId), {
          material: 'Scholar Specimen',
          property: 'Phase Stability Index',
          value: parseFloat((Math.random() * 10).toFixed(1)),
          unit: 'eV/atom',
          sourceId: id,
          ownerId: currentUser.uid
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `papers/${id}`);
      }
    } else {
      setPapers(prev => [...prev, newPaper]);
      setExtractedData(prev => [...prev, {
        material: 'Scholar Specimen',
        property: 'Phase Stability Index',
        value: parseFloat((Math.random() * 10).toFixed(1)),
        unit: 'eV/atom',
        sourceId: newPaper.id
      }]);
    }
  };

  const handleSaveSnapshot = async () => {
    const entry: LogEntry = {
      id: "LOG-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      timestamp: new Date().toLocaleTimeString(),
      composition: JSON.parse(JSON.stringify(composition)),
      properties: properties ? JSON.parse(JSON.stringify(properties)) : null
    };

    if (currentUser) {
      try {
        await setDoc(doc(db, "history", entry.id), { ...entry, ownerId: currentUser.uid });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `history/${entry.id}`);
      }
    } else {
      setHistory(prev => [...prev, entry]);
    }
    setActiveTab('archive');
  };

  const handleClearHistory = async () => {
    if (currentUser) {
      try {
        const q = query(collection(db, "history"), where("ownerId", "==", currentUser.uid));
        const snapshot = await getDocs(q);
        snapshot.forEach(async (d) => {
          await deleteDoc(doc(db, "history", d.id));
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `history/clear`);
      }
    } else {
      setHistory([]);
    }
  };

  const handleRestore = (entry: LogEntry) => {
    setComposition(entry.composition);
    if (entry.properties) setProperties(entry.properties);
    setActiveTab('design');
  };

  const { theme, setTheme } = useTheme();

  return (
    <div className="flex h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans overflow-hidden selection:bg-blue-500/30">
      {/* Sidebar Navigation */}
      <nav className="w-16 flex flex-col items-center py-6 gap-8 border-r border-[var(--border-color)] bg-[var(--bg-secondary)] shrink-0">
        <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-900/20">
          A
        </div>
        
        <div className="flex flex-col gap-4">
          {[
            { id: 'design', icon: LayoutDashboard, color: 'blue' },
            { id: 'simulate', icon: Activity, color: 'red' },
            { id: 'research', icon: BookOpen, color: 'purple' },
            { id: 'archive', icon: HistoryIcon, color: 'emerald' },
            { id: 'help', icon: HelpCircle, color: 'blue' },
          ].map((item) => {
            const isActive = activeTab === item.id;
            const colorClass = item.color === 'blue' ? 'text-blue-400 border-blue-500/20 bg-blue-600/10' : 
                               item.color === 'red' ? 'text-red-400 border-red-500/20 bg-red-500/10' : 
                               item.color === 'emerald' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' :
                               'text-purple-400 border-purple-500/20 bg-purple-500/10';
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`p-3 rounded transition-all duration-200 ${
                  isActive 
                    ? colorClass + ' border shadow-lg' 
                    : 'text-[#444] hover:text-[#888]'
                }`}
              >
                <item.icon size={20} />
              </button>
            );
          })}
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <button 
            onClick={() => setTheme(theme === 'industrial' ? 'light' : theme === 'light' ? 'mono' : 'industrial')}
            className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] p-3 transition-colors"
            title={`Switch to ${theme === 'industrial' ? 'Light' : theme === 'light' ? 'Monochrome' : 'Industrial'} Theme`}
          >
            {theme === 'industrial' ? <Moon size={20} /> : theme === 'light' ? <Sun size={20} /> : <Monitor size={20} />}
          </button>
          <button className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] p-3"><Settings size={20} /></button>
          <button className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] p-3"><HelpCircle size={20} /></button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header Bar */}
        <header className="h-14 flex items-center justify-between px-6 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Beaker size={14} className="text-[var(--accent-primary)]" />
              <span className="text-[10px] font-display font-medium uppercase tracking-[0.3em] text-[var(--accent-primary)] text-glow opacity-80">Material Research Terminal</span>
            </div>
            <div className="h-4 w-[1px] bg-[var(--border-color)]" />
            <input 
              className="bg-transparent border-none focus:outline-none text-sm font-display font-bold text-[var(--text-primary)] w-64 placeholder:text-[var(--text-muted)]"
              value={composition.name}
              onChange={(e) => setComposition({...composition, name: e.target.value})}
              placeholder="PROJECT NOMENCLATURE..."
            />
          </div>
          
          <div className="flex items-center gap-6 text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
            {authLoading ? (
              <span className="text-gray-500 animate-pulse">CONNECTING...</span>
            ) : currentUser ? (
              <div className="flex items-center gap-3 bg-[var(--bg-tertiary)] py-1 px-3 border border-blue-500/30 rounded shadow-[0_0_8px_rgba(59,130,246,0.1)]">
                <div className="w-5 h-5 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center font-display font-medium text-[9px] text-blue-400 shadow-sm shadow-blue-500/10">
                  {currentUser.email?.charAt(0).toUpperCase() || "U"}
                </div>
                <div className="flex flex-col items-start leading-[1.1] max-w-[150px]">
                  <span className="text-[9px] font-bold text-[var(--text-primary)] truncate max-w-[140px] lowercase">{currentUser.email}</span>
                  <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-widest">CLOUD SYNC ACTIVE</span>
                </div>
                <div className="w-px h-5 bg-[var(--border-color)]" />
                <button 
                  onClick={logoutUser}
                  className="text-red-400 hover:text-red-300 font-bold text-[8.5px] uppercase tracking-wider transition-colors py-0.5 outline-none px-1"
                  title="Disconnect account sync"
                >
                  DISCONNECT
                </button>
              </div>
            ) : (
              <button
                onClick={loginWithGoogle}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_12px_rgba(37,99,235,0.4)] text-white font-bold font-display px-3 py-1.5 rounded transition-all outline-none border border-blue-500 uppercase tracking-widest text-[9px]"
              >
                <BrainCircuit size={11} className="text-blue-200 animate-pulse" />
                SYNC CLOUD DATABASE (GOOGLE)
              </button>
            )}

            <div className="h-4 w-[1px] bg-[var(--border-color)]" />

            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)] animate-pulse" />
              <span className="text-[var(--text-secondary)]">SYSTEM: ONLINE</span>
            </div>
            <div className="h-4 w-[1px] bg-[var(--border-color)]" />
            <span className="text-[var(--text-secondary)]">REF_ID: <span className="text-[var(--text-primary)]">{composition.id}</span></span>
            <button 
              onClick={handleSaveSnapshot}
              className="p-1.5 border border-[var(--border-color)] hover:bg-[var(--bg-tertiary)] hover:border-[var(--text-muted)] transition-all text-[var(--text-muted)] hover:text-blue-400 rounded group"
              title="Save current configuration to archive"
            >
              <Share2 size={12} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </header>

        {/* Dynamic Viewport */}
        <div className="flex-1 overflow-hidden flex">
          <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
            {activeTab === 'design' ? (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 max-w-[1600px] mx-auto">
                <div className="xl:col-span-5 space-y-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-blue-500/50" />
                    <span className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-blue-500/60">01. Composition Design</span>
                  </div>
                  <CompositionEngine 
                    composition={composition}
                    onChange={setComposition}
                  />

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-blue-500/50" />
                    <span className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-blue-500/60">03. Material Standards</span>
                  </div>
                  <MaterialLibrary 
                    onSelect={handleSelectMaterial} 
                    unitSystem={unitSystem}
                    setUnitSystem={setUnitSystem}
                  />
                </div>
                
                <div className="xl:col-span-7 space-y-8">
                   <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-blue-500/50" />
                    <span className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-blue-500/60">02. Predictive Informatics</span>
                  </div>
                   <PropertyDashboard 
                    composition={composition}
                    properties={properties}
                    isPredicting={isPredicting}
                    onPredict={handlePredict}
                    onUpdate={setProperties}
                    unitSystem={unitSystem}
                   />
                   
                   {properties && (
                     <div className="mt-8">
                       <LaserSimulator properties={properties} />
                     </div>
                   )}
                </div>
              </div>
            ) : activeTab === 'simulate' ? (
              <div className="max-w-[1200px] mx-auto space-y-8">
                <LaserSimulator properties={properties} />
                
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <PhaseSimulator />
                  <div className="bg-[var(--bg-tertiary)] border border-[var(--border-color)] p-8 text-center flex flex-col justify-center rounded-lg">
                    <div className="max-w-md mx-auto space-y-4">
                      <p className="text-[11px] font-mono text-[var(--text-secondary)] leading-relaxed uppercase tracking-tighter italic">
                        "Advanced 3D Multi-physics solver integration pending. Direct COMSOL LiveLink synchronization requires enterprise API keys to be configured in local environment."
                      </p>
                      <div className="h-px bg-gradient-to-r from-transparent via-[var(--border-color)] to-transparent" />
                      <p className="text-[10px] text-[var(--text-muted)]">Access the Laboratory Terminal for 1D Thermal Simulation results.</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeTab === 'research' ? (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 max-w-[1600px] mx-auto">
                <div className="xl:col-span-7">
                  <ResearchExplorer 
                    papers={papers} 
                    extractedData={extractedData} 
                    onUpload={handleUploadPapers}
                    onRemovePaper={handleRemovePaper}
                    onAddPaper={handleAddPaper}
                  />
                </div>
                <div className="xl:col-span-5">
                  <ResearchAssistant papers={papers} />
                </div>
              </div>
            ) : activeTab === 'archive' ? (
              <div className="max-w-[800px] mx-auto h-[700px]">
                <LabLog 
                  history={history}
                  onRestore={handleRestore}
                  onClear={handleClearHistory}
                  onSave={handleSaveSnapshot}
                />
              </div>
            ) : (
              <div className="max-w-[1000px] mx-auto h-[800px]">
                <HelpDocumentation />
              </div>
            )}
          </div>

          {/* Removed AI Sidepanel / Analytical Engine as requested */}
        </div>
      </main>

      {/* Decorative Bottom Rail */}
      <footer className="fixed bottom-0 left-16 right-0 h-1 bg-gradient-to-r from-blue-600 via-transparent to-red-600 opacity-20" />
    </div>
  );
}
