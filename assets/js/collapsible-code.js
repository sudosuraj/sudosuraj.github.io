(() => {
  const collapsedHeight = 600;
  const terminalLanguages = new Set([
    'bash',
    'batch',
    'cmd',
    'console',
    'dos',
    'fish',
    'peda',
    'powershell',
    'pwsh',
    'sh',
    'shell',
    'terminal',
    'zsh'
  ]);
  const terminalOutputPattern =
    /(?:^|\n)\s*(?:# Nmap\b|Starting Nmap\b|Nmap scan report\b|PORT\s+STATE\s+SERVICE\b|ftp>\s|220 \(vsFTPd|230 Login successful\.|Connected to \S+|(?:file|zip2john|nmap|ftp|cat)\s+\S+)/m;

  document.querySelectorAll('.highlighter-rouge .rouge-code > pre, .highlighter-rouge pre.highlight').forEach((pre) => {
    const block = pre.closest('.highlighter-rouge');

    if (!block || block.closest('details') || block.closest('.terminal-window')) {
      return;
    }

    const languageClass = `${block.className} ${pre.className}`.match(/language-([\w+#.-]+)/);
    const language = languageClass ? languageClass[1].toLowerCase() : '';
    const code = pre.querySelector('code') || pre;
    const text = code.textContent.replace(/^\s*\d+\s?/gm, '').trim();
    const isTerminalLanguage = terminalLanguages.has(language);
    const isTerminalOutput = (!language || ['plaintext', 'text'].includes(language)) &&
      terminalOutputPattern.test(text);

    if (!isTerminalLanguage && !isTerminalOutput) {
      return;
    }

    const terminal = document.createElement('div');
    terminal.className = 'terminal-window';

    block.parentNode.insertBefore(terminal, block);
    terminal.appendChild(block);
    block.classList.add('terminal-body');

    if (pre.scrollHeight <= collapsedHeight) {
      return;
    }

    terminal.classList.add('is-output-collapsed');

    const toggle = document.createElement('button');
    toggle.className = 'terminal-expand';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Expand full output');
    toggle.title = 'Expand full output';
    toggle.addEventListener('click', () => {
      const expanded = terminal.classList.toggle('is-output-expanded');
      terminal.classList.toggle('is-output-collapsed', !expanded);

      const label = expanded ? 'Show less output' : 'Expand full output';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    });
    terminal.appendChild(toggle);
  });
})();
