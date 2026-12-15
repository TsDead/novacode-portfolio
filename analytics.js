(() => {
  const goals = [
    { selector: 'a[href^="https://max.ru/u/"]', name: 'contact_max' },
    { selector: 'a[href="https://t.me/n0vacode"]', name: 'contact_telegram' }
  ];

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const goal = goals.find(item => link.matches(item.selector));
    if (goal && typeof ym === 'function') ym(115089328, 'reachGoal', goal.name);
  });
})();
