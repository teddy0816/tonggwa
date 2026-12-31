"""평가원 스타일 삽화 도구. 좌표와 굵기 단위는 모두 pt(시험지 기준), SVG 1단위 = 1pt."""
import math
FRAME, TICK, CURVE, FINE = .4, .3, .7, .2      # 외곽 틀 / 눈금·지시선·윤곽 / 그래프 곡선 / 보조 격자
DASH = {.2: "1.2 .8", .3: "1.5 1", .5: "2.4 1.2", .7: "2.9 1.9"}
FS, FS_S = 8, 7                                 # 기본 글자 / 작은 글자
FONT = "'Noto Sans','Noto Sans KR',sans-serif"  # 사이트와 동일
MATH = FONT                                     # 수식 글꼴: 미정(정해지면 이 줄만 교체)
def K(k):
    v = round(255 * (1 - k / 100)); return f"#{v:02x}{v:02x}{v:02x}"
def n(v): return f"{v:.2f}".rstrip("0").rstrip(".") if "." in f"{v:.2f}" else f"{v}"
def line(x1, y1, x2, y2, w=TICK, dash=False, k=100, cap="butt"):
    d = f' stroke-dasharray="{DASH[w]}"' if dash else ""
    return f'<line x1="{n(x1)}" y1="{n(y1)}" x2="{n(x2)}" y2="{n(y2)}" stroke="{K(k)}" stroke-width="{w}" stroke-linecap="{cap}"{d}/>'
def path(d, fill=None, w=TICK, dash=False, k=100, extra=""):
    f = "none" if fill is None else fill if isinstance(fill, str) else K(fill)
    s = f'stroke="{K(k)}" stroke-width="{w}" stroke-linejoin="round"' if w else 'stroke="none"'
    ds = f' stroke-dasharray="{DASH[w]}"' if dash else ""
    return f'<path d="{d}" fill="{f}" {s}{ds} {extra}/>'
def circ(x, y, r, fill=0, w=TICK, extra=""):
    f = fill if isinstance(fill, str) else K(fill)
    s = f'stroke="#000" stroke-width="{w}"' if w else ""
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{f}" {s} {extra}/>'
def ell(x, y, rx, ry, fill=None, w=TICK, dash=False, extra=""):
    f = "none" if fill is None else fill if isinstance(fill, str) else K(fill)
    s = f'stroke="#000" stroke-width="{w}"' if w else ""
    ds = f' stroke-dasharray="{DASH[w]}"' if dash else ""
    return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(rx)}" ry="{n(ry)}" fill="{f}" {s}{ds} {extra}/>'
def rect(x, y, w_, h, fill=None, w=FRAME, rx=0):
    f = "none" if fill is None else fill if isinstance(fill, str) else K(fill)
    r = f' rx="{rx}"' if rx else ""
    return f'<rect x="{n(x)}" y="{n(y)}" width="{n(w_)}" height="{n(h)}" fill="{f}" stroke="#000" stroke-width="{w}"{r}/>'
def text(x, y, s, size=FS, a="middle", halo=0, math_=False):
    h = f' stroke="#fff" stroke-width="{halo}" stroke-linejoin="round" paint-order="stroke"' if halo else ""
    c = ' class="math"' if math_ else ""
    return f'<text x="{n(x)}" y="{n(y)}" font-size="{size}" text-anchor="{a}"{h}{c}>{s}</text>'
def p10(e, pre="", post="", size=FS):
    s = str(e).replace("-", "−")
    return f'{pre}10<tspan font-size="{n(size*.68)}" dy="{n(-size*.36)}">{s}</tspan>' + (f'<tspan dy="{n(size*.36)}">{post}</tspan>' if post else "")
def head(x, y, ang, L=4.6, W=2.9):
    """평가원 화살촉: 가늘고 길며 뒤가 오목하다. (x,y)는 끝점, ang은 도(오른쪽 0, 아래 90)."""
    p = lambda u, v: (x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a))
    a = math.radians(ang); q = [p(0, 0), p(-L * .55, W * .2), p(-L, W / 2), p(-L * .78, 0), p(-L, -W / 2), p(-L * .55, -W * .2)]
    s = [f"{n(i)} {n(j)}" for i, j in q]
    return f'<path d="M{s[0]}Q{s[1]} {s[2]}L{s[3]}L{s[4]}Q{s[5]} {s[0]}z" fill="#000"/>'
def arrow(x1, y1, x2, y2, w=TICK, both=False, small=False):
    L, W = (3.2, 2.2) if small else (4.6, 2.9)
    an = math.degrees(math.atan2(y2 - y1, x2 - x1)); c, s = math.cos(math.radians(an)), math.sin(math.radians(an))
    b = L * .7; o = line(x1 + (c * b if both else 0), y1 + (s * b if both else 0), x2 - c * b, y2 - s * b, w) + head(x2, y2, an, L, W)
    return o + (head(x1, y1, an + 180, L, W) if both else "")
def svg(w, h, title, body, defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}" role="img" aria-label="{title}" '
            f'font-family="{FONT}" fill="#000"><title>{title}</title>' + (f"<defs>{defs}</defs>" if defs else "") + body + "</svg>")
