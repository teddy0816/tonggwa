"""개념 삽화를 만들어 site/content/figures.js로 저장한다. 실행: python3 figures/src/build.py
파이썬 기본 라이브러리만 쓴다. 그림 속 {{atom}} 자리는 브라우저가 같은 파일의 부품 그림으로 채운다."""
import json, math, re, os
from kice import *
import art as A
HERE = os.path.dirname(os.path.abspath(__file__))
G = json.load(open(os.path.join(HERE, "globe.json")))
def thin(d, tol, mn):
    out = []
    for sub in re.findall(r"M[^M]+", d):
        z = sub.rstrip().endswith("Z"); P = [tuple(map(float, q.split(","))) for q in re.findall(r"-?[\d.]+,-?[\d.]+", sub)]
        Q = [P[0]]
        for q in P[1:]:
            if math.dist(q, Q[-1]) >= tol: Q.append(q)
        if len(Q) < mn: continue
        out.append("M" + "L".join(f"{a:.0f} {b:.0f}" for a, b in Q) + ("z" if z else ""))
    return "".join(out)
LAND, GRAT = thin(G["land"], 3.5, 5), thin(G["grat"], 9, 2)
W = 220
PHY, BIO, EAR, AC = "#b23b3b", "#2e7a34", "#2d5a9c", "#5f9c14"
MIC, MAC = "#efeafa", "#e6f2ea"            # 미시·거시 바탕
E = {"atom": A.atom(), "water": A.water(), "dna": A.dna(), "virus": A.virus(), "rbc": A.rbc(), "hair": A.hair(), "ant": A.ant(), "person": A.person(), "tree": A.tree(), "everest": A.everest(),
     "earth": A.earth(LAND, GRAT), "sun": A.sun(), "au": A.au(), "solar": A.solar(), "nstar": A.nstar(), "galaxy": A.galaxy()}
def put(k, x, y, s): return f'<g transform="translate({n(x)} {n(y)}) scale({s/100:.4f})">{{{{{k}}}}}</g>'
def ct(s, col): return s.replace("<text ", f'<text fill="{col}" ', 1)
# 1. 공간 규모
X = lambda e: 14 + (e + 10) * 8.75
AX = 92; b = []
b.append(arrow(6, AX, W - 3, AX, .4))
for e in range(-10, 13):
    b.append(line(X(e), AX - (3 if e % 5 == 0 else 1.8), X(e), AX))
    if e % 5 == 0: b.append(text(X(e), AX + 9.5, p10(e), math_=True))
b.append(text(W - 3, AX - 6, "길이(m)", a="end"))
drop = lambda x, a, c: line(x, a, x, c, .3, True)
xs = [X(math.log10(v)) for v in (1e-10, 7.5e-6, 1.7, 1.27e7)]
b += [drop(xs[0], 69, AX), put("atom", xs[0], 69, 25), drop(xs[1], 67, AX), put("rbc", xs[1], 65.5, 24), drop(xs[2], 71, AX), put("person", xs[2], 71, 31), drop(xs[3], 70, AX), put("earth", xs[3], 70, 26)]
for s, x in zip(("원자", "적혈구", "사람의 키", "지구의 지름"), xs): b.append(text(max(x, 11), 37.5, s))
for x in xs: b.append(circ(x, AX, 1.5, PHY, 0))
xm, xsn = X(math.log10(8849)), X(math.log10(1.5e11))
b += [drop(xm, AX, 112), put("everest", xm, 136.5, 24), circ(xm, AX, 1.5, PHY, 0), text(xm - 1, 147, "에베레스트산의 높이")]
s0, s1 = xsn - 15, xsn + 12
b += [drop(xsn, AX, 116), circ(xsn, AX, 1.5, PHY, 0), put("sun", s0, 133, 14), put("earth", s1, 128, 4.6), line(s0, 118.5, s0, 114.5, .2), line(s1, 122.5, s1, 114.5, .2), arrow(s0, 116.5, s1, 116.5, .3, True, True), text(196, 147, "태양과 지구"), text(196, 157, "사이의 거리")]
yb = 20
b += [line(xs[2], yb - 4, xs[2], 29, .3), line(xs[3], yb - 4, xs[3], 29, .3), arrow(xs[2], yb, xs[3], yb, .3, True), ct(text((xs[2] + xs[3]) / 2, yb - 5, p10(7, "약 ", "배"), math_=True), PHY)]
f1 = svg(W, 161, "원자부터 태양과 지구 사이의 거리까지를 10의 거듭제곱 눈금에 나타낸 그림", "".join(b))
# 2. 미시와 거시
H = 84; w1, gap = 91, 4; w2 = W - 2 - w1 - gap; x2 = 1 + w1 + gap; ly = 69
b = [f'<rect x="1" y="1" width="{w1}" height="{H}" fill="{MIC}" stroke="#000" stroke-width=".4"/><rect x="{x2}" y="1" width="{w2}" height="{H}" fill="{MAC}" stroke="#000" stroke-width=".4"/>']
lab = lambda x, s, d: text(x, ly, s) + text(x, ly + 10.5, d, FS_S, math_=True)
c1, c2 = 1 + w1 * .27, 1 + w1 * .73; c3, c4, c5 = x2 + w2 * .165, x2 + w2 * .49, x2 + w2 * .82
b += [put("atom", c1, 54, 38), lab(c1, "원자", p10(-10, "약 ", " m", 7)), put("water", c2, 52, 35), text(c2, 39, "O"), text(c2 - 11.5, 46.5, "H", FS_S), text(c2 + 11.5, 46.5, "H", FS_S), lab(c2, "물 분자", p10(-10, "약 3×", " m", 7))]
b += [put("tree", c3, 55, 47), lab(c3, "나무", "약 10 m"), put("earth", c4, 52, 34), lab(c4, "지구", p10(7, "약 ", " m", 7))]
b += [f'<ellipse cx="{n(c5)}" cy="34" rx="20.5" ry="17" fill="#141c3a"/>', put("galaxy", c5, 44.5, 38), lab(c5, "우리은하", p10(21, "약 ", " m", 7))]
b += [ct(text(1 + w1 / 2, H + 11.5, "미시 세계"), "#5b3aa6"), ct(text(x2 + w2 / 2, H + 11.5, "거시 세계"), BIO)]
f2 = svg(W, H + 15, "미시 세계의 원자와 물 분자, 거시 세계의 나무와 지구와 우리은하를 크기와 함께 나타낸 그림", "".join(b))
# 3. 정밀도
S = 35; x0 = 12; e = x0 + 3.4 * S
def pencil(y):
    h = 10; t = e; c = t - 17; m = y + h / 2; a = x0 + 13; o = ""
    for u, v, col in ((0, .3, "#ffe08a"), (.3, .7, "#f5b93a"), (.7, 1, "#cf8a1d")): o += f'<rect x="{n(a)}" y="{n(y+h*u)}" width="{n(c-a+.5)}" height="{n(h*(v-u))}" fill="{col}"/>'
    o += path(f"M{n(c)} {n(y)}L{n(t)} {n(m)}L{n(c)} {n(y+h)}Q{n(c-3.2)} {n(y+h*.85)} {n(c)} {n(y+h*.7)}Q{n(c-4)} {n(m)} {n(c)} {n(y+h*.3)}Q{n(c-3.2)} {n(y+h*.15)} {n(c)} {n(y)}z", "#f3d9b5", .3)
    o += path(f"M{n(c)} {n(y+h*.7)}L{n(t-5.2)} {n(m+.8)}L{n(t-5.2)} {n(m+1.53)}L{n(c)} {n(y+h)}Q{n(c-3.2)} {n(y+h*.85)} {n(c)} {n(y+h*.7)}z", "#d9b384", 0)
    o += path(f"M{n(t-5.2)} {n(m-1.53)}L{n(t)} {n(m)}L{n(t-5.2)} {n(m+1.53)}Q{n(t-6)} {n(m)} {n(t-5.2)} {n(m-1.53)}z", "#33373a", .2)
    o += line(a, y + h * .3, c, y + h * .3, .2) + line(a, y + h * .7, c, y + h * .7, .2) + path(f"M{n(a)} {n(y)}H{n(c)}M{n(a)} {n(y+h)}H{n(c)}", None, .4)
    o += path(f"M{n(x0+6)} {n(y)}H{n(x0+2)}Q{n(x0)} {n(y)} {n(x0)} {n(y+2)}V{n(y+h-2)}Q{n(x0)} {n(y+h)} {n(x0+2)} {n(y+h)}H{n(x0+6)}z", "#e88f93", .4)
    return o + rect(x0 + 6, y - .4, 7, h + .8, "url(#fe)", .4) + line(x0 + 8, y - .4, x0 + 8, y + h + .4, .2) + line(x0 + 11, y - .4, x0 + 11, y + h + .4, .2)
def ruler(y, fine):
    o = rect(x0 - 9, y, 5 * S + 30, 22, "#e3eef6" if fine else "#f6ecd6", .4)
    if fine: o += f'<rect x="{n(x0+3*S)}" y="{n(y)}" width="{n(.4*S)}" height="5" fill="#f3b8b0"/>'
    else: o += f'<rect x="{n(x0+3*S)}" y="{n(y)}" width="{S}" height="7" fill="#f3b8b0"/>'
    for i in range(51 if fine else 6):
        v = i / 10 if fine else i; t = 7 if (not fine or i % 10 == 0) else 5 if i % 5 == 0 else 3
        o += line(x0 + v * S, y, x0 + v * S, y + t, .3 if t == 7 else .2)
    for i in range(6): o += text(x0 + i * S, y + 16.5, str(i))
    return o + text(x0 + 5 * S + 5, y + 16.5, "cm", FS_S, "start")
def panel(y, fine, name, res):
    o = ruler(y + 26, fine) + pencil(y + 13) + line(e, y + 6, e, y + 26 + (3 if fine else 7) + 3, .3, True).replace("#000000", PHY)
    return o + ct(text(e + 4, y + 10.5, res, a="start"), PHY) + text(x0 - 9 + (5 * S + 30) / 2, y + 59, name)
fe = '<linearGradient id="fe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb0bd"/><stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#64757f"/></linearGradient>'
f3 = svg(
    5 * S + 36, 131,
    "같은 연필을 두 자로 잰 그림. 최소 눈금이 1 cm인 자에서는 3 cm와 4 cm 사이, "
    "최소 눈금이 1 mm인 자에서는 3.4 cm로 읽힌다.",
    panel(0, False, "최소 눈금이 1 cm인 자", "3 cm와 4 cm 사이")
    + panel(68, True, "최소 눈금이 1 mm인 자", "3.4 cm"),
    fe,
)
FIG = [  # id는 개념 id와 같다. scale=True이면 정지 그림 위에 확대·축소형 규모 비교를 함께 보여 준다
    {"id": "time-space-scale", "scale": True, "svg": f1,
     "note": "정지 그림의 점은 길이의 어림값을 로그 눈금에 표시한다. 대상 그림은 알아보기 쉬운 크기로 각각 조정했다. "
             "원자와 물 분자는 모형이다. 산 모양은 공개 표고 자료(AWS Terrain Tiles), 육지 모양은 Natural Earth로 그렸다."},
    {"id": "micro-macro", "svg": f2},
    {"id": "measuring-precision", "svg": f3},
]
J = lambda o: json.dumps(o, ensure_ascii=False)
out = os.path.join(HERE, "..", "..", "site", "content", "figures.js")
with open(out, "w", encoding="utf-8") as fp:
    fp.write("// 개념 삽화. 자동 생성 파일이므로 직접 고치지 않는다. 고치는 법: figures/README.md\n")
    fp.write('Q25.add("figureParts", [\n' + ",\n".join(J({"id": k, "svg": v}) for k, v in E.items()) + "\n]);\n")
    fp.write('Q25.add("figures", [\n' + ",\n".join(J(v) for v in FIG) + "\n]);\n")
print(os.path.normpath(out), os.path.getsize(out), "bytes")
