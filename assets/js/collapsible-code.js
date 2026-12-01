(() => {
  const collapsedHeight = 360;

  document.querySelectorAll('.highlighter-rouge pre').forEach((pre) => {
    const block = pre.closest('.highlighter-rouge');

    if (!block || block.closest('details')) {
      return;
    }

    const languageClass = `${block.className} ${pre.className}`.match(/language-([\w+#.-]+)/);
    const language = languageClass ? languageClass[1].replace(/[-_]+/g, ' ') : 'terminal';
    const label = language === 'console' ? 'TERMINAL' : language.toUpperCase();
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
