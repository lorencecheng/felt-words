import sys, os, re, base64, urllib.request
from PIL import Image, ImageFilter
from collections import deque

def kill_white(im, th=232, neutral=14, feather=3):
    im = im.convert('RGBA'); w, h = im.size
    px = im.load()
    seen = bytearray(w*h)
    q = deque()
    for x in range(w):
        for y in (0, h-1):
            q.append((x, y))
    for y in range(h):
        for x in (0, w-1):
            q.append((x, y))
    while q:
        x, y = q.popleft()
        i = y*w + x
        if seen[i]: continue
        r, g, b, a = px[x, y]
        if a < 8 or not (r >= th and g >= th and b >= th and max(r, g, b) - min(r, g, b) <= neutral):
            continue
        seen[i] = 1
        px[x, y] = (r, g, b, 0)
        if x > 0: q.append((x-1, y))
        if x < w-1: q.append((x+1, y))
        if y > 0: q.append((x, y-1))
        if y < h-1: q.append((x, y+1))
    if feather:
        a = im.getchannel('A').filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(feather))
        im.putalpha(a)
    return im

# 用法: python3 tools/felt.py word:code ...
t=open('src/clay.ts').read()
new=[]
for arg in sys.argv[1:]:
    word, code = arg.split(':')
    p=f'assets/felt/{word}.png'
    if not os.path.exists(p):
        urllib.request.urlretrieve(f'https://aka.doubaocdn.com/s/{code}', p)
    im=Image.open(p).convert('RGBA')
    if max(im.getchannel('A').getpixel(c) for c in [(0,0),(im.size[0]-1,0),(0,im.size[1]-1),(im.size[0]-1,im.size[1]-1)]) > 10:
        im = kill_white(im)
    im=im.resize((560,560), Image.LANCZOS)
    out=f'assets/feltwebp/{word}.webp'
    im.save(out,'WEBP',quality=86,method=6)
    b=base64.b64encode(open(out,'rb').read()).decode()
    k = word if re.fullmatch(r'[A-Za-z0-9_-]+', word) else '"'+word+'"'
    line='  %s: "%s",\n'%(k,b)
    # 已存在则替换
    pat = r'\n  (?:%s|"%s"): "[^"]*",' % (re.escape(word), re.escape(word))
    if re.search(pat, t):
        t=re.sub(pat, '\n'+line.rstrip('\n'), t)
    else:
        t=t.replace('export const CLAY: Record<string, string> = {\n','export const CLAY: Record<string, string> = {\n'+line,1)
    new.append((word, os.path.getsize(out)))
for w,s in new: print(w, s)
open('src/clay.ts','w').write(t)
print('total entries', len(re.findall(r'\n  [a-zA-Z0-9_-]+: "', t)))
