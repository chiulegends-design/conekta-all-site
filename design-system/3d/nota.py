# Foto simulada da nota da compra, sobre a mesa da cozinha (conversa "Uma nota da compra").
# blender -b --factory-startup -P nota.py -- <pasta com nota.png> <saida.png> <largura> <altura> <amostras>
import bpy, bmesh, math, os, sys
from mathutils import Vector, noise

ent, sai, LARG, ALT, AM = sys.argv[sys.argv.index("--") + 1:][:5]
LARG, ALT, AM = int(LARG), int(ALT), int(AM)
bpy.ops.wm.read_factory_settings(use_empty=True)
cena = bpy.context.scene


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c)


def objeto(nome, malha, mats):
    o = bpy.data.objects.new(nome, malha); cena.collection.objects.link(o)
    for m in mats: malha.materials.append(m)
    return o


# madeira clara: veio longo, poros e tábuas com fresta
def madeira():
    m = bpy.data.materials.new("madeira"); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    N = nt.nodes.new; L = nt.links.new
    co = N("ShaderNodeTexCoord"); mp = N("ShaderNodeMapping"); L(co.outputs["Object"], mp.inputs["Vector"]); mp.inputs["Scale"].default_value = (.16, 2.3, 1)
    n1 = N("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = 2.1; n1.inputs["Detail"].default_value = 9; n1.inputs["Roughness"].default_value = .62; n1.inputs["Distortion"].default_value = .5
    L(mp.outputs[0], n1.inputs["Vector"])
    mp2 = N("ShaderNodeMapping"); L(co.outputs["Object"], mp2.inputs["Vector"]); mp2.inputs["Scale"].default_value = (.7, 26, 1)
    n2 = N("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 2.4; n2.inputs["Detail"].default_value = 4; L(mp2.outputs[0], n2.inputs["Vector"])
    r = N("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .33; r.color_ramp.elements[0].color = (*lin("#a9764a"), 1)
    r.color_ramp.elements[1].position = .68; r.color_ramp.elements[1].color = (*lin("#dcb488"), 1); L(n1.outputs["Fac"], r.inputs["Fac"])
    mx = N("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = .38
    L(r.outputs[0], mx.inputs[6]); r2 = N("ShaderNodeValToRGB"); r2.color_ramp.elements[0].position = .36; r2.color_ramp.elements[0].color = (.32, .26, .2, 1); r2.color_ramp.elements[1].position = .56
    L(n2.outputs["Fac"], r2.inputs["Fac"]); L(r2.outputs[0], mx.inputs[7]); L(mx.outputs[2], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = .46; b.inputs["Specular IOR Level"].default_value = .4
    bp = N("ShaderNodeBump"); bp.inputs["Strength"].default_value = .22; bp.inputs["Distance"].default_value = .02; L(n2.outputs["Fac"], bp.inputs["Height"]); L(bp.outputs[0], b.inputs["Normal"])
    return m


def papel(arq):
    m = bpy.data.materials.new("papel"); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    im = nt.nodes.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(arq); im.interpolation = "Cubic"; im.extension = "EXTEND"
    geo = nt.nodes.new("ShaderNodeNewGeometry"); mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.inputs[7].default_value = (.84, .84, .82, 1)
    nt.links.new(im.outputs[0], mx.inputs[6]); nt.links.new(geo.outputs["Backfacing"], mx.inputs[0]); nt.links.new(mx.outputs[2], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = .5; b.inputs["Specular IOR Level"].default_value = .32; b.inputs["Transmission Weight"].default_value = 0
    return m


mad = madeira()
# quatro tábuas com frestas finas, deslocadas para o desenho não repetir
for i in range(-2, 4):
    me = bpy.data.meshes.new("tabua"); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(16, 2.34, .5), verts=bm.verts); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.025, segments=3, affect="EDGES"); bm.to_mesh(me); bm.free()
    o = objeto("tabua", me, [mad]); o.location = (i * .9 - 1.2, i * 2.38 + .55, -.25)

# a nota: 3 x 6,4, enrolando de leve na ponta de baixo, com duas marcas de dobra
W, H = 3.0, 6.4; nx, nz = 70, 150
me = bpy.data.meshes.new("nota"); bm = bmesh.new(); uv = bm.loops.layers.uv.new(); linhas = []
for j in range(nz + 1):
    v = j / nz; y = (v - .5) * H; fila = []
    for i in range(nx + 1):
        u = i / nx; x = (u - .5) * W
        z = .02 + .10 * (1 - math.cos((u - .5) * math.pi)) * .9                       # canoa: laterais levantam
        z += .62 * max(0, .16 - v) ** 1.6 * 9 + .5 * max(0, v - .86) ** 1.7 * 8        # pontas do rolo
        z += .055 * math.exp(-((v - .36) / .012) ** 2) + .04 * math.exp(-((v - .68) / .014) ** 2)
        z += .035 * noise.noise(Vector((x * .8, y * .55, 3.1))) + .012 * noise.noise(Vector((x * 3.1, y * 2.2, 8)))
        fila.append(bm.verts.new((x, y, max(z, .006))))
    linhas.append(fila)
for j in range(nz):
    for i in range(nx):
        f = bm.faces.new((linhas[j][i], linhas[j][i + 1], linhas[j + 1][i + 1], linhas[j + 1][i])); f.smooth = True
        for l, (a, b_) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[uv].uv = (a / nx, b_ / nz)
bm.to_mesh(me); bm.free()
nota = objeto("nota", me, [papel(os.path.join(ent, "nota.png"))]); nota.rotation_euler = (0, 0, math.radians(9)); nota.location = (-.15, -.2, .01)
sol = nota.modifiers.new("esp", "SOLIDIFY"); sol.thickness = .008; sol.offset = -1

# chave e chaveiro ao lado: a compra acabou de chegar em casa
metal = bpy.data.materials.new("metal"); metal.use_nodes = True; p = metal.node_tree.nodes["Principled BSDF"]; p.inputs["Metallic"].default_value = 1; p.inputs["Roughness"].default_value = .24; p.inputs["Base Color"].default_value = (*lin("#c9ced8"), 1)
azul = bpy.data.materials.new("azul"); azul.use_nodes = True; p = azul.node_tree.nodes["Principled BSDF"]; p.inputs["Base Color"].default_value = (*lin("#0b57f0"), 1); p.inputs["Roughness"].default_value = .34; p.inputs["Coat Weight"].default_value = .5


def chapa(nome, pts, esp, mat, furo=None):
    cu = bpy.data.curves.new(nome, "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"; cu.extrude = esp; cu.bevel_depth = esp * .55; cu.bevel_resolution = 3
    for lista in [pts] + ([furo] if furo else []):
        s = cu.splines.new("POLY"); s.points.add(len(lista) - 1); s.use_cyclic_u = True
        for q, (x, y) in zip(s.points, lista): q.co = (x, y, 0, 1)
    o = bpy.data.objects.new(nome, cu); cena.collection.objects.link(o); cu.materials.append(mat); return o


circ = lambda cx, cy, r, n=40: [(cx + r * math.cos(2 * math.pi * k / n), cy + r * math.sin(2 * math.pi * k / n)) for k in range(n)]
def chave(loc, giro, mat):
    dentes = [(.33, .13), (1.55, .13), (1.72, 0), (1.62, -.1), (1.5, -.03), (1.38, -.13), (1.25, -.04), (1.12, -.13), (.98, -.05), (.84, -.13), (.33, -.13)]
    cab = [(.46 * math.cos(a), .42 * math.sin(a)) for a in [math.radians(20 + k * (320 / 30)) for k in range(31)]]
    o = chapa("chave", dentes + cab[::-1], .03, mat, circ(-.2, 0, .1)); o.location = loc; o.rotation_euler = (0, 0, math.radians(giro)); return o


chave((2.45, .55, .07), -62, metal); chave((2.52, .65, .15), -96, metal)
bpy.ops.mesh.primitive_torus_add(major_radius=.36, minor_radius=.028, major_segments=60, minor_segments=14, location=(2.4, .92, .13), rotation=(.12, .1, 0)); bpy.context.object.data.materials.append(metal)
bpy.ops.object.shade_smooth()
ch = chapa("chaveiro", [(.62 * math.cos(2 * math.pi * k / 60), .42 * math.sin(2 * math.pi * k / 60)) for k in range(60)], .06, azul, circ(-.44, 0, .07)); ch.location = (2.8, 1.55, .12); ch.rotation_euler = (0, 0, math.radians(40))

# luz de janela, à esquerda e ao fundo, com rebate da parede
def area(loc, alvo, tam, forca, cor):
    l = bpy.data.lights.new("l", "AREA"); l.size = tam; l.energy = forca; l.color = lin(cor); o = bpy.data.objects.new("l", l); cena.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(alvo) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


area((-6.5, 5.2, 6.2), (0, 0, 0), 2.6, 900, "#fff3e2"); area((6, -5, 7), (0, 0, 0), 7, 190, "#dfe9ff")
w = bpy.data.worlds.new("w"); cena.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (*lin("#e9eef7"), 1); w.node_tree.nodes["Background"].inputs[1].default_value = .42

# câmera de celular na mão: quase de cima, foco no total
cam = bpy.data.cameras.new("c"); oc = bpy.data.objects.new("c", cam); cena.collection.objects.link(oc); cena.camera = oc
oc.location = (.75, -4.4, 6.6); alvo = Vector((.46, -.52, 0)); oc.rotation_euler = (alvo - oc.location).to_track_quat("-Z", "Y").to_euler(); oc.rotation_euler.z += math.radians(-3)
cam.lens = 52; cam.dof.use_dof = True; cam.dof.aperture_fstop = 1.9; cam.dof.focus_distance = (Vector((0, -.8, 0)) - oc.location).length

cena.render.engine = "CYCLES"; cena.cycles.samples = AM; cena.cycles.use_denoising = True; cena.cycles.max_bounces = 6
cena.render.resolution_x, cena.render.resolution_y, cena.render.resolution_percentage = LARG, ALT, 100
cena.view_settings.view_transform = "AgX"; cena.view_settings.look = "AgX - Medium High Contrast"; cena.view_settings.exposure = .62
cena.render.image_settings.file_format = "PNG"; cena.render.filepath = os.path.abspath(sai)
bpy.ops.render.render(write_still=True); print("ok", sai)
