import os
import json
import random
from PIL import Image

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LAYERS_DIR = os.path.join(BASE_DIR, "layers")
OUTPUT_DIR = os.path.join(BASE_DIR, "output")
IMAGES_DIR = os.path.join(OUTPUT_DIR, "images")
METADATA_DIR = os.path.join(OUTPUT_DIR, "metadata")

CATEGORIES = [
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

def prepare_output_dirs():
    os.makedirs(IMAGES_DIR, exist_ok=True)
    os.makedirs(METADATA_DIR, exist_ok=True)

def get_layer_files():
    catalog = {}
    for cat in CATEGORIES:
        cat_path = os.path.join(LAYERS_DIR, cat)
        if os.path.exists(cat_path):
            files = [f for f in os.listdir(cat_path) if f.endswith('.png')]
            catalog[cat] = sorted(files)
        else:
            catalog[cat] = []
    return catalog

def build_nft(token_id, catalog):
    canvas = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    attributes = []

    for cat in CATEGORIES:
        available = catalog.get(cat, [])
        if available:
            chosen_file = random.choice(available)
            file_path = os.path.join(LAYERS_DIR, cat, chosen_file)

            # Composite onto main image canvas
            layer_img = Image.open(file_path).convert("RGBA")
            canvas.alpha_composite(layer_img)

            # Metadata attribute formatting
            trait_name = cat.split('_', 1)[1].replace('_', ' ').title()
            value_name = chosen_file.rsplit('.', 1)[0]
            if '_' in value_name and value_name[:2].isdigit():
                value_name = value_name[3:]
            value_name = value_name.replace('_', ' ').title()

            attributes.append({
                "trait_type": trait_name,
                "value": value_name
            })

    # Save output image
    img_filename = f"{token_id}.png"
    canvas.save(os.path.join(IMAGES_DIR, img_filename))

    # Save metadata JSON
    metadata = {
        "name": f"Gloob #{token_id}",
        "description": "A whimsical hand-drawn Gloob NFT created from 200 generative trait layers.",
        "image": f"ipfs://QmGloobsCollection/images/{token_id}.png",
        "dna": f"{token_id:06d}",
        "attributes": attributes
    }

    meta_filename = f"{token_id}.json"
    with open(os.path.join(METADATA_DIR, meta_filename), "w") as f:
        json.dump(metadata, f, indent=4)

    print(f"Generated Gloob #{token_id} with {len(attributes)} traits.")

def main(count=20):
    print(f"🚀 Building NFT Collection of {count} Gloobs...")
    prepare_output_dirs()
    catalog = get_layer_files()

    total_layers = sum(len(v) for v in catalog.values())
    print(f"Found {total_layers} trait layer files in 'layers/'.")

    for i in range(1, count + 1):
        build_nft(i, catalog)

    print(f"\n🎉 DONE! Generated {count} NFT images in 'output/images/' and metadata in 'output/metadata/'.")

if __name__ == "__main__":
    main(10)
