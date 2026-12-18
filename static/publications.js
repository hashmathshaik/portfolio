document.querySelectorAll('#publications .year-header').forEach(header => {
    const papers = header.nextElementSibling.matches('ul')
        ? header.nextElementSibling.children
        : header.parentElement.querySelectorAll('.publication');
    const extra = Array.from(papers).slice(2);
    if (!extra.length) return;

    const year = header.textContent.trim();
    extra.forEach((paper, i) => {
        paper.id ||= `paper-${year}-${i + 3}`;
    });

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'year-toggle';
    button.setAttribute('aria-controls', extra.map(paper => paper.id).join(' '));
    const action = document.createElement('span');
    button.append(year, action);
    header.replaceChildren(button);

    function setExpanded(expanded) {
        button.setAttribute('aria-expanded', String(expanded));
        action.textContent = expanded ? 'Show fewer' : `Show ${extra.length} more`;
        extra.forEach(paper => paper.classList.toggle('paper-collapsed', !expanded));
    }

    setExpanded(false);
    button.addEventListener('click', () => setExpanded(button.getAttribute('aria-expanded') !== 'true'));
});
