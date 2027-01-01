"""개념 삽화를 만들어 site/content/figures.js로 저장한다. 실행: python3 figures/src/build.py
파이썬 기본 라이브러리만 쓴다. 그림 속 {{atom}} 자리는 브라우저가 같은 파일의 부품 그림으로 채운다."""
import json, math, re, os
from kice import *
import art as A
HERE = os.path.dirname(os.path.abspath(__file__))
ART = os.path.join(HERE, "..", "art")
def art(name, bx, by, size, k=1, dx=0):
    """figures/art/<name>.svg를 바닥 중심 (bx, by)이 원점이고 실제 크기가 되는 변(size)이 100*k가 되게 옮긴다."""
    s = open(os.path.join(ART, name + ".svg"), encoding="utf-8").read().strip()
    head, body = re.match(r"<svg([^>]*)>(.*)</svg>$", s, re.S).groups()
    keep = "".join(re.findall(r' stroke-line(?:cap|join)="\w+"', head))
    return f'<g transform="translate({n(dx)} 0) scale({100 * k / size:.5f}) translate({n(-bx)} {n(-by)})"{keep}>{body}</g>'
W = 220
PHY, BIO, EAR, AC = "#b23b3b", "#2e7a34", "#2d5a9c", "#5f9c14"
MIC, MAC = "#efeafa", "#e6f2ea"            # 미시·거시 바탕
# 바닥 중심과 실제 크기가 되는 변의 길이는 각 svg의 viewBox 단위다. 사람은 170 cm인 남학생과 160 cm인 여학생이다.
E = {"atom": art("atom", 54, 104, 100), "water": art("water", 52, 79, 98.2), "dna": art("dna", 53, 292, 100), "virus": art("virus", 53, 102, 98.4), "rbc": art("rbc", 52, 58, 99.2),
     "hair": art("hair", 52, 252, 99.2), "ant": art("ant", 52, 100.7, 100.2), "person": art("girl", 194, 1040, 1000, 160 / 170, -14.5) + art("boy", 211, 1040, 1000, 1, 14),
     "tree": art("tree", 46, 103.2, 103.2), "everest": art("everest", 131, 101, 100), "earth": art("earth", 52, 101.6, 99.2), "sun": art("sun", 86, 163.6, 99.2), "au": A.au(),
     "solar": art("solar", 53, 41, 100), "nstar": A.nstar(), "galaxy": art("galaxy", 52, 54, 100),
     "pencil": art("pencil", 1.5, 1.7, 100), "rulercm": art("ruler-cm", 10, 1, 100), "rulermm": art("ruler-mm", 10, 1, 100)}  # 연필과 자는 1 cm가 35다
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
def pencil(y): return put("pencil", x0, y, 100)
def ruler(y, fine):
    o = put("rulermm" if fine else "rulercm", x0, y, 100)
    o += f'<rect x="{n(x0+3*S)}" y="{n(y)}" width="{n(.4*S if fine else S)}" height="{5 if fine else 7}" fill="#e0483c" opacity=".3"/>'
    for i in range(6): o += text(x0 + i * S, y + 17, str(i))
    return o + text(x0 + 5 * S + 5, y + 17, "cm", FS_S, "start")
def panel(y, fine, name, res):
    o = ruler(y + 26, fine) + pencil(y + 13) + line(e, y + 6, e, y + 26 + (3 if fine else 7) + 3, .3, True).replace("#000000", PHY)
    return o + ct(text(e + 4, y + 10.5, res, a="start"), PHY) + text(x0 - 9 + (5 * S + 30) / 2, y + 59, name)
f3 = svg(
    5 * S + 36, 131,
    "같은 연필을 두 자로 잰 그림. 최소 눈금이 1 cm인 자에서는 3 cm와 4 cm 사이, "
    "최소 눈금이 1 mm인 자에서는 3.4 cm로 읽힌다.",
    panel(0, False, "최소 눈금이 1 cm인 자", "3 cm와 4 cm 사이")
    + panel(68, True, "최소 눈금이 1 mm인 자", "3.4 cm"),
)
FIG = [  # id는 개념 id와 같다. scale=True이면 정지 그림 위에 확대·축소형 규모 비교를 함께 보여 준다
    {"id": "time-space-scale", "scale": True, "svg": f1,
     "note": "정지 그림의 점은 길이의 어림값을 로그 눈금에 표시한다. 대상 그림은 알아보기 쉬운 크기로 각각 조정했다. "
             "원자와 물 분자는 모형이다. 적혈구, 개미, 지구, 태양은 한국교육과정평가원 문항의 그림을 따라 그리고 색을 입혔다. 산 모양은 공개 표고 자료(AWS Terrain Tiles)로 그렸다."},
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
