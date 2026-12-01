(() => {
  const collapsedHeight = 360;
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

    const label = !language || ['console', 'plaintext', 'text'].includes(language)
      ? 'TERMINAL'
      : language.toUpperCase();
    const terminal = document.createElement('div');
    terminal.className = 'terminal-window';

    const titlebar = document.createElement('div');
    titlebar.className = 'terminal-titlebar';

    const title = document.createElement('span');
    title.className = 'terminal-title';
    title.textContent = label;
    titlebar.appendChild(title);

    const controls = document.createElement('span');
    controls.className = 'terminal-window-controls';
    controls.setAttribute('aria-hidden', 'true');
    controls.innerHTML = '<span class="terminal-window-control terminal-window-control--minimize"></span><span class="terminal-window-control terminal-window-control--maximize"></span><span class="terminal-window-control terminal-window-control--close"></span>';
    titlebar.appendChild(controls);

    block.parentNode.insertBefore(terminal, block);
    terminal.append(titlebar, block);
    block.classList.add('terminal-body');

    if (pre.scrollHeight <= collapsedHeight) {
      return;
    }

    terminal.classList.add('is-collapsed');

    const toggle = document.createElement('button');
    toggle.className = 'terminal-expand';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Expand full output');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.title = 'Expand full output';
    toggle.addEventListener('click', () => {
      const expanded = terminal.classList.toggle('is-expanded');
      terminal.classList.toggle('is-collapsed', !expanded);
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.setAttribute('aria-label', expanded ? 'Collapse output' : 'Expand full output');
      toggle.title = expanded ? 'Collapse output' : 'Expand full output';
    });
    terminal.appendChild(toggle);
  });
})();
