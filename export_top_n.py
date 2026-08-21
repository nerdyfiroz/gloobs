"""
export_top_n.py
===============
Export the top N rarest NFTs from the generated collection into a separate directory.

Usage:
    python export_top_n.py --top 100
    python export_top_n.py --top 100 --output output --target output/top_100
"""

import os
import sys
import json
import shutil
import argparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_OUTPUT = os.path.join(BASE_DIR, "output")

def export_top_n(top_count: int = 100, output_dir: str = DEFAULT_OUTPUT, target_dir: str = None):
    if target_dir is None:
        target_dir = os.path.join(output_dir, f"top_{top_count}")

    metadata_dir = os.path.join(output_dir, "metadata")
    images_dir = os.path.join(output_dir, "images")

    if not os.path.exists(metadata_dir):
        print(f"❌ Error: Metadata directory not found at {metadata_dir}")
        print("Please generate the 10k collection first!")
        sys.exit(1)

    print(f"🔍 Reading metadata files from: {metadata_dir}")
    
    metadata_files = [f for f in os.listdir(metadata_dir) if f.endswith(".json")]
    if not metadata_files:
        print(f"❌ Error: No metadata JSON files found in {metadata_dir}")
        sys.exit(1)

    items = []
    for fname in metadata_files:
        fpath = os.path.join(metadata_dir, fname)
        try:
            with open(fpath, "r", encoding="utf-8") as f:
                data = json.load(f)
                items.append(data)
        except Exception as e:
            print(f"⚠️ Warning: Could not read {fname}: {e}")

    if not items:
        print("❌ Error: No valid metadata loaded.")
        sys.exit(1)

    # Sort by rarity_rank ascending (Rank 1 is the rarest), or rarity_score descending if rank missing
    items.sort(key=lambda x: (x.get("rarity_rank") if x.get("rarity_rank") is not None else 999999, -x.get("rarity_score", 0)))

    top_items = items[:top_count]

    target_images_dir = os.path.join(target_dir, "images")
    target_metadata_dir = os.path.join(target_dir, "metadata")

    os.makedirs(target_images_dir, exist_ok=True)
    os.makedirs(target_metadata_dir, exist_ok=True)

    print(f"📦 Exporting top {len(top_items)} rarest NFTs to: {target_dir}")

    exported_list = []
    for rank, item in enumerate(top_items, 1):
        edition = item.get("edition") or item["name"].split("#")[-1]
        img_name = f"{edition}.png"
        meta_name = f"{edition}.json"

        src_img = os.path.join(images_dir, img_name)
        src_meta = os.path.join(metadata_dir, meta_name)

        dest_img = os.path.join(target_images_dir, img_name)
        dest_meta = os.path.join(target_metadata_dir, meta_name)

        if os.path.exists(src_img):
            shutil.copy2(src_img, dest_img)
        else:
            print(f"⚠️ Warning: Image {src_img} not found!")

        if os.path.exists(src_meta):
            shutil.copy2(src_meta, dest_meta)

        exported_list.append({
            "rank": item.get("rarity_rank", rank),
            "edition": edition,
            "name": item.get("name"),
            "rarity_score": item.get("rarity_score"),
            "image": img_name,
            "metadata": meta_name
        })

    summary_file = os.path.join(target_dir, "top_n_ranking.json")
    with open(summary_file, "w", encoding="utf-8") as f:
        json.dump({
            "top_count": len(top_items),
            "exported_nfts": exported_list
        }, f, indent=2, ensure_ascii=False)

    print(f"✅ Successfully exported Top {len(top_items)} NFTs!")
    print(f"  🖼️  Images:   {target_images_dir}")
    print(f"  📄 Metadata: {target_metadata_dir}")
    print(f"  📊 Leaderboard: {summary_file}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Export top N rarest NFTs")
    parser.add_argument("--top", type=int, default=100, help="Number of top rare NFTs to export (default: 100)")
    parser.add_argument("--output", type=str, default=DEFAULT_OUTPUT, help="Source output directory")
    parser.add_argument("--target", type=str, default=None, help="Destination directory for top NFTs")
    args = parser.parse_args()

    export_top_n(top_count=args.top, output_dir=args.output, target_dir=args.target)
