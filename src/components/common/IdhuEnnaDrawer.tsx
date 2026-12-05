import { useState } from 'react';
import { X, Search, Sparkles, BookOpen } from 'lucide-react';
import { BACKEND_GLOSSARY, type GlossaryTerm } from '../../content/glossary';

interface IdhuEnnaDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IdhuEnnaDrawer({ isOpen, onClose }: IdhuEnnaDrawerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const categories = ['All', 'Basics', 'Python', 'Web', 'Database', 'Architecture', 'Async'];

  const filteredTerms = BACKEND_GLOSSARY.filter((t: GlossaryTerm) => {
    const matchesSearch =
      t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.fullForm?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
      t.englishDefinition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.tanglishExplanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-surface-panel-alt border-l border-surface-border h-full flex flex-col shadow-2xl p-6 space-y-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-led-amber" />
            <div>
              <h3 className="text-sm font-bold text-text-primary">
                Idhu enna? (Bilingual Helper)
              </h3>
              <p className="text-xs text-text-secondary">
                Backend mental models & Kadai analogies
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search terms (e.g. B-Tree, Idempotency, Event Loop)..."
            className="w-full pl-9 pr-3 py-2 bg-surface-desktop border border-surface-border rounded-xl text-xs font-code text-text-primary placeholder:text-text-muted focus:outline-none focus:border-led-cyan"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-code">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-lg border transition-colors shrink-0 ${
                selectedCategory === cat
                  ? 'border-led-cyan bg-led-cyan/15 text-led-cyan font-bold'
                  : 'border-surface-border bg-surface-panel text-text-muted hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Term List */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item) => (
              <div
                key={item.id}
                className="p-3.5 bg-surface-desktop rounded-xl border border-surface-border space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-text-primary font-code">{item.term}</span>
                    {item.fullForm && (
                      <span className="block text-[10px] font-ui text-led-cyan">{item.fullForm}</span>
                    )}
                  </div>
                  <span className="text-[10px] font-code px-1.5 py-0.5 rounded bg-surface-panel border border-surface-border text-text-muted shrink-0">
                    {item.category}
                  </span>
                </div>

                <p className="text-text-secondary leading-relaxed font-sans">
                  {item.englishDefinition}
                </p>

                <div className="p-2.5 bg-led-amber/10 border border-led-amber/20 rounded-lg space-y-1 font-code text-[11px]">
                  <span className="text-led-amber font-bold flex items-center gap-1">
                    <BookOpen className="w-3 h-3" /> Tanglish Meaning:
                  </span>
                  <p className="text-text-primary leading-relaxed">{item.tanglishExplanation}</p>
                </div>

                <div className="p-2 bg-surface-panel rounded-lg text-[11px] font-code text-text-muted">
                  <span className="text-led-cyan font-bold">🏪 Kadai Analogy: </span>
                  <span>{item.kadaiAnalogy}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-xs font-code text-text-muted">
              No matching backend terms found for "{searchTerm}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
