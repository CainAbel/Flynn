"""The inline player and modal share one film order and one set of metadata."""
from html import escape


def home(films, deck):
    first = ('bus', 'key', 'station')
    order = {f[0]: f for f in films}
    featured = [order[k] for k in first] + [f for f in films if f[0] not in first]
    videos = []
    frames = []
    records = []
    for i, (key, title, genre, lang, duration, note) in enumerate(featured):
        state = 'hidden' if i else 'id="reel"'
        path = f'./media/films/{key}'
        videos.append(
            f'<video {state} muted playsinline preload="none" data-key="{key}" '
            f'data-title="{escape(title)}" data-duration="{duration}" data-poster="{path}.jpg" '
            f'src="{path}.mp4" aria-label="{escape(title)}"></video>'
        )
        frames.append(
            f'<button type="button" disabled data-print="{key}" data-lang="{escape(lang)}" '
            f'aria-pressed="{str(i == 0).lower()}" title="{escape(title)}" '
            f'aria-label="选片 {i+1} · {escape(title)}">'
            f'<img src="{path}.jpg" loading="lazy" alt="" width="90" height="128">'
            f'</button>'
        )
        # The expanded player reads the metadata via app.js. It does not need
        # the second set of poster images used by the standalone video page.
        records.append(
            f'<button type="button" data-film="{key}" data-genre="{escape(genre)}" data-info="{escape(note)}">'
            f'<strong>{escape(title)}</strong><small>{escape(genre)} · {escape(lang)}</small>'
            f'<time>{escape(duration)}</time></button>'
        )
    # phone.js binds relative jumps to controls within the player.
    deck = deck[:deck.index('<video')] + ''.join(videos) + (
        '<button type="button" hidden data-switch="0" class="jump-cut"></button>'
    ) + deck[deck.index('<button type="button" id="pressScreen"'):]
    _, title, genre, lang, duration, note = featured[0]
    count = len(featured)
    return f'''<section id="films" class="screening" aria-label="MakMok 样片放映室">
  <div class="projection">
    <div class="projection-line"><h2>MakMok 短片</h2><span>我负责样片与工作流</span></div>
    <div class="projection-body">
      {deck}
      <div class="strip" role="group" aria-label="从 {count} 支样片中选片">{''.join(frames)}</div>
      <div class="film-copy">
        <div aria-live="polite" class="cut-info">
          <h3>{escape(title)}</h3>
          <div class="take"><span>{escape(genre)}</span><span>{escape(lang)}</span></div>
          <p>{escape(note)}</p>
        </div>
        <div class="reel-credits">
          <a href="./resume/#cv-makmok">Code to Video 拆解</a>
          <a href="./video/#films">按画风选片</a>
          <button class="share-cut" type="button" aria-live="polite">复制本片链接</button>
        </div>
      </div>
    </div>
    <div class="film-source" hidden>{''.join(records)}</div>
  </div>
</section>'''
