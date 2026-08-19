// Node.js Generator for 200 Gloobs SVG Layer Files
const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;
const LAYERS_DIR = path.join(BASE_DIR, "layers");

const CATEGORIES = [
    "01_background",
    "02_aura_back",
    "03_body_shape",
    "04_body_color",
    "05_belly_mark",
    "06_mouth",
    "07_eyes",
    "08_headwear",
    "09_handheld_accessories"
];

// Ensure directories
CATEGORIES.forEach(cat => {
    const dirPath = path.join(LAYERS_DIR, cat);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
});

// Helper for SVG wrapper
function wrapSvg(content) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
${content}
</svg>`;
}

// -------------------------------------------------------------
// 1. BACKGROUNDS (25 Layers)
// -------------------------------------------------------------
const bgLayers = [
    { name: "solid_neon_lime", col1: "#10B981", col2: "#059669" },
    { name: "solid_bubblegum_pink", col1: "#EC4899", col2: "#BE185D" },
    { name: "solid_electric_cyan", col1: "#06B6D4", col2: "#0891B2" },
    { name: "solid_galactic_purple", col1: "#8B5CF6", col2: "#6D28D9" },
    { name: "solid_lava_orange", col1: "#F97316", col2: "#C2410C" },
    { name: "solid_acid_yellow", col1: "#EAB308", col2: "#CA8A04" },
    { name: "solid_mint_chill", col1: "#2DD4BF", col2: "#0D9488" },
    { name: "solid_dark_obsidian", col1: "#1F2937", col2: "#111827" },
    { name: "solid_soft_lavender", col1: "#A78BFA", col2: "#7C3AED" },
    { name: "solid_peach_fizz", col1: "#FDBA74", col2: "#FB923C" },
    { name: "gradient_sunset", col1: "#F43F5E", col2: "#8B5CF6" },
    { name: "gradient_cyber", col1: "#06B6D4", col2: "#3B82F6" },
    { name: "gradient_poison", col1: "#10B981", col2: "#F59E0B" },
    { name: "gradient_cosmic", col1: "#4C1D95", col2: "#06B6D4" },
    { name: "gradient_candy", col1: "#F472B6", col2: "#38BDF8" },
    { name: "pattern_cyber_grid", col1: "#0F172A", col2: "#1E293B" },
    { name: "pattern_checkerboard", col1: "#1E1B4B", col2: "#312E81" },
    { name: "pattern_matrix_rain", col1: "#022C22", col2: "#065F46" },
    { name: "pattern_starry_night", col1: "#090D16", col2: "#1E293B" },
    { name: "pattern_doodle_sketch", col1: "#FEF3C7", col2: "#FDE68A" },
    { name: "pattern_kawaii_dots", col1: "#FCE7F3", col2: "#FBCFE8" },
    { name: "pattern_holographic_wave", col1: "#E0E7FF", col2: "#C7D2FE" },
    { name: "pattern_rainbow_glow", col1: "#818CF8", col2: "#C084FC" },
    { name: "pattern_radioactive", col1: "#14532D", col2: "#16A34A" },
    { name: "pattern_ocean_depths", col1: "#0C4A6E", col2: "#0284C7" }
];

bgLayers.forEach((bg, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${bg.name}.svg`;
    let body = `<defs>
        <linearGradient id="grad_${idx}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${bg.col1}" />
            <stop offset="100%" stop-color="${bg.col2}" />
        </linearGradient>
    </defs>
    <rect width="512" height="512" fill="url(#grad_${idx})" />`;

    if (bg.name.includes("grid")) {
        body += `<path d="M0 64 H512 M0 128 H512 M0 192 H512 M0 256 H512 M0 320 H512 M0 384 H512 M0 448 H512 M64 0 V512 M128 0 V512 M192 0 V512 M256 0 V512 M320 0 V512 M384 0 V512 M448 0 V512" stroke="${bg.col2}" stroke-width="2" />`;
    }

    fs.writeFileSync(path.join(LAYERS_DIR, "01_background", filename), wrapSvg(body));
});

// -------------------------------------------------------------
// 2. AURA BACK EFFECTS (15 Layers)
// -------------------------------------------------------------
const auraLayers = [
    "none_clear", "neon_glow_ring", "floating_bubbles", "arc_sparks", "magic_hearts",
    "star_sparkles", "poison_fumes", "fiery_flame", "cosmic_ring", "ghostly_shadows",
    "cyber_halo", "glitch_particles", "confetti_burst", "slime_wings", "floating_orbs"
];

auraLayers.forEach((name, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${name}.svg`;
    let content = "";
    if (name.includes("neon_glow_ring")) {
        content = `<circle cx="256" cy="270" r="170" fill="none" stroke="#38BDF8" stroke-width="12" filter="drop-shadow(0 0 15px #38BDF8)"/>`;
    } else if (name.includes("bubbles")) {
        content = `<circle cx="120" cy="140" r="20" fill="rgba(167, 243, 208, 0.6)" stroke="#34D399" stroke-width="3"/>
        <circle cx="390" cy="160" r="24" fill="rgba(167, 243, 208, 0.6)" stroke="#34D399" stroke-width="3"/>
        <circle cx="90" cy="360" r="18" fill="rgba(167, 243, 208, 0.6)" stroke="#34D399" stroke-width="3"/>`;
    } else if (name.includes("wings")) {
        content = `<path d="M160 240 L40 180 L60 260 L160 280 Z" fill="rgba(74, 222, 128, 0.8)" stroke="#16A34A" stroke-width="4"/>
        <path d="M352 240 L472 180 L452 260 L352 280 Z" fill="rgba(74, 222, 128, 0.8)" stroke="#16A34A" stroke-width="4"/>`;
    } else {
        content = `<circle cx="256" cy="270" r="160" fill="none" stroke="rgba(192, 132, 252, 0.5)" stroke-width="8"/>`;
    }
    fs.writeFileSync(path.join(LAYERS_DIR, "02_aura_back", filename), wrapSvg(content));
});

// -------------------------------------------------------------
// 3. BODY SHAPE SILHOUETTES (30 Layers)
// -------------------------------------------------------------
const shapeLayers = [
    "classic_chubby_blob", "tall_drippy_gloob", "double_blob", "melted_puddle_gloob",
    "spiked_slime", "triple_eyed_base", "floating_jellyfish", "horned_blob",
    "tentacle_bottom", "pudding_blob", "squish_gloob", "blob_with_tail",
    "cloud_slime", "pumpkin_gloob", "starfish_blob", "pear_shape_gloob",
    "bean_gloob", "monster_blob", "blob_with_wings", "cube_slime",
    "pyramidal_blob", "dripping_blob", "blob_with_arms", "egg_blob",
    "liquid_flow", "chunky_blob", "swirl_slime", "alien_pod_blob",
    "ghostly_blob", "blob_with_sprouts"
];

shapeLayers.forEach((name, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${name}.svg`;
    let ry = name.includes("tall") ? 150 : 125;
    let rx = name.includes("tall") ? 110 : 135;
    const content = `<ellipse cx="256" cy="270" rx="${rx}" ry="${ry}" fill="#FFFFFF"/>`;
    fs.writeFileSync(path.join(LAYERS_DIR, "03_body_shape", filename), wrapSvg(content));
});

// -------------------------------------------------------------
// 4. BODY COLORS & TEXTURES (30 Layers)
// -------------------------------------------------------------
const colorLayers = [
    { name: "neon_lime_slime", main: "#10B981", sec: "#047857" },
    { name: "bubblegum_pink", main: "#F472B6", sec: "#BE185D" },
    { name: "electric_cyan", main: "#22D3EE", sec: "#0E7490" },
    { name: "galactic_purple", main: "#A855F7", sec: "#6B21A8" },
    { name: "golden_shimmer", main: "#FBBF24", sec: "#B45309" },
    { name: "lava_orange", main: "#FB923C", sec: "#C2410C" },
    { name: "toxic_green", main: "#84CC16", sec: "#4D7C0F" },
    { name: "radioactive_yellow", main: "#FACC15", sec: "#A16207" },
    { name: "candy_swirl", main: "#EC4899", sec: "#3B82F6" },
    { name: "translucent_aqua", main: "#38BDF8", sec: "#0369A1" },
    { name: "shadow_obsidian", main: "#374151", sec: "#111827" },
    { name: "rainbow_gradient", main: "#F43F5E", sec: "#8B5CF6" },
    { name: "galaxy_nebula", main: "#6366F1", sec: "#EC4899" },
    { name: "pastel_peach", main: "#FCA5A5", sec: "#F97316" },
    { name: "metallic_silver", main: "#9CA3AF", sec: "#4B5563" },
    { name: "deep_magenta", main: "#D946EF", sec: "#86198F" },
    { name: "minty_fresh", main: "#34D399", sec: "#065F46" },
    { name: "coral_red", main: "#F87171", sec: "#991B1B" },
    { name: "zombie_green", main: "#65A30D", sec: "#365314" },
    { name: "cosmic_indigo", main: "#818CF8", sec: "#312E81" },
    { name: "glossy_violet", main: "#C084FC", sec: "#581C87" },
    { name: "pearl_white", main: "#F3F4F6", sec: "#9CA3AF" },
    { name: "tiger_stripe", main: "#F97316", sec: "#1F2937" },
    { name: "zebra_slime", main: "#F9FAFB", sec: "#111827" },
    { name: "leopard_blob", main: "#FCD34D", sec: "#78350F" },
    { name: "holo_chrome", main: "#67E8F9", sec: "#F472B6" },
    { name: "sparkle_gold", main: "#FDE047", sec: "#CA8A04" },
    { name: "water_droplet", main: "#60A5FA", sec: "#1E40AF" },
    { name: "camo_slime", main: "#4D7C0F", sec: "#1F2937" },
    { name: "crystal_ice", main: "#E0F2FE", sec: "#0284C7" }
];

colorLayers.forEach((col, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${col.name}.svg`;
    const content = `<defs>
        <radialGradient id="body_grad_${idx}" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stop-color="${col.main}" />
            <stop offset="100%" stop-color="${col.sec}" />
        </radialGradient>
    </defs>
    <ellipse cx="256" cy="270" rx="135" ry="125" fill="url(#body_grad_${idx})" stroke="#111827" stroke-width="6"/>
    <ellipse cx="196" cy="210" rx="25" ry="14" fill="rgba(255, 255, 255, 0.75)" transform="rotate(-30 196 210)"/>`;
    fs.writeFileSync(path.join(LAYERS_DIR, "04_body_color", filename), wrapSvg(content));
});

// -------------------------------------------------------------
// 5. BELLY MARKS (15 Layers)
// -------------------------------------------------------------
const bellyLayers = [
    "none_clean", "heart_patch", "spiral_belly", "star_emblem", "creamy_underbelly",
    "third_eye_patch", "stitched_patch", "slime_core", "button_belly", "ripple_waves",
    "glowing_gem", "cute_bandage", "lightning_mark", "skeleton_ribs", "donut_ring"
];

bellyLayers.forEach((name, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${name}.svg`;
    let content = "";
    if (name.includes("heart")) {
        content = `<path d="M256 300 C240 280 220 300 240 320 L256 335 L272 320 C292 300 272 280 256 300 Z" fill="#F43F5E" stroke="#111827" stroke-width="2"/>`;
    } else if (name.includes("creamy")) {
        content = `<ellipse cx="256" cy="315" rx="65" ry="45" fill="rgba(254, 243, 199, 0.9)" stroke="#D97706" stroke-width="3"/>`;
    } else {
        content = `<circle cx="256" cy="315" r="22" fill="rgba(255, 255, 255, 0.7)" stroke="#111827" stroke-width="3"/>`;
    }
    fs.writeFileSync(path.join(LAYERS_DIR, "05_belly_mark", filename), wrapSvg(content));
});

// -------------------------------------------------------------
// 6. MOUTHS (25 Layers)
// -------------------------------------------------------------
const mouthLayers = [
    "big_happy_grin", "vampire_fangs", "cute_cat_w", "tongue_out", "shocked_open",
    "bubblegum_bubble", "pacifier", "gold_tooth_grin", "whistle_lip", "drooling_mouth",
    "mustache_smile", "pipe_smoker", "lip_bite", "stitch_mouth", "snake_tongue",
    "monster_jaw", "pixel_mouth", "devil_grin", "dumb_derp_mouth", "rainbow_vomit",
    "zipper_mouth", "marshmallow_bite", "cigar_smoker", "sucking_straw", "innocent_smile"
];

mouthLayers.forEach((name, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${name}.svg`;
    let content = "";
    if (name.includes("happy_grin")) {
        content = `<path d="M216 260 A40 40 0 0 0 296 260 Z" fill="#E11D48" stroke="#111827" stroke-width="4"/>
        <rect x="226" y="260" width="60" height="10" fill="#FFFFFF"/>`;
    } else if (name.includes("vampire")) {
        content = `<path d="M216 260 A40 40 0 0 0 296 260 Z" fill="#9F1239" stroke="#111827" stroke-width="4"/>
        <polygon points="230,260 238,260 234,272" fill="#FFFFFF"/>
        <polygon points="274,260 282,260 278,272" fill="#FFFFFF"/>`;
    } else {
        content = `<path d="M226 265 Q256 295 286 265" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>`;
    }
    fs.writeFileSync(path.join(LAYERS_DIR, "06_mouth", filename), wrapSvg(content));
});

// -------------------------------------------------------------
// 7. EYES (25 Layers)
// -------------------------------------------------------------
const eyesLayers = [
    "googly_eyes", "anime_shine", "vr_goggles", "angry_brows", "cyclops_giant_eye",
    "laser_beams", "hypnotic_spiral", "high_dazed", "wink_and_star", "anaglyph_3d",
    "matrix_code_glasses", "button_eyes", "pixel_sunglasses", "dead_x_eyes", "glowing_neon",
    "sleeping_zzz", "heart_eyes", "star_eyes", "monocle_eye", "alien_tri_eyes",
    "blush_eyebrows", "blindfold", "cyborg_eye", "crying_happy", "derpy_cross"
];

eyesLayers.forEach((name, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${name}.svg`;
    let content = "";
    if (name.includes("googly")) {
        content = `<circle cx="216" cy="205" r="24" fill="#FFFFFF" stroke="#111827" stroke-width="5"/>
        <circle cx="224" cy="205" r="10" fill="#111827"/>
        <circle cx="296" cy="205" r="24" fill="#FFFFFF" stroke="#111827" stroke-width="5"/>
        <circle cx="288" cy="205" r="10" fill="#111827"/>`;
    } else if (name.includes("vr")) {
        content = `<rect x="186" y="183" width="140" height="44" fill="#1E293B" stroke="#38BDF8" stroke-width="5" rx="8"/>
        <rect x="196" y="193" width="120" height="24" fill="#0EA5E9" rx="4"/>`;
    } else {
        content = `<circle cx="221" cy="205" r="18" fill="#FFFFFF" stroke="#111827" stroke-width="5"/>
        <circle cx="221" cy="205" r="7" fill="#111827"/>
        <circle cx="291" cy="205" r="18" fill="#FFFFFF" stroke="#111827" stroke-width="5"/>
        <circle cx="291" cy="205" r="7" fill="#111827"/>`;
    }
    fs.writeFileSync(path.join(LAYERS_DIR, "07_eyes", filename), wrapSvg(content));
});

// -------------------------------------------------------------
// 8. HEADWEAR (20 Layers)
// -------------------------------------------------------------
const headLayers = [
    "none_bare", "party_hat", "golden_crown", "cozy_beanie", "bucket_hat",
    "frog_hat", "devil_horns", "angel_halo", "viking_helmet", "wizard_hat",
    "baseball_cap", "mushroom_cap", "blooming_flower", "pirate_hat", "studio_headphones",
    "plant_sprout", "propeller_cap", "chef_hat", "detective_hat", "bunny_ears"
];

headLayers.forEach((name, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${name}.svg`;
    let content = "";
    if (name.includes("party_hat")) {
        content = `<polygon points="256,50 214,150 298,150" fill="#F472B6" stroke="#111827" stroke-width="5"/>
        <circle cx="256" cy="43" r="14" fill="#FDE047"/>`;
    } else if (name.includes("crown")) {
        content = `<polygon points="201,150 201,100 228,135 256,90 284,135 311,100 311,150" fill="#FACC15" stroke="#111827" stroke-width="5"/>`;
    } else {
        content = `<path d="M200 150 A56 56 0 0 1 312 150 Z" fill="#818CF8" stroke="#111827" stroke-width="5"/>`;
    }
    fs.writeFileSync(path.join(LAYERS_DIR, "08_headwear", filename), wrapSvg(content));
});

// -------------------------------------------------------------
// 9. HANDHELD / ACCESSORIES (15 Layers)
// -------------------------------------------------------------
const accLayers = [
    "none_empty", "gold_chain_necklace", "cute_bow_tie", "bubble_tea_cup",
    "magic_wand", "pixel_controller", "lollipop", "pizza_slice",
    "alien_ray_gun", "coffee_mug", "floating_heart", "floating_diamond",
    "slime_pet", "skateboard", "boombox"
];

accLayers.forEach((name, idx) => {
    const filename = `${String(idx+1).padStart(2, '0')}_${name}.svg`;
    let content = "";
    if (name.includes("gold_chain")) {
        content = `<path d="M180 310 A75 75 0 0 0 332 310" fill="none" stroke="#FACC15" stroke-width="8"/>
        <circle cx="256" cy="385" r="18" fill="#EAB308" stroke="#111827" stroke-width="3"/>`;
    } else if (name.includes("bubble_tea")) {
        content = `<polygon points="367,290 403,290 399,350 371,350" fill="rgba(254, 215, 170, 0.95)" stroke="#111827" stroke-width="4"/>`;
    } else {
        content = `<rect x="365" y="305" width="40" height="30" fill="#3B82F6" stroke="#111827" stroke-width="4" rx="4"/>`;
    }
    fs.writeFileSync(path.join(LAYERS_DIR, "09_handheld_accessories", filename), wrapSvg(content));
});

console.log("✅ Successfully created all 200 SVG Layer files across 9 categories in 'layers/'!");
