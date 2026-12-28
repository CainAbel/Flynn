"""The inline player and modal share one film order and one set of metadata."""
from html import escape


def home(films, card, deck):
    first = ('bus', 'key', 'station')
    order = {f[0]: f for f in films}
    featured = [order[k] for k in first] + [f for f in films if f[0] not in first]
    videos = []
    frames = []
    for i, (key, title, genre, lang, duration, note) in enumerate(featured):
        state = 'hidden' if i else 'id="reel"'
        path = f'./media/films/{key}'
        videos.append(
            f'<video {state} muted playsinline preload="none" data-key="{key}" '
            f'data-title="{escape(title)}" data-duration="{duration}" data-poster="{path}.jpg" '
            f'src="{path}.mp4" aria-label="{escape(title)}"></video>'
        )
        frames.append(
            f'<button type="button" data-print="{key}" data-lang="{escape(lang)}" '
            f'aria-pressed="{str(i == 0).lower()}" title="{escape(title)}" '
            f'aria-label="选片 {i+1} · {escape(title)}">'
            f'<img src="{path}.jpg" loading="lazy" alt="" width="90" height="128">'
            f'<span>{i+1:02}</span></button>'
        )
    # phone.js binds relative jumps to controls within the player.
    deck = deck[:deck.index('<video')] + ''.join(videos) + (
        '<button type="button" hidden data-switch="0" class="jump-cut"></button>'
    ) + deck[deck.index('<button type="button" id="pressScreen"'):]
    _, title, genre, lang, duration, note = featured[0]
    count = len(featured)
    return f'''<section id="films" class="screening" aria-label="MakMok 样片放映室">
  <div class="projection">
    <div class="projection-line"><h2>短片放映室</h2><span>MakMok · Code to Video</span><i aria-hidden="true"></i></div>
    <div class="projection-body">
      {deck}
      <div class="strip" role="group" aria-label="从 {count} 支样片中选片">{''.join(frames)}</div>
      <div class="film-copy">
        <div class="reel-no"><span>FILM <b>01</b> / {count:02}</span><span>9:16</span></div>
        <img class="pencil-cam" alt="" loading="lazy" src="media/camera.webp" width="122" height="122"/><div aria-live="polite" class="cut-info">
          <h3>{escape(title)}</h3>
          <div class="take"><span>{genre}</span><span>{lang}</span><time>{duration}</time></div>
          <p>{escape(note)}</p>
        </div>
        <div class="take-actions">
          <button class="watch-cut" type="button" aria-haspopup="dialog">
            <svg aria-hidden="true" viewBox="0 0 24 24"><use href="#play"/></svg>放大播放
          </button>
          <button class="share-cut" type="button">复制单片链接</button>
        </div>
        <div class="reel-credits">
          <p>我为 MakMok 提供这 {count} 支样片和配套制作工作流，覆盖 {len(set(x[2] for x in featured))} 种画风和 {len(set(x[3] for x in featured))} 种语言。</p>
          <a href="./resume/#cv-makmok">镜头与工作流拆解</a>
          <a href="./video/#films">按画风选片</a>
        </div>
      </div>
    </div>
    <div class="film-source" hidden>{''.join(card(i,f) for i,f in enumerate(featured))}</div>
  </div>
</section>'''
