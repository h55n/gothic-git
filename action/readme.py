"""Lays the drawn cards out in a README, the way the Gothic Git site lays them out.

Cards sit side by side while their shown widths fit in 1000 dots, and otherwise start a new row. The block goes
between <!-- gothic-git:start --> and <!-- gothic-git:end -->; if the README has no such markers, the block goes
at the top and everything already in the README stays below it.
"""
import html
import os
import re

START, END = '<!-- gothic-git:start -->', '<!-- gothic-git:end -->'
WIDTH = {'banner': 840, 'header': 1000, 'stats': 495, 'pin': 495, 'langs': 495, 'activity': 840, 'list': 495,
         'quote': 840, 'divider': 840, 'medallion': 220, 'badge': 300, 'streak': 495, 'trophies': 840,
         'typing': 840, 'graph': 840, 'tiles': 840}
NAMES = {'streak': 'Streak', 'trophies': 'Trophies', 'typing': 'Typing words', 'graph': 'Activity graph', 'tiles': 'Skill tiles',
         'activity': 'A year of contributions', 'langs': 'Languages', 'quote': 'Quotation', 'divider': 'Divider'}


def read_conf(path):
    shared, cards, cur = {}, [], None
    for raw in open(path, encoding='utf-8'):
        line = raw.strip()
        if not line or line.startswith('#'):
            continue
        m = re.fullmatch(r'\[(.+)\]', line)
        if m:
            cur = {'file': m.group(1).strip()}
            cards.append(cur)
            continue
        if '=' in line:
            k, v = line.split('=', 1)
            (cur if cur is not None else shared)[k.strip()] = v.strip()
    return shared, cards


def read_facts(path):
    facts = {}
    if path and os.path.exists(path):
        for raw in open(path, encoding='utf-8'):
            if '=' in raw:
                k, v = raw.split('=', 1)
                facts[k.strip()] = v.strip()
    return facts


def fill(text, facts):
    return re.sub(r'\{([^}]+)\}', lambda m: facts.get(m.group(1).strip(), m.group(1)), text)


def block(shared, cards, facts, repo, branch):
    url = lambda f: f'https://raw.githubusercontent.com/{repo}/{branch}/{f}'
    lines, row, used = [], [], 0

    def img(c):
        kind = c.get('kind', 'banner')
        w = int(c.get('show') or WIDTH.get(kind, 840) or 0)
        words = c.get('title') or c.get('text', '').split(';')[0] or c.get('repo') or NAMES.get(kind, kind)
        alt = html.escape(re.sub(r'["<>&]', '', fill(words, facts)), quote=True)
        tag = f'<img src="{url(c["file"])}"' + (f' width="{w}"' if w else '') + f' alt="{alt}">'
        if kind == 'pin' and re.fullmatch(r'[\w.-]+/[\w.-]+', c.get('repo', '')):
            tag = f'<a href="https://github.com/{c["repo"]}">{tag}</a>'
        return tag, w

    def flush():
        nonlocal row, used
        if row:
            lines.append('<p align="center">\n' + '\n'.join(f'  {t}' for t in row) + '\n</p>')
        row, used = [], 0

    for c in cards:
        if c.get('show') == '0':
            continue
        tag, w = img(c)
        if row and used + w > 1000:
            flush()
        row.append(tag)
        used += w + 10
    flush()
    user = repo.split('/')[0]
    counter = shared.get('counter', '')
    if re.fullmatch(r'https://[^\s"<>]+', counter):
        look = shared.get('counter_look', 'candle')
        label = re.sub(r'[^\w .\'-]', '', shared.get('counter_label', 'visitors'))[:24] or 'visitors'
        src = f'{counter.rstrip("/")}/{user}.svg?look={look}&label={label.replace(" ", "%20")}'
        lines.append(f'<p align="center">\n  <img src="{html.escape(src, quote=True)}" alt="Visitors">\n</p>')
    extras = [u for u in shared.get('extra', '').split(';') if re.fullmatch(r'https://[^\s"<>]+', u.strip())]
    if extras:
        lines.append('<p align="center">\n' + '\n'.join(f'  <img src="{html.escape(u.strip(), quote=True)}" alt="">' for u in extras) + '\n</p>')
    return START + '\n' + '\n\n'.join(lines) + '\n' + END


def main():
    path = os.environ['CARD_README']
    shared, cards = read_conf(os.environ['CARD_CONFIG'])
    new = block(shared, cards, read_facts(os.environ.get('CARD_FACTS')), os.environ['GITHUB_REPOSITORY'], os.environ.get('CARD_BRANCH', 'gothic-cards'))
    old = open(path, encoding='utf-8').read() if os.path.exists(path) else ''
    if START in old and END in old and old.index(START) < old.index(END):
        out = old[:old.index(START)] + new + old[old.index(END) + len(END):]
    else:
        out = new + ('\n\n' + old if old.strip() else '\n')
    if out != old:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(out)


if __name__ == '__main__':
    main()
