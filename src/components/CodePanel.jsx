import React, { useState } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';

export const CodePanel = ({ theme, btnRadius, btnGap }) => {
  const [copied, setCopied] = useState(false);

  const getSourceCode = () => {
    return `import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight 
} from 'lucide-react';

// Live Custom Configuration:
// Theme: "${theme}"
// Button Radius: "${btnRadius}"
// Button Gap: "${btnGap}"

export const CustomPagination = ({
  currentPage,
  totalPages,
  onPageChange
}) => {
  // Advanced Page Range Generation
  const getPageRange = () => {
    const range = [];
    const maxVisible = 7;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) range.push(i);
    } else {
      const active = Math.max(1, Math.min(currentPage, totalPages));
      const showLeft = active - 1 > 2;
      const showRight = active + 1 < totalPages - 1;

      if (!showLeft && showRight) {
        range.push(1, 2, 3, 4, 5, '...', totalPages);
      } else if (showLeft && !showRight) {
        range.push(1, '...');
        for (let i = totalPages - 4; i <= totalPages; i++) range.push(i);
      } else {
        range.push(1, '...', active - 1, active, active + 1, '...', totalPages);
      }
    }
    return range;
  };

  const pages = getPageRange();

  return (
    <div 
      className="dynamic-pagination-outer theme-${theme}" 
      style={{
        '--radius-btn': '${btnRadius}',
        gap: '${btnGap}'
      }}
    >
      <button 
        onClick={() => onPageChange(1)} 
        disabled={currentPage === 1}
        className="pag-btn"
      >
        <ChevronsLeft size={16} />
      </button>

      <button 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1}
        className="pag-btn"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((page, i) => (
        page === '...' ? (
          <span key={i} className="pag-dots">...</span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={\`pag-btn \${currentPage === page ? 'active' : ''}\`}
          >
            {page}
          </button>
        )
      ))}

      <button 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages}
        className="pag-btn"
      >
        <ChevronRight size={16} />
      </button>

      <button 
        onClick={() => onPageChange(totalPages)} 
        disabled={currentPage === totalPages}
        className="pag-btn"
      >
        <ChevronsRight size={16} />
      </button>
    </div>
  );
};`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getSourceCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-generator-wrapper">
      {/* Code Header */}
      <div className="code-header">
        <div className="code-header-title">
          <Terminal size={16} className="code-header-icon" />
          <span>Live Generated React Component Code</span>
        </div>
        <div className="code-actions">
          <button 
            onClick={handleCopy} 
            className={`copy-btn ${copied ? 'copied' : ''}`}
            aria-label="Copy React code to clipboard"
          >
            {copied ? (
              <>
                <Check size={14} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Body with Custom Styling Tokens */}
      <div className="code-body">
        <pre className="code-pre">
          <code>
            <span className="syntax-keyword">import</span> React <span className="syntax-keyword">from</span> <span className="syntax-string">'react'</span>;
            {"\n"}
            <span className="syntax-keyword">import</span> {"{"} ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight {"}"} <span className="syntax-keyword">from</span> <span className="syntax-string">'lucide-react'</span>;
            {"\n\n"}
            <span className="syntax-comment">// Live Custom Configurations:</span>
            {"\n"}
            <span className="syntax-comment">// Theme: "{theme}"</span>
            {"\n"}
            <span className="syntax-comment">// Button Radius: "{btnRadius}"</span>
            {"\n"}
            <span className="syntax-comment">// Button Gap: "{btnGap}"</span>
            {"\n\n"}
            <span className="syntax-keyword">export const</span> <span className="syntax-component">CustomPagination</span> = ({"{"} currentPage, totalPages, onPageChange {"}"}) =&gt; {"{"}
            {"\n"}
            {"  "}...
            {"\n"}
            {"  "}<span className="syntax-keyword">return</span> (
            {"\n"}
            {"    "}&lt;<span className="syntax-component">div</span> 
            {"\n"}
            {"      "}<span className="syntax-prop">className</span>=<span className="syntax-string">"dynamic-pagination-outer theme-{theme}"</span>
            {"\n"}
            {"      "}<span className="syntax-prop">style</span>={"{{"}
            {"\n"}
            {"        "}<span className="syntax-string">'--radius-btn'</span>: <span className="syntax-string">'{btnRadius}'</span>,
            {"\n"}
            {"        "}<span className="syntax-prop">gap</span>: <span className="syntax-string">'{btnGap}'</span>
            {"\n"}
            {"      "}{"}}"}
            {"\n"}
            {"    "}&gt;
            {"\n"}
            {"      "}&lt;<span className="syntax-component">button</span> <span className="syntax-prop">onClick</span>={"{() =&gt; onPageChange(1)}"} <span className="syntax-prop">disabled</span>={"{currentPage === 1}"} <span className="syntax-prop">className</span>=<span className="syntax-string">"pag-btn"</span>&gt;
            {"\n"}
            {"        "}&lt;<span className="syntax-component">ChevronsLeft</span> <span className="syntax-prop">size</span>={"{16}"} /&gt;
            {"\n"}
            {"      "}&lt;/<span className="syntax-component">button</span>&gt;
            {"\n"}
            {"      "}&lt;<span className="syntax-component">button</span> <span className="syntax-prop">onClick</span>={"{() =&gt; onPageChange(currentPage - 1)}"} <span className="syntax-prop">disabled</span>={"{currentPage === 1}"} <span className="syntax-prop">className</span>=<span className="syntax-string">"pag-btn"</span>&gt;
            {"\n"}
            {"        "}&lt;<span className="syntax-component">ChevronLeft</span> <span className="syntax-prop">size</span>={"{16}"} /&gt;
            {"\n"}
            {"      "}&lt;/<span className="syntax-component">button</span>&gt;
            {"\n\n"}
            {"      "}{"{"}pages.map((page, i) =&gt; page === <span className="syntax-string">'...'</span> ? (
            {"\n"}
            {"        "}&lt;<span className="syntax-component">span</span> <span className="syntax-prop">key</span>={"{i}"} <span className="syntax-prop">className</span>=<span className="syntax-string">"pag-dots"</span>&gt;...&lt;/<span className="syntax-component">span</span>&gt;
            {"\n"}
            {"      "}) : (
            {"\n"}
            {"        "}&lt;<span className="syntax-component">button</span> <span className="syntax-prop">key</span>={"{page}"} <span className="syntax-prop">onClick</span>={"{() =&gt; onPageChange(page)}"}
            {"\n"}
            {"          "}<span className="syntax-prop">className</span>="={\`pag-btn \${currentPage === page ? 'active' : ''}\`}"
            {"\n"}
            {"        "}&gt;
            {"\n"}
            {"          "}{"{page}"}
            {"\n"}
            {"        "}&lt;/<span className="syntax-component">button</span>&gt;
            {"\n"}
            {"      "})){"}"}
            {"\n\n"}
            {"      "}&lt;<span className="syntax-component">button</span> <span className="syntax-prop">onClick</span>={"{() =&gt; onPageChange(currentPage + 1)}"} <span className="syntax-prop">disabled</span>={"{currentPage === totalPages}"} <span className="syntax-prop">className</span>=<span className="syntax-string">"pag-btn"</span>&gt;
            {"\n"}
            {"        "}&lt;<span className="syntax-component">ChevronRight</span> <span className="syntax-prop">size</span>={"{16}"} /&gt;
            {"\n"}
            {"      "}&lt;/<span className="syntax-component">button</span>&gt;
            {"\n"}
            {"      "}&lt;<span className="syntax-component">button</span> <span className="syntax-prop">onClick</span>={"{() =&gt; onPageChange(totalPages)}"} <span className="syntax-prop">disabled</span>={"{currentPage === totalPages}"} <span className="syntax-prop">className</span>=<span className="syntax-string">"pag-btn"</span>&gt;
            {"\n"}
            {"        "}&lt;<span className="syntax-component">ChevronsRight</span> <span className="syntax-prop">size</span>={"{16}"} /&gt;
            {"\n"}
            {"      "}&lt;/<span className="syntax-component">button</span>&gt;
            {"\n"}
            {"    "}&lt;/<span className="syntax-component">div</span>&gt;
            {"\n"}
            {"  "});
            {"\n"}
            {"}"};
          </code>
        </pre>
      </div>
    </div>
  );
};
