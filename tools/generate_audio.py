"""Generate Kirundi audio for every phrase the app speaks, in a male and a female voice.

There is no Kirundi voice from Microsoft, Google or Apple. The voice here is Meta's open Kirundi model,
MMS-TTS (facebook/mms-tts-run, licence CC-BY-NC 4.0: free for non-commercial use, credit Meta). It is
one male voice; the female voice is the same speech with its pitch and voice colour raised (WORLD vocoder).
Native recordings, when they come, replace both (tools/add_native.py).

Run after changing the course:   pip install torch transformers scipy pyworld "setuptools<81"
                                 python tools/generate_audio.py
The model (about 145 MB) is downloaded from huggingface.co the first time. ffmpeg must be installed.
Existing files are kept, so only new phrases are generated. Writes:
  audio/male/<id>.mp3, audio/female/<id>.mp3   (id = first 10 hex chars of sha1 of the text)
  app/audio-manifest.js                        (text -> id, and the total bytes the
                                                offline download fetches, for the app)
  app/audio-timing.js                          (when each word is spoken, so the app can
                                                highlight the Kirundi and pronunciation guide in time)
"""
import hashlib
import json
import multiprocessing as mp
import os
import pathlib
import re
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODEL = os.environ.get('MMS_MODEL', 'facebook/mms-tts-run')
NOISE = (0.2, 0.2)  # less random variation than the model's own: clearer speech, nearly always
LIVELY = (0.667, 0.8)  # the model's own, for takes numbered over 100: now and then it gets a word the calm one can't
RATE = 0.85  # slower than normal; the app compensates with playbackRate, see THAI_BASE_RATE in app.js
FOLDERS = ('male', 'female')
LETTERS = r"A-Za-z'’"  # app/lang.js: notLetters
PAUSE = {',': 0.22, ';': 0.3, ':': 0.3, '.': 0.42, '!': 0.42, '?': 0.42, '…': 0.45, '—': 0.3}
# Every take is a little different (the seed). The clearest take of each phrase, chosen by tools/pick_takes.py:
# text id -> seed. A phrase that is not in the file uses seed 1.
SEEDS_FILE = ROOT / 'tools' / 'voice-takes.json'
TIMING_FILE = ROOT / 'app' / 'audio-timing.js'


def key(text):
    return hashlib.sha1(text.encode('utf-8')).hexdigest()[:10]


# ---------- the voice (one copy per worker process) ----------
W = {}


def init_worker():
    import torch
    from transformers import AutoTokenizer, VitsModel
    torch.set_num_threads(1)
    W['torch'] = torch
    W['tok'] = AutoTokenizer.from_pretrained(MODEL)
    W['model'] = VitsModel.from_pretrained(MODEL).eval()
    W['model'].speaking_rate = RATE
    W['seeds'] = json.loads(SEEDS_FILE.read_text(encoding='utf-8')) if SEEDS_FILE.exists() else {}
    W['vocab'] = W['tok'].get_vocab()
    # Catch the predicted length of every input symbol, to know when each word is said.
    W['dur'] = []
    W['model'].duration_predictor.register_forward_hook(lambda m, i, o: W['dur'].append(o.detach()))


def segments(text):
    """Split at punctuation: each piece is spoken on its own, with a short pause after it.
    Returns (piece start index in text, piece, pause seconds)."""
    out, start = [], 0
    for m in re.finditer(r'[,;:.!?…—]+', text):
        out.append((start, text[start:m.start()], max(PAUSE.get(c, 0.3) for c in m.group())))
        start = m.end()
    out.append((start, text[start:], 0))
    return [s for s in out if re.search(f'[{LETTERS}]', s[1])]


def speak(text, seed):
    """16 kHz float audio and, per word, [start s, end s, end index in text]."""
    import numpy as np
    torch, tok, model, vocab = W['torch'], W['tok'], W['model'], W['vocab']
    model.noise_scale, model.noise_scale_duration = LIVELY if seed > 100 else NOISE
    sr, hop = model.config.sampling_rate, int(np.prod(model.config.upsample_rates))  # audio samples per frame
    audio, words, t = [], [], 0.0
    for at, piece, pause in segments(text):
        # The symbols the voice reads, with where each came from in the text.
        keep = [(at + i, c) for i, c in enumerate(piece.lower().replace('’', "'")) if c in vocab]
        while keep and keep[0][1] == ' ':
            keep.pop(0)
        while keep and keep[-1][1] == ' ':
            keep.pop()
        s = ''.join(c for _, c in keep)
        s = re.sub(' +', ' ', s)
        keep2, prev = [], None
        for i, c in keep:  # drop repeated spaces the same way
            if c == ' ' and prev == ' ':
                continue
            keep2.append((i, c)); prev = c
        keep = keep2
        ids = tok(s, return_tensors='pt')
        torch.manual_seed(seed)
        W['dur'].clear()
        with torch.no_grad():
            wav = model(**ids).waveform[0].numpy()
        # Frames per input symbol, as the model computes them (ceil(exp(log duration) / rate)).
        logd = W['dur'][-1][0, 0]
        frames = torch.ceil(torch.exp(logd) / RATE).long().tolist()
        # The tokenizer puts a blank between symbols: blank, s0, blank, s1, …, blank.
        ends, acc = [], 0
        for k, f in enumerate(frames):
            acc += f
            ends.append(acc)
        sym_start = [ends[2 * j] for j in range(len(s))]      # after the blank before it
        sym_end = [ends[2 * j + 1] for j in range(len(s))]
        j = 0
        while j < len(s):
            if s[j] == ' ':
                j += 1
                continue
            k = j
            while k + 1 < len(s) and s[k + 1] != ' ':
                k += 1
            words.append([t + sym_start[j] * hop / sr, t + sym_end[k] * hop / sr, keep[k][0] + 1])
            j = k + 1
        audio.append(wav)
        t += len(wav) / sr
        if pause:
            audio.append(np.zeros(int(pause * sr), dtype=wav.dtype))
            t += pause
    if not audio:
        return np.zeros(int(0.3 * sr), dtype='float32'), [], sr
    return np.concatenate(audio), words, sr


def feminize(w, sr):
    """The same speech, higher: pitch x1.65 and formants x1.12 (WORLD vocoder, timing unchanged)."""
    import numpy as np
    import pyworld as pw
    x = w.astype(np.float64)
    f0, t = pw.harvest(x, sr, f0_floor=70, f0_ceil=400, frame_period=5)
    sp = pw.cheaptrick(x, f0, t, sr)
    ap = pw.d4c(x, f0, t, sr)
    n = sp.shape[1]
    freqs = np.arange(n)
    src = np.clip(freqs / 1.12, 0, n - 1)
    sp2 = np.array([np.interp(src, freqs, row) for row in sp])
    ap2 = np.array([np.interp(src, freqs, row) for row in ap])
    y = pw.synthesize(f0 * 1.65, sp2, ap2, sr, 5)[:len(w)]
    peak = max(1e-9, float(np.abs(y).max()))
    return y / peak * min(0.95, float(np.abs(w).max()))


def to_mp3(w, sr, out):
    import numpy as np
    import scipy.io.wavfile as wf
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as f:
        wf.write(f.name, sr, (np.clip(w, -1, 1) * 32767).astype(np.int16))
    try:
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f.name, '-af', 'apad=pad_dur=0.15',
                        '-ar', '24000', '-ac', '1', '-b:a', '48k', str(out)], check=True)
    finally:
        os.unlink(f.name)


def job(text):
    """Make both voices for one text. Returns (text, timing ms list or None, error)."""
    try:
        w, words, sr = speak(text, W['seeds'].get(key(text), 1))
        flat = []
        for a, b, end in words:
            flat += [round(a * 1000), round(b * 1000), end, 1]
        outs = {f: ROOT / 'audio' / f / f'{key(text)}.mp3' for f in FOLDERS}
        if not (outs['male'].exists() and outs['male'].stat().st_size):
            to_mp3(w, sr, outs['male'])
        if not (outs['female'].exists() and outs['female'].stat().st_size):
            to_mp3(feminize(w, sr), sr, outs['female'])
        return text, flat, None
    except Exception as e:  # noqa: BLE001
        return text, None, repr(e)


def spoken_words(text, flat):
    """The single words in `text`, as the app cuts them (app.js: wordsOf)."""
    out, prev = [], 0
    ends = flat[2::4]
    if not ends or any(e <= 0 for e in ends):
        return out
    for i, end in enumerate(ends):
        piece = text[prev:len(text) if i == len(ends) - 1 else end]
        prev = end
        word = re.sub(f'[^{LETTERS}]', '', piece)
        if word:
            out.append(word)
    return out


def save_timing(timing, texts):
    keep = {key(t) for t in texts}
    data = {k: v for k, v in sorted(timing.items()) if k in keep and v}
    TIMING_FILE.write_text(
        '// Generated by tools/generate_audio.py: audio file id -> word timings per voice (m / f),\n'
        '// 4 numbers per word: start ms, end ms, end of the word in the text, syllables.\n'
        'window.TIMING = ' + json.dumps(data, separators=(',', ':')).replace('},"', '},\n"') + ';\n',
        encoding='utf-8')


def load_timing():
    if not TIMING_FILE.exists():
        return {}
    src = TIMING_FILE.read_text(encoding='utf-8')
    return json.loads(src[src.index('{'):src.rindex('}') + 1])


def run(pool, texts, timing, failures):
    todo = [t for t in texts if not (all((ROOT / 'audio' / f / f'{key(t)}.mp3').exists() for f in FOLDERS)
                                     and timing.get(key(t), {}).get('m'))]
    for n, (text, flat, err) in enumerate(pool.imap_unordered(job, todo, chunksize=4), 1):
        if err:
            failures.append((text, err))
            print('FAILED', text, err)
            continue
        timing[key(text)] = {'m': flat, 'f': flat}  # the female voice keeps the male voice's timing
        print(f'{n}/{len(todo)} {text}')
        if n % 200 == 0:
            save_timing(timing, texts)


def main():
    for f in FOLDERS:
        (ROOT / 'audio' / f).mkdir(parents=True, exist_ok=True)
    texts = json.loads(subprocess.check_output(['node', str(ROOT / 'tools' / 'list-texts.js')], encoding='utf-8'))
    timing = load_timing()
    failures = []
    with mp.Pool(int(os.environ.get('JOBS', os.cpu_count() or 2)), initializer=init_worker) as pool:
        try:
            run(pool, texts, timing, failures)
            # Every word on its own, for tapping a word in the follow-along text.
            have = set(texts)
            words = sorted({w for t in texts for w in spoken_words(t, timing.get(key(t), {}).get('m') or [])} - have)
            texts = texts + words
            run(pool, words, timing, failures)
        finally:
            save_timing(timing, texts)

    manifest = {t: key(t) for t in sorted(texts)}
    files = [ROOT / 'audio' / f / f'{i}.mp3' for i in sorted(set(manifest.values())) for f in FOLDERS]
    total_bytes = sum(f.stat().st_size for f in files if f.exists())
    (ROOT / 'app' / 'audio-manifest.js').write_text(
        '// Generated by tools/generate_audio.py: Kirundi text -> audio file id.\n'
        'window.AUDIO = ' + json.dumps(manifest, ensure_ascii=False, indent=1) + ';\n'
        '// Every file the offline download fetches, both voices, in bytes.\n'
        f'window.AUDIO_BYTES = {total_bytes};\n',
        encoding='utf-8')
    print(f'{len(texts)} phrases x {len(FOLDERS)} voices; {len(failures)} failed')
    sys.exit(1 if failures else 0)


if __name__ == '__main__':
    main()
