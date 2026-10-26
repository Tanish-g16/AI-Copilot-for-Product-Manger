import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog } from '../ui/Dialog';
import { SearchInput } from '../ui/Input';
import {productService} from '../../services/productService';
import {feedbackService} from '../../services/feedbackService';
import {useWorkspace} from '../../hooks/useWorkspace';
import { Sparkles, ArrowRight, CornerDownLeft, Layers, FileText, LifeBuoy, AlertTriangle } from 'lucide-react';

export function GlobalSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const {currentWorkspace}=useWorkspace();
  const [error,setError]=useState('');
  useEffect(()=>{
    let live=true; if(!isOpen)return;
    const ws=currentWorkspace?.id; if(!ws)return;
    setResults([]);setError('');
    Promise.all([productService.list(ws,'features'),productService.list(ws,'prds'),feedbackService.fetchFeedback(ws,{search:query,pageSize:50})]).then(([features,prds,feedback])=>{
      if(!live)return; const q=query.toLowerCase();
      setResults([{category:'Features & RICE',items:features.map(f=>({id:f.id,title:f.title,subtitle:f.category,link:`/app/${ws}/features`}))},{category:'PRDs',items:prds.map(p=>({id:p.id,title:p.title,subtitle:'Product requirements',link:`/app/${ws}/prds`}))},{category:'Feedback Records',items:feedback.items.map(f=>({id:f.id,title:f.content,subtitle:f.customerName,link:`/app/${ws}/feedback`}))}].map(c=>({...c,items:c.items.filter(i=>`${i.title} ${i.subtitle}`.toLowerCase().includes(q))})).filter(c=>c.items.length));
    }).catch(e=>{if(live)setError(e.message)});
    return()=>{live=false};
  },[query,isOpen,currentWorkspace?.id]);

  const handleSelect = (link) => {
    onClose();
    setQuery('');
    navigate(link);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Pain Points':
        return <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />;
      case 'Features & RICE':
        return <Layers className="w-3.5 h-3.5 text-brand" />;
      case 'PRDs':
        return <FileText className="w-3.5 h-3.5 text-blue-500" />;
      case 'Feedback Records':
        return <LifeBuoy className="w-3.5 h-3.5 text-amber-500" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-text-muted" />;
    }
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} maxWidth="max-w-xl">
      <div className="space-y-4 -mt-2">
        {error&&<p role="alert">{error}</p>}
        <SearchInput
          aria-label="Search workspace"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
          placeholder="Search customer feedback, pain points, features, PRDs..."
          autoFocus
        />

        <div className="max-h-96 overflow-y-auto space-y-4 pr-1">
          {results.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-xs text-text-muted">No items found matching "{query}".</p>
              <p className="text-[11px] text-text-faint mt-1">
                Try searching for "checkout", "latency", "PRD", or "RICE".
              </p>
            </div>
          ) : (
            results.map((category) => (
              <div key={category.category} className="space-y-1.5">
                <div className="flex items-center gap-1.5 px-2 text-[10px] font-semibold text-text-muted uppercase tracking-wider">
                  {getCategoryIcon(category.category)}
                  <span>{category.category}</span>
                </div>

                <div className="space-y-1">
                  {category.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.link)}
                      className="w-full flex items-center justify-between p-2.5 rounded-lg text-left hover:bg-surface-elevated border border-transparent hover:border-border-base transition-colors group cursor-pointer"
                    >
                      <div className="min-w-0 pr-2">
                        <p className="text-xs font-medium text-text-main group-hover:text-brand transition-colors truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-text-muted truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-text-faint group-hover:text-brand shrink-0">
                        <CornerDownLeft className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-3 border-t border-border-base/70 flex items-center justify-between text-[11px] text-text-muted">
          <div className="flex items-center gap-2">
            <span>Navigation:</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-surface-elevated rounded border border-border-base">
              ESC
            </kbd>
            <span>to close</span>
          </div>
          <span className="text-[10px] text-brand font-medium">FastAPI & Mock Indexed</span>
        </div>
      </div>
    </Dialog>
  );
}

export default GlobalSearchModal;
