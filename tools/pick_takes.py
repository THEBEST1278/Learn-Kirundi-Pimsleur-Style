"""Choose the clearest take of every phrase the computer voice says.

The voice (tools/generate_audio.py) sounds a little different with every seed, and some takes blur a sound.
This makes a few takes of each text, lets Meta's Kirundi speech recognizer (facebook/mms-1b-all) write
down what it hears, and keeps the seed whose words come out closest to the text: tools/voice-takes.json.
It is not a native ear: a low score only means "listen to this one". Texts already in the file are skipped,
unless --retry is given: then each is listened to again, and the unclear ones get more takes.

Run before generate_audio.py:   python tools/pick_takes.py        (about 6 GB of memory while it starts)
Prints the texts that no take got right, worst first.
"""
import difflib
import json
import multiprocessing as mp
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generate_audio as g  # noqa: E402

ASR = 'facebook/mms-1b-all'
TAKES = [1, 2, 3, 4, 5, *range(101, 109)]  # over 100: livelier takes (generate_audio.py: LIVELY)
GOOD, FAIR = 0.95, 0.85  # stop at a GOOD take; after three takes a FAIR one will do
JOBS = int(os.environ.get('JOBS', os.cpu_count() or 2))
norm = lambda s: re.sub('[^a-z]', '', s.lower())


def load():
    """Both models, once: the workers are forked afterwards and share them."""
    g.init_worker()
    from transformers import AutoProcessor, Wav2Vec2ForCTC
    g.W['proc'] = AutoProcessor.from_pretrained(ASR, target_lang='run')
    asr = Wav2Vec2ForCTC.from_pretrained(ASR, target_lang='run', ignore_mismatched_sizes=True).eval()
    # 8-bit weights: hears the same, twice as fast
    torch = g.W['torch']
    g.W['asr'] = torch.ao.quantization.quantize_dynamic(asr, {torch.nn.Linear}, dtype=torch.qint8)


def spoken(text):
    """What the voice says for a text: the same for 'Bonjou!' and 'bonjou', so it is picked once."""
    s = g.segments(text)
    return tuple((p.strip().lower().replace('’', "'"), 0 if i == len(s) - 1 else w) for i, (_, p, w) in enumerate(s))


def pick(job):
    text, first = job  # first: the take in use now, if there is one
    import numpy as np
    best = (-1, 1, '')
    seeds = [first, *(s for s in TAKES if s > 100)] if first else TAKES
    for n, seed in enumerate(seeds, 1):
        w, _, sr = g.speak(text, seed)
        x = np.concatenate([np.zeros(sr // 4), w, np.zeros(sr // 4)]).astype('float32')
        with g.W['torch'].no_grad():
            ids = g.W['asr'](**g.W['proc'](x, sampling_rate=sr, return_tensors='pt')).logits.argmax(-1)[0]
        heard = g.W['proc'].decode(ids)
        score = difflib.SequenceMatcher(None, norm(text), norm(heard)).ratio()
        if score > best[0]:
            best = (score, seed, heard)
        if score >= GOOD or ((first or n >= 3) and best[0] >= FAIR):
            break
    return text, best


def main():
    texts = json.loads(subprocess.check_output(['node', str(g.ROOT / 'tools' / 'list-texts.js')], encoding='utf-8'))
    words = {w for t in texts for w in (re.sub(f'[^{g.LETTERS}]', '', x) for x in t.split()) if w}
    texts = [t for t in dict.fromkeys(texts + sorted(words)) if g.segments(t)]
    done = json.loads(g.SEEDS_FILE.read_text(encoding='utf-8')) if g.SEEDS_FILE.exists() else {}
    retry = '--retry' in sys.argv
    groups = {}
    for t in texts:
        if retry or g.key(t) not in done:
            groups.setdefault(spoken(t), []).append(t)
    todo, low = [(v[0], done.get(g.key(v[0]))) for v in groups.values()], []
    keep = {g.key(t) for t in texts}
    save = lambda: g.SEEDS_FILE.write_text(json.dumps({k: v for k, v in sorted(done.items()) if k in keep}, indent=0) + '\n', encoding='utf-8')
    load()
    with mp.get_context('fork').Pool(JOBS) as pool:
        for n, (text, (score, seed, heard)) in enumerate(pool.imap_unordered(pick, todo), 1):
            for t in groups[spoken(text)]:
                done[g.key(t)] = seed
            print(round(score, 2), seed, text, heard, sep=' | ', flush=True)
            if score < 0.8:
                low.append((round(score, 2), text, heard))
            if n % 50 == 0:
                save()
                print(f'{n}/{len(todo)}', flush=True)
    save()
    for row in sorted(low):
        print(*row, sep=' | ')
    print(f'{len(todo)} texts, {len(low)} unclear')


if __name__ == '__main__':
    main()
