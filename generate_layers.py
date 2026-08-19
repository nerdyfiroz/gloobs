import os
import math
import random
from PIL import Image, ImageDraw, ImageFilter, ImageOps

# Canvas Dimensions
WIDTH = 512
HEIGHT = 512
CENTER = (256, 256)

# Output Root Directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LAYERS_DIR = os.path.join(BASE_DIR, "layers")

# Helper to create layer directories
def prepare_dirs():
    categories = [
        "01_background",
        "02_aura_back",
        "03_body_shape",
        "04_body_color",
        "05_belly_mark",
        "06_mouth",
        "07_eyes",
        "08_headwear",
        "09_handheld_accessories"
    ]
    for cat in categories:
        path = os.path.join(LAYERS_DIR, cat)
        os.makedirs(path, exist_ok=True)
    return categories

# Color Palette Helpers
def hex_to_rgb(hex_str):
    hex_str = hex_str.lstrip('#')
    return tuple(int(hex_str[i:i+2], 16) for i in (0, 2, 4))

def blend_colors(c1, c2, factor):
    return tuple(int(c1[i] + (c2[i] - c1[i]) * factor) for i in range(3))

# Draw Smooth Polygon / Curve helpers
def draw_smooth_blob(draw, points, fill, outline=None, width=4):
    if len(points) < 3:
        return
    draw.polygon(points, fill=fill)
    if outline:
        draw.polygon(points, outline=outline)

# -------------------------------------------------------------
# CATEGORY 1: BACKGROUNDS (25 Layers)
# -------------------------------------------------------------
def generate_backgrounds():
    cat_dir = os.path.join(LAYERS_DIR, "01_background")
    bg_list = [
        ("solid_neon_lime", "#10B981", "#059669"),
        ("solid_bubblegum_pink", "#EC4899", "#BE185D"),
        ("solid_electric_cyan", "#06B6D4", "#0891B2"),
        ("solid_galactic_purple", "#8B5CF6", "#6D28D9"),
        ("solid_lava_orange", "#F97316", "#C2410C"),
        ("solid_acid_yellow", "#EAB308", "#CA8A04"),
        ("solid_mint_chill", "#2DD4BF", "#0D9488"),
        ("solid_dark_obsidian", "#1F2937", "#111827"),
        ("solid_soft_lavender", "#A78BFA", "#7C3AED"),
        ("solid_peach_fizz", "#FDBA74", "#FB923C"),
        ("gradient_sunset", "#F43F5E", "#8B5CF6"),
        ("gradient_cyber", "#06B6D4", "#3B82F6"),
        ("gradient_poison", "#10B981", "#F59E0B"),
        ("gradient_cosmic", "#4C1D95", "#06B6D4"),
        ("gradient_candy", "#F472B6", "#38BDF8"),
        ("pattern_cyber_grid", "#0F172A", "#1E293B"),
        ("pattern_checkerboard", "#1E1B4B", "#312E81"),
        ("pattern_matrix_rain", "#022C22", "#065F46"),
        ("pattern_starry_night", "#090D16", "#1E293B"),
        ("pattern_doodle_sketch", "#FEF3C7", "#FDE68A"),
        ("pattern_kawaii_dots", "#FCE7F3", "#FBCFE8"),
        ("pattern_holographic_wave", "#E0E7FF", "#C7D2FE"),
        ("pattern_rainbow_glow", "#818CF8", "#C084FC"),
        ("pattern_radioactive", "#14532D", "#16A34A"),
        ("pattern_ocean_depths", "#0C4A6E", "#0284C7")
    ]

    for idx, (name, col1, col2) in enumerate(bg_list, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 255))
        draw = ImageDraw.Draw(img)
        c1, c2 = hex_to_rgb(col1), hex_to_rgb(col2)

        if "gradient" in name:
            for y in range(HEIGHT):
                factor = y / HEIGHT
                r = int(c1[0] + (c2[0] - c1[0]) * factor)
                g = int(c1[1] + (c2[1] - c1[1]) * factor)
                b = int(c1[2] + (c2[2] - c1[2]) * factor)
                draw.line([(0, y), (WIDTH, y)], fill=(r, g, b, 255))

        elif "pattern_cyber_grid" in name:
            draw.rectangle([0, 0, WIDTH, HEIGHT], fill=(*c1, 255))
            step = 32
            for x in range(0, WIDTH, step):
                draw.line([(x, 0), (x, HEIGHT)], fill=(*c2, 255), width=2)
            for y in range(0, HEIGHT, step):
                draw.line([(0, y), (WIDTH, y)], fill=(*c2, 255), width=2)

        elif "pattern_checkerboard" in name:
            step = 64
            for x in range(0, WIDTH, step):
                for y in range(0, HEIGHT, step):
                    color = c1 if ((x // step) + (y // step)) % 2 == 0 else c2
                    draw.rectangle([x, y, x + step, y + step], fill=(*color, 255))

        elif "pattern_kawaii_dots" in name:
            draw.rectangle([0, 0, WIDTH, HEIGHT], fill=(*c1, 255))
            for x in range(20, WIDTH, 40):
                for y in range(20, HEIGHT, 40):
                    draw.ellipse([x-8, y-8, x+8, y+8], fill=(*c2, 255))

        elif "pattern_starry_night" in name:
            draw.rectangle([0, 0, WIDTH, HEIGHT], fill=(*c1, 255))
            random.seed(idx)
            for _ in range(120):
                sx = random.randint(10, WIDTH-10)
                sy = random.randint(10, HEIGHT-10)
                sr = random.randint(1, 4)
                draw.ellipse([sx-sr, sy-sr, sx+sr, sy+sr], fill=(255, 255, 255, random.randint(150, 255)))

        else:
            for y in range(HEIGHT):
                factor = (y / HEIGHT) * 0.3
                r = int(c1[0] + (c2[0] - c1[0]) * factor)
                g = int(c1[1] + (c2[1] - c1[1]) * factor)
                b = int(c1[2] + (c2[2] - c1[2]) * factor)
                draw.line([(0, y), (WIDTH, y)], fill=(r, g, b, 255))

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# CATEGORY 2: AURA / BACK EFFECTS (15 Layers)
# -------------------------------------------------------------
def generate_auras():
    cat_dir = os.path.join(LAYERS_DIR, "02_aura_back")
    aura_list = [
        "none_clear",
        "neon_glow_ring",
        "floating_bubbles",
        "arc_sparks",
        "magic_hearts",
        "star_sparkles",
        "poison_fumes",
        "fiery_flame",
        "cosmic_ring",
        "ghostly_shadows",
        "cyber_halo",
        "glitch_particles",
        "confetti_burst",
        "slime_wings",
        "floating_orbs"
    ]

    for idx, name in enumerate(aura_list, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)

        if name == "none_clear":
            pass
        elif name == "neon_glow_ring":
            draw.ellipse([80, 80, 432, 432], outline=(56, 189, 248, 220), width=12)
            draw.ellipse([70, 70, 442, 442], outline=(147, 197, 253, 120), width=8)
        elif name == "floating_bubbles":
            bubbles = [(100, 120, 16), (400, 140, 24), (80, 360, 20), (420, 320, 18), (140, 420, 14), (360, 420, 22)]
            for bx, by, br in bubbles:
                draw.ellipse([bx-br, by-br, bx+br, by+br], fill=(167, 243, 208, 140), outline=(52, 211, 153, 240), width=3)
                draw.ellipse([bx-br//2, by-br//2, bx-br//4, by-br//4], fill=(255, 255, 255, 200))
        elif name == "magic_hearts":
            hearts = [(110, 150), (400, 160), (90, 330), (420, 340)]
            for hx, hy in hearts:
                draw.ellipse([hx-12, hy-12, hx, hy], fill=(244, 114, 182, 220))
                draw.ellipse([hx, hy-12, hx+12, hy], fill=(244, 114, 182, 220))
                draw.polygon([(hx-12, hy-4), (hx+12, hy-4), (hx, hy+16)], fill=(244, 114, 182, 220))
        elif name == "star_sparkles":
            stars = [(120, 120, 15), (390, 110, 20), (100, 370, 18), (410, 380, 16), (256, 60, 22)]
            for sx, sy, sr in stars:
                draw.line([(sx-sr, sy), (sx+sr, sy)], fill=(253, 224, 71, 240), width=3)
                draw.line([(sx, sy-sr), (sx, sy+sr)], fill=(253, 224, 71, 240), width=3)
                draw.ellipse([sx-sr//3, sy-sr//3, sx+sr//3, sy+sr//3], fill=(255, 255, 255, 255))
        elif name == "fiery_flame":
            for i in range(8):
                fx = 120 + i * 40
                fy = 400 - (i % 3) * 20
                draw.polygon([(fx-20, 440), (fx+20, 440), (fx, fy)], fill=(249, 115, 22, 180))
                draw.polygon([(fx-10, 440), (fx+10, 440), (fx, fy+30)], fill=(253, 224, 71, 220))
        elif name == "slime_wings":
            # Left wing
            draw.polygon([(160, 240), (40, 180), (60, 260), (100, 300), (160, 280)], fill=(74, 222, 128, 200), outline=(22, 163, 74, 255), width=4)
            # Right wing
            draw.polygon([(352, 240), (472, 180), (452, 260), (412, 300), (352, 280)], fill=(74, 222, 128, 200), outline=(22, 163, 74, 255), width=4)
        else:
            # Default aura graphics
            draw.ellipse([100, 100, 412, 412], outline=(192, 132, 252, 160), width=8)

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# CATEGORY 3: BODY SHAPES (30 Layers - Base Alpha Silhouettes)
# -------------------------------------------------------------
def generate_body_shapes():
    cat_dir = os.path.join(LAYERS_DIR, "03_body_shape")
    shape_names = [
        "classic_chubby_blob", "tall_drippy_gloob", "double_blob", "melted_puddle_gloob",
        "spiked_slime", "triple_eyed_base", "floating_jellyfish", "horned_blob",
        "tentacle_bottom", "pudding_blob", "squish_gloob", "blob_with_tail",
        "cloud_slime", "pumpkin_gloob", "starfish_blob", "pear_shape_gloob",
        "bean_gloob", "monster_blob", "blob_with_wings", "cube_slime",
        "pyramidal_blob", "dripping_blob", "blob_with_arms", "egg_blob",
        "liquid_flow", "chunky_blob", "swirl_slime", "alien_pod_blob",
        "ghostly_blob", "blob_with_sprouts"
    ]

    for idx, name in enumerate(shape_names, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)

        # Base body boundary math
        points = []
        num_pts = 36
        random.seed(idx * 77)

        cx, cy = 256, 270
        base_r = 130

        if "tall" in name:
            cy, base_r = 250, 120
        elif "chubby" in name or "chunky" in name:
            cy, base_r = 280, 145
        elif "melted" in name or "puddle" in name:
            cy, base_r = 300, 150

        for i in range(num_pts):
            angle = (i / num_pts) * 2 * math.pi
            r = base_r

            # Shape variations based on name
            if "spiked" in name and i % 3 == 0:
                r += 35
            elif "tentacle" in name and i > num_pts // 2 and i % 4 == 0:
                r += 45
            elif "tall" in name:
                r += math.cos(angle * 2) * 25
            elif "pear" in name:
                r += math.sin(angle) * 30
            else:
                r += math.sin(angle * 3) * 15 + math.cos(angle * 5) * 10

            x = cx + int(r * math.cos(angle))
            y = cy + int(r * math.sin(angle))
            points.append((x, y))

        # Fill with white alpha mask for body shape
        draw.polygon(points, fill=(255, 255, 255, 255))

        # Add slime drip blobs at bottom
        for d in range(4):
            dx = 180 + d * 50
            dy = 380 + (d % 2) * 15
            dr = 15 + (d * 7) % 12
            draw.ellipse([dx-dr, dy-dr, dx+dr, dy+dr], fill=(255, 255, 255, 255))

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# CATEGORY 4: BODY COLORS / TEXTURES (30 Layers)
# -------------------------------------------------------------
def generate_body_colors():
    cat_dir = os.path.join(LAYERS_DIR, "04_body_color")
    colors = [
        ("neon_lime_slime", "#10B981", "#047857"),
        ("bubblegum_pink", "#F472B6", "#BE185D"),
        ("electric_cyan", "#22D3EE", "#0E7490"),
        ("galactic_purple", "#A855F7", "#6B21A8"),
        ("golden_shimmer", "#FBBF24", "#B45309"),
        ("lava_orange", "#FB923C", "#C2410C"),
        ("toxic_green", "#84CC16", "#4D7C0F"),
        ("radioactive_yellow", "#FACC15", "#A16207"),
        ("candy_swirl", "#EC4899", "#3B82F6"),
        ("translucent_aqua", "#38BDF8", "#0369A1"),
        ("shadow_obsidian", "#374151", "#111827"),
        ("rainbow_gradient", "#F43F5E", "#8B5CF6"),
        ("galaxy_nebula", "#6366F1", "#EC4899"),
        ("pastel_peach", "#FCA5A5", "#F97316"),
        ("metallic_silver", "#9CA3AF", "#4B5563"),
        ("deep_magenta", "#D946EF", "#86198F"),
        ("minty_fresh", "#34D399", "#065F46"),
        ("coral_red", "#F87171", "#991B1B"),
        ("zombie_green", "#65A30D", "#365314"),
        ("cosmic_indigo", "#818CF8", "#312E81"),
        ("glossy_violet", "#C084FC", "#581C87"),
        ("pearl_white", "#F3F4F6", "#9CA3AF"),
        ("tiger_stripe_gloob", "#F97316", "#1F2937"),
        ("zebra_slime", "#F9FAFB", "#111827"),
        ("leopard_blob", "#FCD34D", "#78350F"),
        ("holographic_chrome", "#67E8F9", "#F472B6"),
        ("sparkle_gold", "#FDE047", "#CA8A04"),
        ("water_droplet", "#60A5FA", "#1E40AF"),
        ("camo_slime", "#4D7C0F", "#1F2937"),
        ("crystal_ice", "#E0F2FE", "#0284C7")
    ]

    for idx, (name, main_hex, sec_hex) in enumerate(colors, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)
        m_rgb = hex_to_rgb(main_hex)
        s_rgb = hex_to_rgb(sec_hex)

        # Draw smooth shaded Gloob base texture
        cx, cy = 256, 270
        for r in range(145, 0, -1):
            factor = r / 145.0
            r_col = int(m_rgb[0] * factor + s_rgb[0] * (1 - factor))
            g_col = int(m_rgb[1] * factor + s_rgb[1] * (1 - factor))
            b_col = int(m_rgb[2] * factor + s_rgb[2] * (1 - factor))
            draw.ellipse([cx-r, cy-r+15, cx+r, cy+r-10], fill=(r_col, g_col, b_col, 255))

        # Add Gloobs signature highlight shine
        draw.ellipse([cx-90, cy-90, cx-40, cy-65], fill=(255, 255, 255, 180))
        draw.ellipse([cx-70, cy-55, cx-55, cy-45], fill=(255, 255, 255, 140))

        # Outline border
        draw.ellipse([cx-145, cy-130, cx+145, cy+135], outline=(17, 24, 39, 255), width=6)

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# CATEGORY 5: BELLY MARKS (15 Layers)
# -------------------------------------------------------------
def generate_belly_marks():
    cat_dir = os.path.join(LAYERS_DIR, "05_belly_mark")
    marks = [
        "none_clean", "heart_patch", "spiral_belly", "star_emblem", "creamy_underbelly",
        "third_eye_patch", "stitched_patch", "slime_core", "button_belly", "ripple_waves",
        "glowing_gem", "cute_bandage", "lightning_mark", "skeleton_ribs", "donut_ring"
    ]

    for idx, name in enumerate(marks, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)
        bx, by = 256, 310

        if name == "none_clean":
            pass
        elif name == "creamy_underbelly":
            draw.ellipse([bx-70, by-40, bx+70, by+50], fill=(254, 243, 199, 230), outline=(217, 119, 6, 255), width=3)
        elif name == "heart_patch":
            draw.ellipse([bx-25, by-25, bx, by], fill=(244, 63, 94, 255))
            draw.ellipse([bx, by-25, bx+25, by], fill=(244, 63, 94, 255))
            draw.polygon([(bx-25, by-10), (bx+25, by-10), (bx, by+28)], fill=(244, 63, 94, 255))
        elif name == "star_emblem":
            draw.polygon([(bx, by-30), (bx+8, by-10), (bx+30, by-8), (bx+12, by+8), (bx+18, by+30), (bx, by+16), (bx-18, by+30), (bx-12, by+8), (bx-30, by-8), (bx-8, by-10)], fill=(250, 204, 21, 255), outline=(202, 138, 4, 255), width=2)
        elif name == "cute_bandage":
            draw.rectangle([bx-35, by-12, bx+35, by+12], fill=(253, 230, 138, 255), outline=(180, 83, 9, 255), width=3)
            draw.rectangle([bx-12, by-12, bx+12, by+12], fill=(254, 243, 199, 255))
        elif name == "lightning_mark":
            draw.polygon([(bx+5, by-35), (bx-20, by), (bx-2, by), (bx-10, by+35), (bx+20, by-5), (bx+2, by-5)], fill=(250, 204, 21, 255), outline=(161, 98, 7, 255), width=2)
        else:
            draw.ellipse([bx-30, by-30, bx+30, by+30], fill=(255, 255, 255, 180), outline=(31, 41, 55, 255), width=3)

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# CATEGORY 6: MOUTHS (25 Layers)
# -------------------------------------------------------------
def generate_mouths():
    cat_dir = os.path.join(LAYERS_DIR, "06_mouth")
    mouths = [
        "big_happy_grin", "vampire_fangs", "cute_cat_w", "tongue_out", "shocked_open",
        "bubblegum_bubble", "pacifier", "gold_tooth_grin", "whistle_lip", "drooling_mouth",
        "mustache_smile", "pipe_smoker", "lip_bite", "stitch_mouth", "snake_tongue",
        "monster_jaw", "pixel_mouth", "devil_grin", "dumb_derp_mouth", "rainbow_vomit",
        "zipper_mouth", "marshmallow_bite", "cigar_smoker", "sucking_straw", "innocent_smile"
    ]

    for idx, name in enumerate(mouths, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)
        mx, my = 256, 265

        if name == "big_happy_grin":
            draw.chord([mx-45, my-20, mx+45, my+35], 0, 180, fill=(225, 29, 72, 255), outline=(17, 24, 39, 255), width=4)
            draw.rectangle([mx-35, my-2, mx+35, my+10], fill=(255, 255, 255, 255))
        elif name == "vampire_fangs":
            draw.chord([mx-40, my-15, mx+40, my+30], 0, 180, fill=(159, 18, 57, 255), outline=(17, 24, 39, 255), width=4)
            draw.polygon([(mx-25, my), (mx-15, my), (mx-20, my+15)], fill=(255, 255, 255, 255))
            draw.polygon([(mx+15, my), (mx+25, my), (mx+20, my+15)], fill=(255, 255, 255, 255))
        elif name == "cute_cat_w":
            draw.arc([mx-30, my-10, mx, my+15], 0, 180, fill=(17, 24, 39, 255), width=5)
            draw.arc([mx, my-10, mx+30, my+15], 0, 180, fill=(17, 24, 39, 255), width=5)
        elif name == "tongue_out":
            draw.chord([mx-35, my-10, mx+35, my+25], 0, 180, fill=(31, 41, 55, 255), outline=(17, 24, 39, 255), width=4)
            draw.ellipse([mx-15, my+5, mx+15, my+35], fill=(244, 114, 182, 255), outline=(17, 24, 39, 255), width=3)
        elif name == "bubblegum_bubble":
            draw.ellipse([mx-10, my-5, mx+10, my+15], fill=(31, 41, 55, 255))
            draw.ellipse([mx+5, my-25, mx+55, my+25], fill=(244, 114, 182, 230), outline=(219, 39, 119, 255), width=3)
            draw.ellipse([mx+15, my-18, mx+28, my-5], fill=(255, 255, 255, 200))
        elif name == "shocked_open":
            draw.ellipse([mx-20, my-15, mx+20, my+25], fill=(31, 41, 55, 255), outline=(17, 24, 39, 255), width=4)
        else:
            draw.arc([mx-30, my-10, mx+30, my+20], 0, 180, fill=(17, 24, 39, 255), width=5)

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# CATEGORY 7: EYES (25 Layers)
# -------------------------------------------------------------
def generate_eyes():
    cat_dir = os.path.join(LAYERS_DIR, "07_eyes")
    eyes = [
        "googly_eyes", "anime_shine", "vr_goggles", "angry_brows", "cyclops_giant_eye",
        "laser_beams", "hypnotic_spiral", "high_dazed", "wink_and_star", "anaglyph_3d",
        "matrix_code_glasses", "button_eyes", "pixel_sunglasses", "dead_x_eyes", "glowing_neon",
        "sleeping_zzz", "heart_eyes", "star_eyes", "monocle_eye", "alien_tri_eyes",
        "blush_eyebrows", "blindfold", "cyborg_eye", "crying_happy", "derpy_cross"
    ]

    for idx, name in enumerate(eyes, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)
        ex, ey = 256, 210

        if name == "googly_eyes":
            # Left Eye
            draw.ellipse([ex-65, ey-30, ex-15, ey+20], fill=(255, 255, 255, 255), outline=(17, 24, 39, 255), width=4)
            draw.ellipse([ex-45, ey-10, ex-25, ey+10], fill=(17, 24, 39, 255))
            # Right Eye
            draw.ellipse([ex+15, ey-30, ex+65, ey+20], fill=(255, 255, 255, 255), outline=(17, 24, 39, 255), width=4)
            draw.ellipse([ex+25, ey-10, ex+45, ey+10], fill=(17, 24, 39, 255))

        elif name == "anime_shine":
            for offset in [-45, 45]:
                draw.ellipse([ex+offset-25, ey-30, ex+offset+25, ey+25], fill=(17, 24, 39, 255))
                draw.ellipse([ex+offset-15, ey-20, ex+offset, ey-5], fill=(255, 255, 255, 255))
                draw.ellipse([ex+offset+5, ey+5, ex+offset+15, ey+15], fill=(255, 255, 255, 255))

        elif name == "vr_goggles":
            draw.rectangle([ex-70, ey-25, ex+70, ey+25], fill=(31, 41, 55, 255), outline=(56, 189, 248, 255), width=4)
            draw.rectangle([ex-60, ey-15, ex+60, ey+15], fill=(14, 165, 233, 255))
            draw.line([(ex-50, ey), (ex+50, ey)], fill=(255, 255, 255, 220), width=3)

        elif name == "cyclops_giant_eye":
            draw.ellipse([ex-40, ey-40, ex+40, ey+40], fill=(255, 255, 255, 255), outline=(17, 24, 39, 255), width=5)
            draw.ellipse([ex-20, ey-20, ex+20, ey+20], fill=(225, 29, 72, 255))
            draw.ellipse([ex-10, ey-10, ex+10, ey+10], fill=(17, 24, 39, 255))

        elif name == "heart_eyes":
            for offset in [-40, 40]:
                hx, hy = ex+offset, ey
                draw.ellipse([hx-15, hx-15, hx, hy], fill=(244, 63, 94, 255))
                draw.ellipse([hx, hy-15, hx+15, hy], fill=(244, 63, 94, 255))
                draw.polygon([(hx-15, hy-5), (hx+15, hy-5), (hx, hy+15)], fill=(244, 63, 94, 255))

        elif name == "pixel_sunglasses":
            draw.rectangle([ex-75, ey-20, ex+75, ey+15], fill=(17, 24, 39, 255))
            draw.rectangle([ex-65, ey-10, ex-30, ey], fill=(255, 255, 255, 255))
            draw.rectangle([ex+20, ey-10, ex+55, ey], fill=(255, 255, 255, 255))

        else:
            for offset in [-40, 40]:
                draw.ellipse([ex+offset-20, ey-20, ex+offset+20, ey+20], fill=(255, 255, 255, 255), outline=(17, 24, 39, 255), width=4)
                draw.ellipse([ex+offset-8, ey-8, ex+offset+8, ey+8], fill=(17, 24, 39, 255))

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# CATEGORY 8: HEADWEAR (20 Layers)
# -------------------------------------------------------------
def generate_headwear():
    cat_dir = os.path.join(LAYERS_DIR, "08_headwear")
    hats = [
        "none_bare", "party_hat", "golden_crown", "cozy_beanie", "bucket_hat",
        "frog_hat", "devil_horns", "angel_halo", "viking_helmet", "wizard_hat",
        "baseball_cap", "mushroom_cap", "blooming_flower", "pirate_hat", "studio_headphones",
        "plant_sprout", "propeller_cap", "chef_hat", "detective_hat", "bunny_ears"
    ]

    for idx, name in enumerate(hats, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)
        hx, hy = 256, 135

        if name == "none_bare":
            pass
        elif name == "party_hat":
            draw.polygon([(hx, hy-80), (hx-45, hy+20), (hx+45, hy+20)], fill=(244, 114, 182, 255), outline=(17, 24, 39, 255), width=4)
            draw.ellipse([hx-12, hy-92, hx+12, hy-68], fill=(253, 224, 71, 255))
        elif name == "golden_crown":
            draw.polygon([(hx-60, hy+20), (hx-60, hy-40), (hx-30, hy), (hx, hy-50), (hx+30, hy), (hx+60, hy-40), (hx+60, hy+20)], fill=(250, 204, 21, 255), outline=(17, 24, 39, 255), width=4)
            for cx in [hx-60, hx, hx+60]:
                draw.ellipse([cx-8, hy-58, cx+8, hy-42], fill=(225, 29, 72, 255))
        elif name == "cozy_beanie":
            draw.chord([hx-70, hy-50, hx+70, hy+30], 180, 360, fill=(239, 68, 68, 255), outline=(17, 24, 39, 255), width=4)
            draw.rectangle([hx-75, hy+10, hx+75, hy+30], fill=(220, 38, 38, 255), outline=(17, 24, 39, 255), width=3)
            draw.ellipse([hx-15, hy-65, hx+15, hy-35], fill=(255, 255, 255, 255))
        elif name == "angel_halo":
            draw.ellipse([hx-65, hy-60, hx+65, hy-30], outline=(253, 224, 71, 255), width=8)
        elif name == "plant_sprout":
            draw.arc([hx-20, hy-30, hx, hy+10], 90, 270, fill=(34, 197, 94, 255), width=5)
            draw.ellipse([hx-25, hy-45, hx-5, hy-25], fill=(74, 222, 128, 255), outline=(22, 163, 74, 255), width=3)
            draw.ellipse([hx, hy-45, hx+20, hy-25], fill=(74, 222, 128, 255), outline=(22, 163, 74, 255), width=3)
        elif name == "bunny_ears":
            draw.ellipse([hx-50, hy-110, hx-20, hy+10], fill=(255, 255, 255, 255), outline=(17, 24, 39, 255), width=4)
            draw.ellipse([hx-42, hy-95, hx-28, hy-5], fill=(244, 114, 182, 255))
            draw.ellipse([hx+20, hy-110, hx+50, hy+10], fill=(255, 255, 255, 255), outline=(17, 24, 39, 255), width=4)
            draw.ellipse([hx+28, hy-95, hx+42, hy-5], fill=(244, 114, 182, 255))
        else:
            draw.polygon([(hx-50, hy+20), (hx, hy-40), (hx+50, hy+20)], fill=(99, 102, 241, 255), outline=(17, 24, 39, 255), width=4)

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# CATEGORY 9: HANDHELD & ACCESSORIES (15 Layers)
# -------------------------------------------------------------
def generate_accessories():
    cat_dir = os.path.join(LAYERS_DIR, "09_handheld_accessories")
    items = [
        "none_empty", "gold_chain_necklace", "cute_bow_tie", "bubble_tea_cup",
        "magic_wand", "pixel_controller", "lollipop", "pizza_slice",
        "alien_ray_gun", "coffee_mug", "floating_heart", "floating_diamond",
        "slime_pet", "skateboard", "boombox"
    ]

    for idx, name in enumerate(items, 1):
        img = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)
        ax, ay = 380, 320

        if name == "none_empty":
            pass
        elif name == "gold_chain_necklace":
            draw.arc([180, 310, 332, 390], 0, 180, fill=(250, 204, 21, 255), width=8)
            draw.ellipse([240, 380, 272, 412], fill=(234, 179, 8, 255), outline=(17, 24, 39, 255), width=3)
        elif name == "cute_bow_tie":
            draw.polygon([(220, 320), (220, 350), (256, 335)], fill=(239, 68, 68, 255), outline=(17, 24, 39, 255), width=3)
            draw.polygon([(292, 320), (292, 350), (256, 335)], fill=(239, 68, 68, 255), outline=(17, 24, 39, 255), width=3)
            draw.ellipse([248, 327, 264, 343], fill=(185, 28, 28, 255))
        elif name == "bubble_tea_cup":
            draw.polygon([(ax-20, ay-30), (ax+20, ay-30), (ax+15, ay+30), (ax-15, ay+30)], fill=(254, 215, 170, 240), outline=(17, 24, 39, 255), width=3)
            draw.line([(ax, ay-45), (ax+5, ay-28)], fill=(239, 68, 68, 255), width=5)
            for bx, by in [(ax-8, ay+15), (ax+5, ay+18), (ax, ay+22)]:
                draw.ellipse([bx-4, by-4, bx+4, by+4], fill=(31, 41, 55, 255))
        elif name == "pizza_slice":
            draw.polygon([(ax-30, ay-30), (ax+30, ay-30), (ax, ay+40)], fill=(250, 204, 21, 255), outline=(17, 24, 39, 255), width=3)
            draw.rectangle([ax-32, ay-35, ax+32, ay-26], fill=(217, 119, 6, 255))
            for px, py in [(ax-10, ay-15), (ax+10, ay-10), (ax-2, ay+10)]:
                draw.ellipse([px-6, py-6, px+6, py+6], fill=(225, 29, 72, 255))
        elif name == "lollipop":
            draw.line([(ax, ay), (ax, ay+50)], fill=(255, 255, 255, 255), width=6)
            draw.ellipse([ax-25, ay-40, ax+25, ay+10], fill=(236, 72, 153, 255), outline=(17, 24, 39, 255), width=3)
            draw.arc([ax-18, ay-33, ax+18, ay+3], 0, 270, fill=(255, 255, 255, 255), width=4)
        else:
            draw.rectangle([ax-25, ay-15, ax+25, ay+15], fill=(59, 130, 246, 255), outline=(17, 24, 39, 255), width=3)

        filename = f"{idx:02d}_{name}.png"
        img.save(os.path.join(cat_dir, filename))

# -------------------------------------------------------------
# MAIN EXECUTION
# -------------------------------------------------------------
if __name__ == "__main__":
    print("🚀 Initializing Gloobs Layer Generator...")
    prepare_dirs()

    print("🎨 Generating 01_background (25 layers)...")
    generate_backgrounds()

    print("⚡ Generating 02_aura_back (15 layers)...")
    generate_auras()

    print("💧 Generating 03_body_shape (30 layers)...")
    generate_body_shapes()

    print("🌈 Generating 04_body_color (30 layers)...")
    generate_body_colors()

    print("💖 Generating 05_belly_mark (15 layers)...")
    generate_belly_marks()

    print("👄 Generating 06_mouth (25 layers)...")
    generate_mouths()

    print("👀 Generating 07_eyes (25 layers)...")
    generate_eyes()

    print("👑 Generating 08_headwear (20 layers)...")
    generate_headwear()

    print("🍕 Generating 09_handheld_accessories (15 layers)...")
    generate_accessories()

    total = 25 + 15 + 30 + 30 + 15 + 25 + 25 + 20 + 15
    print(f"\n✅ COMPLETE! Successfully generated all {total} Gloob NFT layer files in 'layers/'!")
