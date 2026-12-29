// Keep a shared account in view when the directory changes sections.
(() => {
  const channel = document.getElementById('channel');
  if (!channel) return;
  function reveal() {
    const profile = document.getElementById(location.hash.slice(1));
    if (profile?.parentElement !== channel) return;
    requestAnimationFrame(() => profile.scrollIntoView({block:'nearest', behavior:'instant'}));
  }
  addEventListener('hashchange', reveal);
  reveal();

  // Share the profile being read, without making a new history entry for each note.
  channel.addEventListener('click', event => {
    const profile = event.target.closest('.creator-row');
    if (!profile || !event.target.closest('summary, a, button')) return;
    history.replaceState(history.state, '', '#' + profile.id);
  });
})();
