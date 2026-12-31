"""거리를 나타내는 부품 그림. 나머지 부품은 figures/art/*.svg에 있다."""
import math
INK = "#1f2421"
def f(v): s = f"{v:.1f}"; return s[:-2] if s.endswith(".0") else s
def p(d, fill="none", w=0, c=INK, x=""):
    s = f' stroke="{c}" stroke-width="{w}"' if w else ""
    return f'<path d="{d}" fill="{fill}"{s}{x}/>'
def g(body, t="", x=""): return f'<g{f" transform={chr(34)}{t}{chr(34)}" if t else ""} stroke-linejoin="round" stroke-linecap="round"{x}>{body}</g>'
def c(x, y, r, fill, w=0, col=INK, x_=""): return f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r) if r>=1 else round(r,2)}" fill="{fill}"' + (f' stroke="{col}" stroke-width="{w}"' if w else "") + x_ + "/>"
def au():      # 태양~지구 거리: 태양의 지름은 실제 비율(거리의 약 0.93 %)
    return g(p("M-50 -9H50", "none", .35, "#9fb4d6", ' stroke-dasharray="1.6 1.2"') + c(-50, -9, 1.6, "#ffb23e", x_=' opacity=".35"') + c(-50, -9, .47, "#ffd75e") + c(50, -9, 1.5, "none", .3, "#8fc7ff") + c(50, -9, .22, "#8fc7ff"))
def nstar():
    def st(x, col, r): return c(x, -14, r * 3.2, col, x_=' opacity=".2"') + p(f"M{x} {f(-14-r*4.5)}L{f(x+r*.5)} {f(-14-r*.5)}L{f(x+r*4.5)} -14L{f(x+r*.5)} {f(-14+r*.5)}L{x} {f(-14+r*4.5)}L{f(x-r*.5)} {f(-14+r*.5)}L{f(x-r*4.5)} -14L{f(x-r*.5)} {f(-14-r*.5)}z", col) + c(x, -14, r, "#fff")
    return g(p("M-46 -14H46", "none", .35, "#9fb4d6", ' stroke-dasharray="1.6 1.2"') + st(-50, "#ffd24a", 1.2) + st(50, "#ff8f6b", .9))
