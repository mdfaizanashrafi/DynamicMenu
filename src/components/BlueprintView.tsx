/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ClipboardList, Network, Database, Grid, Cpu, FolderGit, 
  Users, ShieldAlert, LayoutGrid, Layers, Palette, Cloud, 
  GitBranch, Zap, Search, Activity, TrendingUp, Lock, Rocket, 
  Milestone, FileText, Terminal, Code, BookOpen, ExternalLink, ChevronRight
} from 'lucide-react';
import { BLUEPRINT_DELIVERABLES, BlueprintDeliverable } from '../blueprintData';

// Map icon string to Lucide React component
const iconMap: Record<string, React.ComponentType<any>> = {
  ClipboardList, Network, Database, Grid, Cpu, FolderGit, 
  Users, ShieldAlert, LayoutGrid, Layers, Palette, Cloud, 
  GitBranch, Zap, Search, Activity, TrendingUp, Lock, Rocket, 
  Milestone
};

export default function BlueprintView() {
  const [selectedId, setSelectedId] = useState<string>("prd");
  const [activeCategory, setActiveCategory] = useState<'all' | 'product' | 'architecture' | 'engineering' | 'ops-security'>('all');

  const selectedDeliverable = BLUEPRINT_DELIVERABLES.find(d => d.id === selectedId) || BLUEPRINT_DELIVERABLES[0];

  const filteredDeliverables = BLUEPRINT_DELIVERABLES.filter(d => {
    if (activeCategory === 'all') return true;
    return d.category === activeCategory;
  });

  const categories = [
    { id: 'all', name: 'All Deliverables' },
    { id: 'product', name: 'Product & Vision' },
    { id: 'architecture', name: 'Core Architecture' },
    { id: 'engineering', name: 'Engineering & Code' },
    { id: 'ops-security', name: 'SecOps & Scalability' }
  ];

  return (
    <div className="flex flex-col h-full bg-graphite-950 text-graphite-100" id="blueprint-root-container">
      {/* Banner / Header */}
      <div className="bg-gradient-to-r from-graphite-900 to-aubergine-900 border-b border-graphite-800 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4" id="blueprint-header-banner">
        <div>
          <div className="flex items-center gap-2 mb-1" id="blueprint-eyebrow-section">
            <span className="px-2 py-0.5 text-[10px] font-bold font-sans tracking-widest bg-aubergine-600 text-white rounded-full uppercase">CTO BLUEPRINT</span>
            <span className="text-xs text-graphite-400 font-mono">VERSION 1.0.0-PROD</span>
          </div>
          <h1 className="text-2xl font-bold font-display tracking-tight text-white" id="blueprint-main-title">DynamicMenu Enterprise Blueprint</h1>
          <p className="text-sm text-graphite-300 font-sans max-w-2xl mt-1">
            The complete 20-deliverable enterprise technical specification and system architecture designed to scale from a single café to millions of global venues.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-graphite-950 border border-graphite-800 rounded-lg p-3" id="blueprint-stat-box">
          <div className="text-right">
            <div className="text-xs text-graphite-400 font-sans">DELIVERABLES DEPLOYED</div>
            <div className="text-lg font-bold text-malachite-400 font-mono">20 / 20 COMPLETED</div>
          </div>
          <BookOpen className="w-8 h-8 text-malachite-500 ml-2" />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-graphite-900 border-b border-graphite-800 px-6 py-2 flex gap-1 overflow-x-auto scrollbar-none" id="blueprint-category-tabs">
        {categories.map(cat => (
          <button
            key={cat.id}
            id={`tab-cat-${cat.id}`}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-4 py-2 text-xs font-medium font-sans rounded-md transition-all whitespace-nowrap ${
              activeCategory === cat.id 
                ? 'bg-graphite-800 text-white border-b-2 border-malachite-500' 
                : 'text-graphite-400 hover:text-white hover:bg-graphite-800/50'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Workspace */}
      <div className="flex flex-1 overflow-hidden" id="blueprint-workspace-area">
        {/* Left Side: Deliverables Navigation */}
        <div className="w-80 border-r border-graphite-800 overflow-y-auto bg-graphite-950 flex flex-col" id="blueprint-side-nav">
          <div className="p-3 bg-graphite-900 border-b border-graphite-800 flex items-center justify-between" id="blueprint-search-heading-bar">
            <span className="text-xs font-bold font-display uppercase tracking-wider text-graphite-400">Deliverables List</span>
            <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-graphite-800 text-graphite-300 rounded">
              {filteredDeliverables.length} Items
            </span>
          </div>
          <div className="divide-y divide-graphite-900 flex-1" id="blueprint-deliverables-list">
            {filteredDeliverables.map(item => {
              const IconComp = iconMap[item.icon] || FileText;
              const isSelected = item.id === selectedId;
              
              // Define category specific pill styling
              let catLabel = "";
              let catStyle = "";
              if (item.category === 'product') { catLabel = "PROD"; catStyle = "bg-brass-100 text-brass-700 border-brass-300"; }
              else if (item.category === 'architecture') { catLabel = "ARCH"; catStyle = "bg-aubergine-100 text-aubergine-700 border-aubergine-300"; }
              else if (item.category === 'engineering') { catLabel = "CODE"; catStyle = "bg-malachite-100 text-malachite-700 border-malachite-300"; }
              else { catLabel = "OPS"; catStyle = "bg-red-900/40 text-red-300 border-red-800"; }

              return (
                <button
                  key={item.id}
                  id={`item-btn-${item.id}`}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full p-4 text-left flex gap-3 transition-all hover:bg-graphite-900/60 items-start ${
                    isSelected ? 'bg-graphite-900 border-l-4 border-malachite-500' : ''
                  }`}
                >
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-malachite-950 text-malachite-400' : 'bg-graphite-900 text-graphite-400'} mt-0.5`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className={`text-[9px] font-mono font-extrabold px-1.5 py-0.2 rounded border ${catStyle}`}>
                        {catLabel}
                      </span>
                      <ChevronRight className={`w-3 h-3 text-graphite-500 transition-transform ${isSelected ? 'transform translate-x-1 text-malachite-500' : ''}`} />
                    </div>
                    <h3 className={`text-xs font-semibold font-sans truncate ${isSelected ? 'text-white font-bold' : 'text-graphite-300'}`}>
                      {item.title.replace(/^\d+\.\s*/, '')}
                    </h3>
                    <p className="text-[11px] text-graphite-400 font-sans line-clamp-2 mt-0.5">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Rich Document Content */}
        <div className="flex-1 overflow-y-auto bg-graphite-900 p-8 flex flex-col" id="blueprint-document-panel">
          <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col" id="blueprint-document-body">
            {/* Nav path */}
            <div className="flex items-center gap-1.5 text-xs text-graphite-400 font-mono mb-4" id="blueprint-nav-path">
              <span className="hover:text-white cursor-pointer">Specs</span>
              <span>/</span>
              <span className="hover:text-white cursor-pointer uppercase">{selectedDeliverable.category}</span>
              <span>/</span>
              <span className="text-malachite-400 font-semibold">{selectedDeliverable.id}</span>
            </div>

            {/* Document Header */}
            <div className="border-b border-graphite-800 pb-6 mb-6" id="blueprint-doc-header">
              <h2 className="text-2xl font-bold font-display text-white mb-2">{selectedDeliverable.title}</h2>
              <div className="flex items-center gap-4 text-xs font-sans text-graphite-400">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-malachite-500"></span>
                  <span>STATUS: <strong>PRODUCTION-READY</strong></span>
                </div>
                <span>•</span>
                <span>SECURITY LEVEL: <strong>CONFIDENTIAL / COMPLIANT</strong></span>
              </div>
            </div>

            {/* Markdown Viewer */}
            <div className="flex-1 font-sans text-graphite-300 leading-relaxed text-sm space-y-4" id="blueprint-markdown-wrapper">
              <div className="prose prose-invert prose-headings:font-display prose-headings:text-white prose-a:text-malachite-400 max-w-none">
                {/* Custom markdown formatter */}
                {selectedDeliverable.contentMarkdown.split('\n').map((line, idx) => {
                  if (line.startsWith('###')) {
                    return <h3 key={idx} className="text-lg font-bold font-display text-white mt-6 mb-2">{line.replace('###', '').trim()}</h3>;
                  }
                  if (line.startsWith('####')) {
                    return <h4 key={idx} className="text-base font-bold font-sans text-white mt-4 mb-1.5">{line.replace('####', '').trim()}</h4>;
                  }
                  if (line.startsWith('*   **')) {
                    const match = line.match(/\*\s+\*\*(.*?)\*\*:(.*)/);
                    if (match) {
                      return (
                        <div key={idx} className="flex gap-1.5 mt-1.5 pl-4 border-l-2 border-graphite-700">
                          <strong className="text-white min-w-44 block font-semibold font-sans text-xs">{match[1]}:</strong>
                          <span className="text-graphite-300 font-sans text-xs">{match[2]}</span>
                        </div>
                      );
                    }
                  }
                  if (line.startsWith('---')) {
                    return <hr key={idx} className="border-graphite-800 my-6" />;
                  }
                  if (line.startsWith('|')) {
                    // Check if it's table header line or separators
                    if (line.includes('---|')) return null;
                    const cols = line.split('|').map(c => c.trim()).filter((_, i) => i > 0 && _ !== undefined);
                    // Remove last empty cell if line ends with |
                    if (line.endsWith('|')) cols.pop();
                    
                    const isHeader = idx > 0 && selectedDeliverable.contentMarkdown.split('\n')[idx+1]?.includes('---|');
                    return (
                      <div key={idx} className={`grid grid-cols-5 gap-3 p-3 border-b border-graphite-800/50 ${isHeader ? 'bg-graphite-950/60 font-bold text-white text-xs' : 'text-xs hover:bg-graphite-800/40'}`}>
                        {cols.map((col, cIdx) => (
                          <div key={cIdx} className="truncate">{col}</div>
                        ))}
                      </div>
                    );
                  }
                  if (line.startsWith('`') || line.includes('```')) {
                    // Let's capture code blocks
                    return null; // Rendered below in custom parsing
                  }
                  return <p key={idx} className="text-xs text-graphite-300 font-sans">{line}</p>;
                })}

                {/* Inline Diagram Parser */}
                {selectedDeliverable.contentMarkdown.includes('```') && (
                  <div className="mt-6" id="blueprint-code-spec">
                    <div className="bg-graphite-950 border border-graphite-800 rounded-lg overflow-hidden font-mono text-xs" id="blueprint-code-frame">
                      <div className="bg-graphite-900 px-4 py-2 border-b border-graphite-800 flex items-center justify-between" id="blueprint-code-bar">
                        <div className="flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-malachite-400" />
                          <span className="text-[10px] uppercase font-bold tracking-wider text-graphite-400 font-sans">
                            {selectedDeliverable.id.includes('db') ? 'postgresql_ddl_schema.sql' : selectedDeliverable.id.includes('sys') ? 'system_architecture_diagram.txt' : 'production_code_spec.ts'}
                          </span>
                        </div>
                        <span className="text-[9px] px-1 bg-graphite-800 text-graphite-400 rounded uppercase font-sans font-bold">utf-8</span>
                      </div>
                      <pre className="p-4 overflow-x-auto text-malachite-400 leading-relaxed max-h-[480px]">
                        <code>
                          {selectedDeliverable.contentMarkdown.split('```')[1]?.replace(/^[a-z]+\n/, '') || 'Generating System Asset...'}
                        </code>
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Document Footer Info */}
            <div className="border-t border-graphite-800 pt-6 mt-12 text-center text-xs text-graphite-500 font-sans mb-4" id="blueprint-doc-footer-label">
              <p>© 2026 DynamicMenu Platform Corporation. This system blueprint is designated confidential under Hospitality SaaS Compliance Standard ISO 27001.</p>
              <div className="flex justify-center gap-4 mt-2">
                <span className="hover:text-graphite-300 cursor-pointer">Terms of Architecture</span>
                <span>•</span>
                <span className="hover:text-graphite-300 cursor-pointer">Security Policy</span>
                <span>•</span>
                <span className="hover:text-graphite-300 cursor-pointer">Integrations Desk</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
