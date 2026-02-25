
import React, { useState, useEffect } from 'react';
import { SHOT_TYPES, CAMERA_ANGLES, CAMERA_MOVEMENTS, TRANSITIONS, SCENE_TIMES } from './constants';
import { PromptState, CinematicTerm } from './types';
import Tooltip from './components/Tooltip';
import ReferenceSelector from './components/ReferenceSelector';
import CinematicChat from './components/CinematicChat';
import { generateProfessionalPrompt } from './services/geminiService';

const CompactAssetCard = ({ 
  title, 
  modelValue, 
  onModelChange,
  refsValue, 
  onRefsChange
}: { 
  title: string, 
  modelValue: string, 
  onModelChange: (val: string) => void,
  refsValue: number[], 
  onRefsChange: (val: number[]) => void
}) => (
  <div className="p-3 bg-zinc-900/40 border border-zinc-800 rounded-lg space-y-2 hover:border-zinc-700 transition-colors">
    <h3 className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{title}</h3>
    <input 
      type="text" 
      value={modelValue}
      onChange={(e) => onModelChange(e.target.value)}
      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-[11px] text-zinc-300 focus:border-amber-500 outline-none"
      placeholder={`Modelo ${title}`}
    />
    <ReferenceSelector 
      selected={refsValue}
      onChange={onRefsChange}
      count={6}
      startAt={1}
      compact
    />
  </div>
);

const CinemaOptionGroup = ({ 
  label, 
  options, 
  currentValue, 
  onSelect 
}: { 
  label: string, 
  options: CinematicTerm[], 
  currentValue: string, 
  onSelect: (val: string) => void 
}) => (
  <div className="space-y-3">
    <label className="text-[10px] text-zinc-500 uppercase font-black tracking-widest block border-b border-zinc-800 pb-1">{label}</label>
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => (
        <Tooltip key={opt.value} text={opt.explanation}>
          <button
            onClick={() => onSelect(opt.value)}
            className={`px-3 py-1.5 text-[9px] font-bold rounded-md border transition-all uppercase tracking-wider ${
              currentValue === opt.value
                ? 'bg-amber-500 border-amber-500 text-zinc-950'
                : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600'
            }`}
          >
            {opt.label}
          </button>
        </Tooltip>
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  const [state, setState] = useState<PromptState>({
    characterRefs: [],
    scenarioRefs: [],
    watchRefs: [],
    phoneRefs: [],
    carRefs: [],
    clothingRefs: [],
    mood: 'Neutral',
    watchModel: '',
    phoneModel: '',
    carModel: '',
    clothingModel: '',
    physiognomy: 'Average build',
    scenarioDesc: '',
    sceneTime: '06:00',
    shotType: 'medium shot',
    cameraAngle: 'eye level',
    cameraMovement: 'static shot',
    transition: 'none',
    aspectRatio: '16:9',
    story: '',
    skipReferences: false,
  });

  const [loading, setLoading] = useState(false);
  const [finalPrompt, setFinalPrompt] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  const [showGeneratedToast, setShowGeneratedToast] = useState(false);

  const handleGenerate = async () => {
    if (!state.skipReferences && state.characterRefs.length === 0) {
      alert("Selecione referências para o personagem ou marque a opção de não usar referências.");
      return;
    }
    setLoading(true);
    setFinalPrompt('');
    try {
      const result = await generateProfessionalPrompt(state);
      setFinalPrompt(result);
      setShowGeneratedToast(true);
      setTimeout(() => setShowGeneratedToast(false), 4000);
    } catch (err) {
      setFinalPrompt("Erro ao processar.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!finalPrompt) return;
    navigator.clipboard.writeText(finalPrompt);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Toast Notification */}
      <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 transform ${showGeneratedToast ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0 pointer-events-none'}`}>
        <div className="bg-amber-500 text-zinc-950 px-6 py-3 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(245,158,11,0.4)] flex items-center gap-3">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
          Master Prompt Gerado com Sucesso!
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800 py-3 mb-6">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/10">
              <span className="text-zinc-950 font-black text-2xl title-font italic">F</span>
            </div>
            <div>
              <h1 className="title-font text-2xl tracking-tight text-amber-500 leading-none">FERBAT'S AGENT</h1>
              <p className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold">Cinematic Studio v5.2</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setState(prev => ({ ...prev, aspectRatio: '16:9' }))}
              className={`p-2 rounded transition-all border ${state.aspectRatio === '16:9' ? 'bg-amber-500 text-zinc-950 border-amber-500' : 'bg-zinc-900 text-zinc-500 border-zinc-800'}`}
              title="Landscape 16:9"
            >
              <svg className="w-6 h-4 border border-current rounded-sm" viewBox="0 0 24 16"></svg>
            </button>
            <button 
              onClick={() => setState(prev => ({ ...prev, aspectRatio: '9:16' }))}
              className={`p-2 rounded transition-all border ${state.aspectRatio === '9:16' ? 'bg-amber-500 text-zinc-950 border-amber-500' : 'bg-zinc-900 text-zinc-500 border-zinc-800'}`}
              title="Portrait 9:16"
            >
              <svg className="w-4 h-6 border border-current rounded-sm" viewBox="0 0 16 24"></svg>
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Configuration */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Character Section */}
          <section className="p-5 bg-zinc-900/60 rounded-xl border border-zinc-800 space-y-4">
            <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-[0.2em] border-l-4 border-amber-500 pl-3">Identidade do Personagem</h2>
            
            <ReferenceSelector 
              label="Referências de Fisionomia (1-6)"
              selected={state.characterRefs}
              onChange={(v) => setState(prev => ({ ...prev, characterRefs: v }))}
              count={6}
            />
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] text-zinc-500 uppercase font-black">Estrutura Corporal</label>
                <input 
                  type="text" 
                  value={state.physiognomy}
                  onChange={(e) => setState(prev => ({ ...prev, physiognomy: e.target.value }))}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-xs focus:border-amber-500 outline-none transition-colors"
                  placeholder="Ex: Porte atlético..."
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] text-zinc-500 uppercase font-black">Humor / Expressão</label>
                <input 
                  type="text" 
                  value={state.mood}
                  onChange={(e) => setState(prev => ({ ...prev, mood: e.target.value }))}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-xs focus:border-amber-500 outline-none transition-colors"
                  placeholder="Ex: Focado, tenso..."
                />
              </div>
            </div>
          </section>

          {/* Accessories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <CompactAssetCard 
              title="Roupa" 
              modelValue={state.clothingModel} 
              onModelChange={(v) => setState(p => ({ ...p, clothingModel: v }))}
              refsValue={state.clothingRefs}
              onRefsChange={(v) => setState(p => ({ ...p, clothingRefs: v }))}
            />
            <CompactAssetCard 
              title="Relógio" 
              modelValue={state.watchModel} 
              onModelChange={(v) => setState(p => ({ ...p, watchModel: v }))}
              refsValue={state.watchRefs}
              onRefsChange={(v) => setState(p => ({ ...p, watchRefs: v }))}
            />
            <CompactAssetCard 
              title="Telefone" 
              modelValue={state.phoneModel} 
              onModelChange={(v) => setState(p => ({ ...p, phoneModel: v }))}
              refsValue={state.phoneRefs}
              onRefsChange={(v) => setState(p => ({ ...p, phoneRefs: v }))}
            />
            <CompactAssetCard 
              title="Carro" 
              modelValue={state.carModel} 
              onModelChange={(v) => setState(p => ({ ...p, carModel: v }))}
              refsValue={state.carRefs}
              onRefsChange={(v) => setState(p => ({ ...p, carRefs: v }))}
            />
          </div>

          {/* Scenario Section */}
          <section className="p-4 bg-zinc-900/60 rounded-xl border border-zinc-800 space-y-4">
            <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-[0.2em] border-l-4 border-amber-500 pl-3">Cenário, Atmosfera & Horário</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ReferenceSelector 
                selected={state.scenarioRefs}
                onChange={(v) => setState(prev => ({ ...prev, scenarioRefs: v }))}
                count={6}
                compact
                label="Referências de Cenário"
              />
              <textarea
                value={state.scenarioDesc}
                onChange={(e) => setState(prev => ({ ...prev, scenarioDesc: e.target.value }))}
                placeholder="Descrição adicional do ambiente..."
                className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-[10px] text-zinc-300 focus:border-amber-500 outline-none resize-none scrollbar-thin"
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Horário da Cena</label>
              <div className="flex flex-wrap gap-1 bg-zinc-950/40 p-1.5 rounded-lg border border-zinc-800/50">
                {SCENE_TIMES.map(time => (
                  <button
                    key={time}
                    onClick={() => setState(prev => ({ ...prev, sceneTime: time }))}
                    className={`px-2 py-1 text-[8px] font-black rounded border transition-all uppercase tracking-widest ${
                      state.sceneTime === time
                        ? 'bg-amber-500 border-amber-500 text-zinc-950 shadow-[0_0_8px_rgba(245,158,11,0.2)]'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-600 hover:text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Cinematic Direction */}
          <section className="p-5 bg-zinc-900/60 rounded-xl border border-zinc-800 space-y-5">
            <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-[0.2em] border-l-4 border-amber-500 pl-3">Cinematografia</h2>
            <div className="space-y-4">
              <CinemaOptionGroup 
                label="Enquadramento (Shot Type)"
                options={SHOT_TYPES}
                currentValue={state.shotType}
                onSelect={(v) => setState(prev => ({ ...prev, shotType: v }))}
              />
              <CinemaOptionGroup 
                label="Ângulo de Visão"
                options={CAMERA_ANGLES}
                currentValue={state.cameraAngle}
                onSelect={(v) => setState(prev => ({ ...prev, cameraAngle: v }))}
              />
              <CinemaOptionGroup 
                label="Movimento de Câmera"
                options={CAMERA_MOVEMENTS}
                currentValue={state.cameraMovement}
                onSelect={(v) => setState(prev => ({ ...prev, cameraMovement: v }))}
              />
              <CinemaOptionGroup 
                label="Transições Famosas"
                options={TRANSITIONS}
                currentValue={state.transition}
                onSelect={(v) => setState(prev => ({ ...prev, transition: v }))}
              />
            </div>
          </section>
        </div>

        {/* Right Column: Narrative & Result */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-24 space-y-6">
            
            {/* Cinematic Expert Chat */}
            <CinematicChat />
            
            {/* Story Box */}
            <section className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl space-y-4">
              <h2 className="text-xs font-black text-amber-500 uppercase tracking-[0.3em]">Narrativa e Ação</h2>
              <textarea
                value={state.story}
                onChange={(e) => setState(prev => ({ ...prev, story: e.target.value }))}
                placeholder="Descreva o que acontece na cena..."
                className="w-full h-44 bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-zinc-300 focus:border-amber-500 outline-none resize-none scrollbar-thin text-sm leading-relaxed"
              ></textarea>
              
              <div className="flex items-center gap-3 p-3 bg-zinc-950/50 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors cursor-pointer group" onClick={() => setState(prev => ({ ...prev, skipReferences: !prev.skipReferences }))}>
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${state.skipReferences ? 'bg-amber-500 border-amber-500' : 'border-zinc-700 bg-zinc-900 group-hover:border-zinc-500'}`}>
                  {state.skipReferences && (
                    <svg className="w-3.5 h-3.5 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest select-none">Não usar referências visuais (Apenas texto)</span>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all active:scale-[0.98] ${
                  loading 
                    ? 'bg-zinc-800 text-zinc-500' 
                    : 'bg-amber-500 text-zinc-950 hover:bg-amber-400 shadow-lg shadow-amber-500/10'
                }`}
              >
                {loading ? "Processando..." : "Gerar Master Prompt"}
              </button>
            </section>

            {/* Output Box */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col h-[350px] shadow-2xl relative overflow-hidden transition-all duration-300">
              <div className="absolute top-0 right-0 p-3">
                {finalPrompt && (
                  <button 
                    onClick={copyToClipboard}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                      copySuccess ? 'bg-green-500/10 border-green-500 text-green-500' : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {copySuccess ? 'COPIADO!' : 'COPIAR'}
                  </button>
                )}
              </div>
              <div className="p-4 border-b border-zinc-800 flex items-center gap-2 bg-zinc-950/40">
                <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${finalPrompt ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-zinc-800'}`}></div>
                <h2 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Master Prompt Result</h2>
                {showGeneratedToast && <span className="text-[8px] text-emerald-500 font-black animate-pulse ml-auto uppercase tracking-tighter">PRONTO</span>}
              </div>
              <div className="flex-1 p-5 overflow-y-auto font-mono text-xs leading-relaxed text-zinc-400 bg-zinc-950/30 scrollbar-thin">
                {finalPrompt || <span className="opacity-10 italic text-[10px]">Configure a cena cinematográfica ao lado...</span>}
              </div>
              <div className="p-2.5 bg-zinc-900/80 border-t border-zinc-800 flex justify-center">
                <span className="text-[8px] text-zinc-600 font-black uppercase tracking-[0.5em]">Ferbat's Agent Studio</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 container mx-auto px-4 text-center pb-10">
        <p className="text-zinc-800 text-[10px] font-black uppercase tracking-[0.6em]">
          FERBAT'S AGENT • PROFESSIONAL PROMPT TOOL • V5.2
        </p>
      </footer>
    </div>
  );
};

export default App;
