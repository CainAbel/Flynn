// Links distributed before the homepage was separated retain their query and fragment.
(() => {
  const routes = [
    [/^film-/, 'video/'],
    [/^(?:work-|file-|skill-|field-|channel(?:-|$)|(?:films|projects|skills|industries|path|about|notes|letters|minip)$)/, 'explore.html'],
    [/^(?:job-|cv-|result-|creative$|journey$)/, 'resume/'],
    [/^(?:case[0-6]$|module-|metrics|tradeoff$|agent$|new-rules$)/, 'product/'],
    [/^build$/, 'build/'], [/^gov$/, 'gov/']
  ];
  function follow() {
    let hash=location.hash;
    if (hash==='#file-inbox'||hash==='#file-automation') hash=hash.replace('#file-', '#module-');
    if (hash.startsWith('#file-') && !/^#file-(agent|team|billing)$/.test(hash)) hash='#projects';
    const route = routes.find(([pattern]) => pattern.test(hash.slice(1)));
    if (!route) return;
    location.replace('./' + route[1] + location.search + hash);
  }
  follow();
  addEventListener('hashchange',follow);
})();
