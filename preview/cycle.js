(() => {
  const pilot = window.eviPilot;
  if (!pilot) return;
  const longDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  const month = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const values = {
    pillars: pilot.reports.length,
    relationships: pilot.dependencies.length,
    cutoff: longDate.format(new Date(pilot.cutoff)),
    reassessment: longDate.format(new Date(pilot.reassessment)),
    reassessmentMonth: month.format(new Date(pilot.reassessment)),
  };
  for (const item of document.querySelectorAll('[data-cycle-text]')) {
    const value = values[item.dataset.cycleText];
    if (value !== undefined) item.textContent = value;
  }
})();
