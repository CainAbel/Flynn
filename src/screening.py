"""The inline player and modal share one film order and one set of metadata."""
from html import escape


# Seconds verified against the public cuts. Each note describes what is on screen.
moments = {
    'bus':(10, '我把街面和地下室放进同一幅画面。看清梯子，就知道乘客去了哪儿。'),
    'key':(24, '我先给三把锁一个特写，把开箱的动作往后留一拍。'),
    'wave':(52, '我把灯塔留在前景，让人一眼看出身后的浪有多高。'),
    'buttons':(7, '我让每个座位亮起对应的颜色，把一百个人的选择画在一起。'),
    'midnight':(36, '我把钥匙放在倒计时下方，让人同时看到诱惑和期限。'),
    'redkey':(20, '我把数字悬在两人头顶，让观众一边看信封交接，一边盯住分数。'),
    'game':(28, '我让两只手柄在同一个镜头里出现。找回手柄，也就找回了玩伴。'),
    'signal':(36, '我让闸门只抬高一点，刚够人钻过去。逃生的时间有多紧，看门缝就知道了。'),
    'cable':(12, '我把剩余电量推到画面中央。接下来每次用电，观众都知道代价。'),
    'station':(28, '我给两点十七分一个钟面特写，提醒观众想起开场的值夜规则。'),
    'rewind':(60, '我从人物对话切到手指按下倒带键，让观众看清这次重来的起点。')
}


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
        second, line = moments[key]
        minutes, seconds = map(int, duration.split(':'))
        assert 0 <= second < minutes * 60 + seconds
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
            f'<button type="button" data-film="{key}" data-genre="{escape(genre)}" data-info="{escape(line)}" data-second="{second}">'
            f'<strong>{escape(title)}</strong><small>{escape(genre)} · {escape(lang)}</small>'
            f'<time>{escape(duration)}</time></button>'
        )
    # phone.js binds relative jumps to controls within the player.
    deck = deck[:deck.index('<video')] + ''.join(videos) + (
        '<button type="button" hidden data-switch="0" class="jump-cut"></button>'
    ) + deck[deck.index('<button type="button" id="pressScreen"'):]
    title_key, title, genre, lang, duration, _ = featured[0]
    note = moments[title_key][1]
    count = len(featured)
    return f'''<section id="films" class="screening" aria-label="MakMok 样片放映室">
  <div class="projection">
    <div class="projection-line"><h2>代码短片</h2><span>我为 MakMok 制作的样片</span></div>
    <div class="projection-body">
      {deck}
      <div class="strip" role="group" aria-label="从 {count} 支样片中选片">{''.join(frames)}</div>
      <div class="film-copy">
        <div aria-live="polite" class="cut-info">
          <h3>{escape(title)}</h3>
          <div class="take"><span>{escape(genre)}</span><span>{escape(lang)}</span></div>
          <button class="see-shot" type="button" aria-controls="screen" disabled><time></time> 看这一镜</button>
          <p>{escape(note)}</p>
        </div>
        <div class="reel-credits">
          <details class="maker-note">
            <summary>我怎么用代码拍短片？</summary>
            <p>我为 MakMok 做了这些样片和配套的制作流程。比如《那把钥匙》，我把手、箱子和人物表情分层，用脚本控制手伸出去、表情变化和切镜的时机。</p>
            <p>换一种语言，台词长短就变了。我保留角色和场景，把动作、字幕和切镜时间按新配音重新对齐。</p>
            <button type="button" class="show-example">看《那把钥匙》的特写</button>
          </details>
          <a href="./video/#films">按画风选片</a>
          <button class="share-cut" type="button" aria-live="polite">复制本片链接</button>
        </div>
      </div>
    </div>
    <div class="film-source" hidden>{''.join(records)}</div>
  </div>
</section>'''
