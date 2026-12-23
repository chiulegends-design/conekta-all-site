# Doze coisas soltas da vida: curva cada textura de vida.html como papel (ou placa) e ilumina com a luz da família.
# blender -b --factory-startup -t 4 -P vida.py -- <pasta das texturas> <pasta de saída> [nomes separados por vírgula] [amostras]
import sys, os; D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from kit import *
ent, sai = sys.argv[sys.argv.index("--") + 1:][:2]; resto = sys.argv[sys.argv.index("--") + 3:]
quais = resto[0].split(",") if resto and resto[0] else []; am = int(resto[1]) if len(resto) > 1 else 64

# nome: (larg, alt, tipo, inclinação xyz, cantos que levantam {canto: altura}, barriga em x, barriga em y, vincos)
# cantos: a = alto esquerda, b = alto direita, c = baixo esquerda, d = baixo direita
PECAS = {
    "bilhete": (240, 240, "papel", (-8, 9, 0), {"c": .34, "d": .62}, .0, .10, []),
    "boleto": (330, 170, "papel", (7, -9, 0), {"b": .22, "c": .16}, .10, .0, [("x", .02, .10)]),
    "polaroide": (230, 270, "cartao", (-7, -10, 0), {"a": .10, "d": .16}, .05, .0, []),
    "ficha": (230, 290, "papel", (8, 10, 0), {"d": .5, "a": .12}, .06, .0, []),
    "lista": (220, 300, "papel", (-9, 10, 0), {"d": .66, "b": .16}, .0, .10, [("y", .06, .09)]),
    "carteirinha": (300, 190, "placa", (11, -15, 0), {}, 0, 0, []),
    "passagem": (340, 160, "papel", (-9, 11, 0), {"a": .20, "d": .24}, .12, .0, []),
    "pagina": (230, 290, "papel", (7, -11, 0), {"b": .5, "c": .2}, .10, .04, []),
    "alarme": (310, 118, "placa", (12, 13, 0), {}, 0, 0, []),
    "alerta": (310, 118, "placa", (-11, -13, 0), {}, 0, 0, []),
    "exame": (230, 290, "papel", (-8, 9, 0), {"c": .42, "b": .14}, .06, .0, [("y", .1, .10)]),
    "telefones": (250, 200, "papel", (8, -9, 0), {"c": .5, "d": .22}, .0, .08, []),
}

def material(arq, tipo):
    m = bpy.data.materials.new("tx"); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    im = nt.nodes.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(arq); im.interpolation = "Cubic"; im.extension = "EXTEND"
    # verso claro: a folha dobrada mostra o papel, não o desenho
    geo = nt.nodes.new("ShaderNodeNewGeometry"); mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"
    mx.inputs[7].default_value = (.86, .87, .9, 1); nt.links.new(im.outputs[0], mx.inputs[6])
    nt.links.new(geo.outputs["Backfacing"], mx.inputs[0]) if tipo != "placa" else None
    if tipo == "placa": mx.inputs[0].default_value = 0
    nt.links.new(mx.outputs[2], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = {"papel": .82, "cartao": .42, "placa": .3}[tipo]
    b.inputs["Specular IOR Level"].default_value = .25 if tipo == "papel" else .5
    if tipo != "papel": b.inputs["Coat Weight"].default_value = .55; b.inputs["Coat Roughness"].default_value = .12
    # um pouco de luz própria: a letra continua legível na sombra
    nt.links.new(mx.outputs[2], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = .2
    return m

def folha(nome):
    w, h, tipo, inc, cantos, bx, by, vincos = PECAS[nome]; L, A = w / 100, h / 100
    m = material(os.path.join(ent, nome + ".png"), tipo)
    if tipo == "placa":
        g = Icone(nome); r = (.18 if nome == "carteirinha" else .30); o = g.placa(L, A, r, "branco", esp=.075, bis=.022)
        o.data.materials.clear(); lado = mat("azul2" if nome == "carteirinha" else "#46547c", rug=.3, degrade=0); o.data.materials.append(lado)
        # face impressa: contorno arredondado com a textura em cima da placa
        n = 14; pts = []
        for cx, cz, a0 in ((L / 2 - r, A / 2 - r, 0), (-L / 2 + r, A / 2 - r, 90), (-L / 2 + r, -A / 2 + r, 180), (L / 2 - r, -A / 2 + r, 270)):
            for i in range(n + 1): a = math.radians(a0 + 90 * i / n); pts.append((cx + (r - .012) * math.cos(a), cz + (r - .012) * math.sin(a)))
        me = bpy.data.meshes.new("face"); bm = bmesh.new(); vs = [bm.verts.new((x, -.0385, z)) for x, z in pts]; f = bm.faces.new(vs); f.normal_update()
        if f.normal.y > 0: f.normal_flip()
        uv = bm.loops.layers.uv.new()
        for l in f.loops: l[uv].uv = (l.vert.co.x / L + .5, l.vert.co.z / A + .5)
        bm.to_mesh(me); bm.free(); me.materials.append(m); f = bpy.data.objects.new("face", me); bpy.context.scene.collection.objects.link(f); f.parent = g.raiz
        raiz = g.raiz
    else:
        nx, nz = 96, 96; me = bpy.data.meshes.new(nome); bm = bmesh.new(); uv = bm.loops.layers.uv.new(); gr = []
        for j in range(nz + 1):
            lin_ = []
            for i in range(nx + 1):
                u, v = i / nx, j / nz; x, z = (u - .5) * L, (v - .5) * A; y = 0
                y += bx * (1 - (2 * u - 1) ** 2) * -1 + by * (1 - (2 * v - 1) ** 2) * -1
                for q, alt in cantos.items():
                    du = u if q in "ac" else 1 - u; dv = v if q in "cd" else 1 - v
                    d = (du * L + dv * A) / (.62 * (L + A) / 2); k = max(0, 1 - d) ** 2.1; y -= alt * k; x += (.34 if q in "ac" else -.34) * alt * k; z += (.34 if q in "cd" else -.34) * alt * k
                for eixo, onde, f in vincos:
                    t = (u if eixo == "x" else v) - .5 - onde; y += f * (abs(t) ** .9) * .9
                lin_.append(bm.verts.new((x, y, z)))
            gr.append(lin_)
        for j in range(nz):
            for i in range(nx):
                f = bm.faces.new((gr[j][i], gr[j][i + 1], gr[j + 1][i + 1], gr[j + 1][i])); f.smooth = True
                for l, (a, b) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[uv].uv = (a / nx, b / nz)
        bm.to_mesh(me); bm.free(); me.materials.append(m); raiz = bpy.data.objects.new(nome, me); bpy.context.scene.collection.objects.link(raiz)
    raiz.rotation_euler = [math.radians(a) for a in (inc[0], 0, inc[1])]
    return w, h

for nome in (quais or PECAS):
    limpar(); estudio(1.0); w, h = folha(nome)
    c = camera(dist=14, elev=0, azim=0, lente=100); c.data.type = "ORTHO"; folga = 1.16
    # a imagem tem 16% de sobra em volta: cabe a sombra e o canto que levanta
    lado = max(w, h) / 100 * folga; c.data.ortho_scale = lado if w >= h else lado
    rx, ry = round(w * folga * 2), round(h * folga * 2); saida(os.path.join(sai, "_" + nome + ".png"), rx, ry, amostras=am); print("feito", nome, rx, ry)
