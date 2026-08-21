"""
generate_10k.py
===============
Gloobs NFT Collection Generator — 10,000 Unique Tokens
Reads real hand-drawn PNG layers from The_Gloobs_200_NFT_Layers/
Outputs: composited images + ERC-721 metadata JSON + collection summary

Usage:
    python generate_10k.py                     # Generate full 10,000
    python generate_10k.py --count 10          # Quick smoke test
    python generate_10k.py --count 10000 --output my_output
"""

import os
import sys
import json
import random
import hashlib
import argparse
import time
from datetime import datetime
from PIL import Image

# ---------------------------------------------------------------------------
# CONFIGURATION
# ---------------------------------------------------------------------------

BASE_DIR        = os.path.dirname(os.path.abspath(__file__))
LAYERS_ROOT     = os.path.join(BASE_DIR, "the gloobs", "The_Gloobs_200_NFT_Layers")
DEFAULT_OUTPUT  = os.path.join(BASE_DIR, "output")

CANVAS_SIZE     = (512, 512)

COLLECTION_NAME = "The Gloobs"
COLLECTION_DESC = (
    "The Gloobs is a collection of 10,000 unique hand-drawn generative NFTs "
    "living on the blockchain. Each Gloob is a whimsical slime creature built "
    "from 200 hand-crafted trait layers — no two are alike."
)
IPFS_PLACEHOLDER = "ipfs://QmGloobsPlaceholderCID"

# Layer folders in compositing order (z-index bottom → top)
LAYER_ORDER = [
    ("01_background",           "Background"),
    ("02_aura_back",            "Aura & FX"),
    ("03_body_shape_layers",    "Body"),
    ("05_belly_mark",           "Belly Mark"),
    ("06_mouth",                "Mouth"),
    ("07_eyes",                 "Eyes"),
    ("08_headwear",             "Headwear"),
    ("09_handheld_accessories", "Accessory"),
]

# ---------------------------------------------------------------------------
# RARITY SYSTEM
# Assign a rarity tier to each trait file based on name patterns.
# Lower weight = rarer. Weights are used for weighted random selection.
# ---------------------------------------------------------------------------

RARITY_TIERS = {
    "Legendary": {"weight": 3,  "label": "Legendary 🌟"},
    "Epic":      {"weight": 7,  "label": "Epic ⚡"},
    "Rare":      {"weight": 15, "label": "Rare 💎"},
    "Uncommon":  {"weight": 25, "label": "Uncommon 🔵"},
    "Common":    {"weight": 50, "label": "Common ⚪"},
}

# Trait filename keywords → rarity tier (applied per any layer)
RARITY_KEYWORD_MAP = {
    "Legendary": [
        "golden_crown", "golden_bunny_crown", "cyber_rabbit_ears",
        "neon_ring", "laser_beams", "cosmic_ring", "glowing_neon",
        "rainbow_gradient", "holo_chrome", "holographic",
        "rainbow_glow", "cosmic_grad", "galaxy_nebula",
        "rainbow", "leopard", "tiger", "zebra",
        "skateboard_b", "cardboard_box_penguin", "red_gaming_headphones",
        "devil_beanie", "studded_devil",
        "screaming_drool", "barcode_grin", "stitched_zipper",
        "cyber_bunny_visor", "vr_goggles", "matrix_code",
        "slime_core", "third_eye",
        "pixel_controller", "easter_egg_basket", "white_rabbit_watch",
        "black_kitty_pet", "shiba_inu_pet", "pup_on_leash",
    ],
    "Epic": [
        "cyber_halo", "slime_wings", "fiery_flame", "ghostly_shadows",
        "poison_fumes", "neon_lime", "electric_cyan", "galactic_purple",
        "acid_yellow", "lava_orange", "bubblegum_pink",
        "dark_obsidian", "streetwear_neon", "poison_grad",
        "zombie_green", "radioactive", "shadow_obsidian",
        "vampire_fangs", "monster_jaw", "snake_tongue", "devil_grin",
        "hypno_spiral", "laser", "cyclops", "glowing",
        "belly_stitched", "belly_spiral", "belly_star",
        "wizard_hat", "viking_helmet", "frog_hat", "party_hat",
        "dino_plushie", "boba_bubble_tea", "giant_golden_carrot",
        "gold_chain", "pixel_controller", "lollipop",
        "arc_sparks", "star_sparkles", "magic_hearts",
    ],
    "Rare": [
        "cosmic", "galaxy", "neon", "toxic", "candy",
        "metallic_silver", "deep_magenta", "glossy_violet",
        "coral_red", "minty_fresh", "pastel_peach",
        "anime_shine", "heart_eyes", "star_eyes", "wink_star",
        "sleeping_zzz", "pixel_shades", "3d_glasses", "monocle",
        "crying_happy", "button", "eyepatch",
        "mouth_bubblegum", "mouth_pipe", "mouth_gold_tooth",
        "mouth_pacifier", "mouth_drooling", "mouth_mustache",
        "belly_heart_patch", "belly_blush_cheeks", "belly_button",
        "belly_creamy", "belly_silver_medallion",
        "pink_bunny_ears", "cyber_rabbit", "golden_crown",
        "cozy_beanie", "bucket_hat", "green_bunny_cap",
        "fluffy_bunny_ears", "lop_floppy_ears",
        "bow_tie", "peace_sign_hand", "pizza_slice",
        "floating_bubbles", "easter_eggs", "floating_carrots",
    ],
    "Uncommon": [
        "beanie", "cap", "hat",
        "happy_grin", "tongue_out", "shocked", "cute_w",
        "bunny_whiskers", "carrot_munch", "lip_bite",
        "whistle", "dumb_derp", "innocent",
        "googly", "angry_brows", "high_dazed",
        "ruby_red", "kawaii_sparkle", "dead_x",
        "minimal_dots", "star_sparkles",
        "mouth_flat", "mouth_pixel",
        "aura_none", "head_none",
        "soft_cream", "pastel_lilac", "mint_fresh",
        "butter_yellow", "soft_lavender", "clean_studio",
    ],
}

def classify_rarity(filename: str) -> str:
    """Return rarity tier name for a given PNG filename."""
    name_lower = filename.lower()
    for tier in ["Legendary", "Epic", "Rare", "Uncommon"]:
        for keyword in RARITY_KEYWORD_MAP.get(tier, []):
            if keyword in name_lower:
                return tier
    return "Common"

def get_weight(filename: str) -> int:
    tier = classify_rarity(filename)
    return RARITY_TIERS[tier]["weight"]

# ---------------------------------------------------------------------------
# LAYER CATALOG BUILDER
# ---------------------------------------------------------------------------

def build_catalog() -> list[dict]:
    """
    Scan each layer folder and return a list of layer dicts with:
      folder_id, display_name, files, weights
    """
    catalog = []
    for folder_id, display_name in LAYER_ORDER:
        folder_path = os.path.join(LAYERS_ROOT, folder_id)
        if not os.path.isdir(folder_path):
            print(f"  ⚠️  WARNING: Layer folder not found: {folder_path}")
            continue
        files = sorted([
            f for f in os.listdir(folder_path) if f.lower().endswith(".png")
        ])
        if not files:
            print(f"  ⚠️  WARNING: No PNGs found in: {folder_path}")
            continue
        weights = [get_weight(f) for f in files]
        catalog.append({
            "folder_id":    folder_id,
            "display_name": display_name,
            "folder_path":  folder_path,
            "files":        files,
            "weights":      weights,
        })
    return catalog

# ---------------------------------------------------------------------------
# TRAIT NAME FORMATTER
# ---------------------------------------------------------------------------

def format_trait_name(filename: str) -> str:
    """Convert a filename like 'head_golden_crown.png' → 'Golden Crown'"""
    name = filename.rsplit(".", 1)[0]  # strip .png
    # Strip common prefixes: bg_, aura_, shape_, color_, belly_, mouth_, eyes_, head_, acc_
    for prefix in ["bg_", "aura_", "shape_", "color_", "belly_", "mouth_",
                   "eyes_", "head_", "acc_", "outfit_"]:
        if name.startswith(prefix):
            name = name[len(prefix):]
            break
    return name.replace("_", " ").title()

# ---------------------------------------------------------------------------
# DNA / UNIQUENESS
# ---------------------------------------------------------------------------

def compute_dna(trait_files: list[str]) -> str:
    """SHA256 hash of sorted trait filenames = unique fingerprint."""
    combo_str = "|".join(trait_files)
    return hashlib.sha256(combo_str.encode()).hexdigest()

# ---------------------------------------------------------------------------
# WEIGHTED RANDOM TRAIT PICKER
# ---------------------------------------------------------------------------

def pick_trait(layer: dict, rng: random.Random) -> tuple[str, str]:
    """Return (filename, rarity_tier) for one layer using weighted random."""
    chosen = rng.choices(layer["files"], weights=layer["weights"], k=1)[0]
    tier   = classify_rarity(chosen)
    return chosen, tier

# ---------------------------------------------------------------------------
# IMAGE COMPOSITOR
# ---------------------------------------------------------------------------

def compose_image(catalog: list[dict], chosen_files: list[str]) -> Image.Image:
    """Stack all layer PNGs onto a 512×512 RGBA canvas."""
    canvas = Image.new("RGBA", CANVAS_SIZE, (0, 0, 0, 0))
    for layer, fname in zip(catalog, chosen_files):
        fpath = os.path.join(layer["folder_path"], fname)
        layer_img = Image.open(fpath).convert("RGBA")
        if layer_img.size != CANVAS_SIZE:
            layer_img = layer_img.resize(CANVAS_SIZE, Image.LANCZOS)
        canvas.alpha_composite(layer_img)
    return canvas

# ---------------------------------------------------------------------------
# METADATA BUILDER
# ---------------------------------------------------------------------------

def build_metadata(token_id: int, dna: str, attributes: list[dict],
                   rarity_score: float) -> dict:
    return {
        "name":        f"Gloob #{token_id}",
        "description": COLLECTION_DESC,
        "image":       f"{IPFS_PLACEHOLDER}/images/{token_id}.png",
        "dna":         dna,
        "edition":     token_id,
        "date":        int(datetime.utcnow().timestamp()),
        "attributes":  attributes,
        "rarity_score": round(rarity_score, 4),
        "rarity_rank": None,   # filled in post-pass
    }

# ---------------------------------------------------------------------------
# RARITY RANK PASS
# ---------------------------------------------------------------------------

def assign_rarity_ranks(all_metadata: list[dict]) -> list[dict]:
    """Sort by rarity_score descending and assign ranks (1 = most rare)."""
    sorted_meta = sorted(all_metadata, key=lambda m: m["rarity_score"], reverse=True)
    for rank, meta in enumerate(sorted_meta, 1):
        meta["rarity_rank"] = rank
    return all_metadata  # original list mutated in place

# ---------------------------------------------------------------------------
# COLLECTION SUMMARY
# ---------------------------------------------------------------------------

def build_collection_summary(all_metadata: list[dict], catalog: list[dict],
                              trait_counts: dict) -> dict:
    total = len(all_metadata)
    # Per-trait rarity percentages
    trait_rarity = {}
    for layer in catalog:
        dname = layer["display_name"]
        trait_rarity[dname] = {}
        for fname in layer["files"]:
            value = format_trait_name(fname)
            count = trait_counts.get(dname, {}).get(value, 0)
            pct   = round((count / total) * 100, 2) if total else 0
            tier  = classify_rarity(fname)
            trait_rarity[dname][value] = {
                "count":  count,
                "percent": pct,
                "rarity": tier,
            }

    # Rarity tier distribution
    all_scores = [m["rarity_score"] for m in all_metadata]
    tier_distribution = {"Legendary": 0, "Epic": 0, "Rare": 0, "Uncommon": 0, "Common": 0}
    for m in all_metadata:
        rank = m["rarity_rank"]
        if   rank <= total * 0.01:  tier_distribution["Legendary"] += 1
        elif rank <= total * 0.05:  tier_distribution["Epic"]      += 1
        elif rank <= total * 0.15:  tier_distribution["Rare"]      += 1
        elif rank <= total * 0.40:  tier_distribution["Uncommon"]  += 1
        else:                        tier_distribution["Common"]    += 1

    return {
        "collection":     COLLECTION_NAME,
        "total_supply":   total,
        "generated_at":   datetime.utcnow().isoformat() + "Z",
        "layers_used":    [l["display_name"] for l in catalog],
        "trait_rarity":   trait_rarity,
        "rarity_tier_distribution": tier_distribution,
        "score_stats": {
            "min":  round(min(all_scores), 4),
            "max":  round(max(all_scores), 4),
            "mean": round(sum(all_scores) / len(all_scores), 4),
        },
    }

# ---------------------------------------------------------------------------
# MAIN GENERATOR
# ---------------------------------------------------------------------------

def generate(count: int = 10000, output_dir: str = DEFAULT_OUTPUT,
             seed: int = 42) -> None:

    images_dir   = os.path.join(output_dir, "images")
    metadata_dir = os.path.join(output_dir, "metadata")
    os.makedirs(images_dir,   exist_ok=True)
    os.makedirs(metadata_dir, exist_ok=True)

    print(f"\n{'='*60}")
    print(f"  🫧  THE GLOOBS — NFT Generator")
    print(f"  Generating {count:,} unique tokens")
    print(f"  Output: {output_dir}")
    print(f"{'='*60}\n")

    # Build catalog from real layer folders
    print("📂 Scanning layer folders...")
    catalog = build_catalog()
    if not catalog:
        print("❌ ERROR: No layer folders found. Check LAYERS_ROOT path.")
        sys.exit(1)

    for layer in catalog:
        tier_counts = {}
        for f in layer["files"]:
            t = classify_rarity(f)
            tier_counts[t] = tier_counts.get(t, 0) + 1
        tier_str = " | ".join(f"{t}:{n}" for t, n in tier_counts.items())
        print(f"  ✅ {layer['display_name']:25s} → {len(layer['files']):2d} traits  [{tier_str}]")

    total_combos = 1
    for layer in catalog:
        total_combos *= len(layer["files"])
    print(f"\n  🔢 Max possible combos: {total_combos:,}")
    print(f"  🎯 Target: {count:,} unique NFTs\n")

    rng          = random.Random(seed)
    seen_dnas    = set()
    all_metadata = []
    trait_counts = {layer["display_name"]: {} for layer in catalog}

    token_id    = 1
    attempts    = 0
    max_attempts = count * 20   # safety valve

    start_time = time.time()

    print(f"🚀 Starting generation...\n")

    while token_id <= count and attempts < max_attempts:
        attempts += 1

        # Pick one trait per layer
        chosen_files = []
        chosen_tiers = []
        for layer in catalog:
            fname, tier = pick_trait(layer, rng)
            chosen_files.append(fname)
            chosen_tiers.append(tier)

        # Check uniqueness
        dna = compute_dna(chosen_files)
        if dna in seen_dnas:
            continue   # collision — try again

        seen_dnas.add(dna)

        # Build attributes list
        attributes = []
        rarity_score = 0.0
        for layer, fname, tier in zip(catalog, chosen_files, chosen_tiers):
            value = format_trait_name(fname)
            weight = RARITY_TIERS[tier]["weight"]
            # Rarity score contribution: rarer traits add more points
            rarity_score += (100.0 / weight)

            attributes.append({
                "trait_type": layer["display_name"],
                "value":      value,
                "rarity":     tier,
            })

            # Track counts for summary
            trait_counts[layer["display_name"]][value] = \
                trait_counts[layer["display_name"]].get(value, 0) + 1

        # Compose image
        img = compose_image(catalog, chosen_files)
        img_path = os.path.join(images_dir, f"{token_id}.png")
        img.save(img_path, "PNG")

        # Build & save metadata
        meta = build_metadata(token_id, dna, attributes, rarity_score)
        meta_path = os.path.join(metadata_dir, f"{token_id}.json")
        with open(meta_path, "w", encoding="utf-8") as f:
            json.dump(meta, f, indent=2, ensure_ascii=False)

        all_metadata.append(meta)

        # Progress output every 100 tokens
        if token_id % 100 == 0 or token_id == count:
            elapsed   = time.time() - start_time
            rate      = token_id / elapsed if elapsed > 0 else 0
            remaining = (count - token_id) / rate if rate > 0 else 0
            bar_filled = int((token_id / count) * 40)
            bar        = "█" * bar_filled + "░" * (40 - bar_filled)
            print(
                f"  [{bar}] {token_id:>6,}/{count:,} "
                f"| {rate:5.1f}/s "
                f"| ETA: {remaining:5.0f}s "
                f"| Collisions: {attempts - token_id}"
            )

        token_id += 1

    if token_id - 1 < count:
        print(f"\n⚠️  WARNING: Only generated {token_id-1} unique NFTs after {attempts} attempts.")
        print("   Consider adding more trait variety to reach your target.")
    
    print(f"\n🏆 Assigning rarity ranks...")
    assign_rarity_ranks(all_metadata)

    # Re-save metadata with rarity_rank filled in
    print("💾 Saving final metadata with rarity ranks...")
    for meta in all_metadata:
        meta_path = os.path.join(metadata_dir, f"{meta['edition']}.json")
        with open(meta_path, "w", encoding="utf-8") as f:
            json.dump(meta, f, indent=2, ensure_ascii=False)

    # Build and save collection summary
    print("📊 Building collection summary...")
    summary = build_collection_summary(all_metadata, catalog, trait_counts)
    summary_path = os.path.join(output_dir, "collection_summary.json")
    with open(summary_path, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2, ensure_ascii=False)

    elapsed = time.time() - start_time
    generated = len(all_metadata)

    print(f"\n{'='*60}")
    print(f"  ✅  GENERATION COMPLETE!")
    print(f"  🫧  {generated:,} unique Gloobs created")
    print(f"  🖼️   Images  → {images_dir}")
    print(f"  📄  Metadata → {metadata_dir}")
    print(f"  📊  Summary  → {summary_path}")
    print(f"  ⏱️   Time: {elapsed:.1f}s  ({generated/elapsed:.1f} NFTs/sec)")
    print(f"{'='*60}\n")

    # Print rarity tier breakdown
    dist = summary["rarity_tier_distribution"]
    print("🎲 Rarity Tier Distribution:")
    for tier, n in dist.items():
        pct = (n / generated) * 100
        bar = "█" * int(pct / 2)
        print(f"  {tier:10s} {bar:50s} {n:5,} ({pct:.1f}%)")

    print(f"\n📌 Next Steps:")
    print(f"  1. Review sample images in: {images_dir}")
    print(f"  2. Upload images to IPFS/Pinata")
    print(f"  3. Replace '{IPFS_PLACEHOLDER}' in metadata with your real CID")
    print(f"  4. Upload metadata folder to IPFS")
    print(f"  5. Deploy ERC-721 contract with metadata base URI\n")

# ---------------------------------------------------------------------------
# ENTRY POINT
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="Gloobs NFT Collection Generator — 10,000 Unique Tokens"
    )
    parser.add_argument(
        "--count", type=int, default=10000,
        help="Number of NFTs to generate (default: 10000)"
    )
    parser.add_argument(
        "--output", type=str, default=DEFAULT_OUTPUT,
        help=f"Output directory (default: {DEFAULT_OUTPUT})"
    )
    parser.add_argument(
        "--seed", type=int, default=42,
        help="Random seed for reproducibility (default: 42)"
    )
    args = parser.parse_args()

    generate(count=args.count, output_dir=args.output, seed=args.seed)
