// Gloobs & Bun-Bun NFT Studio Engine (100% Distinct Outfits & Trait Layer Engine)
let activeTraits = {
    "01_background": "bg_clean_studio_gray",
    "02_aura_back": "aura_none",
    "03_body_shape": "shape_standing_doodle_bunny",
    "04_body_color": "color_warm_cream_tan",
    "05_belly_mark": "outfit_techwear_jacket",
    "06_mouth": "mouth_barcode_grin",
    "07_eyes": "eyes_eyepatch_chill",
    "08_headwear": "head_classic_black_beanie",
    "09_handheld_accessories": "acc_boba_bubble_tea"
};

let currentTab = "05_belly_mark";
let generatedCollection = [];

document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initTraitsGrid();
    renderMainStage();
    setupEventListeners();

    // Initialize Animated Studio Engine
    initStudioModeNavigation();
    initAnimatedTabs();
    initAnimatedTraitsGrid();
    startAnimatedLoop();
});

function initTabs() {
    const tabsNav = document.getElementById("categoryTabs");
    if (!tabsNav) return;
    tabsNav.innerHTML = "";
    
    LAYER_CATEGORIES.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = `tab-btn ${cat.id === currentTab ? 'active' : ''}`;
        btn.innerHTML = `<span>${cat.name}</span> <span class="badge">${cat.count}</span>`;
        btn.addEventListener("click", () => {
            currentTab = cat.id;
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            initTraitsGrid();
        });
        tabsNav.appendChild(btn);
    });
}

function initTraitsGrid() {
    const grid = document.getElementById("traitsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const items = GLOOBS_LAYERS_DATA[currentTab] || [];
    items.forEach(item => {
        const card = document.createElement("div");
        const isSelected = activeTraits[currentTab] === item.id;
        card.className = `trait-card ${isSelected ? 'selected' : ''}`;

        const cvs = document.createElement("canvas");
        cvs.width = 128;
        cvs.height = 128;
        renderSingleLayerPreview(cvs, currentTab, item.id);

        card.appendChild(cvs);
        const label = document.createElement("span");
        label.className = "trait-title";
        label.innerText = item.name;
        card.appendChild(label);

        card.addEventListener("click", () => {
            activeTraits[currentTab] = item.id;
            document.querySelectorAll("#traitsGrid .trait-card").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            renderMainStage();
            updateTraitsInspector();
        });

        grid.appendChild(card);
    });
}

function renderMainStage() {
    const canvas = document.getElementById("mainStageCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    LAYER_CATEGORIES.forEach(cat => {
        const traitId = activeTraits[cat.id];
        if (traitId) {
            renderLayerOnCanvas(ctx, canvas.width, canvas.height, cat.id, traitId);
        }
    });

    updateTraitsInspector();
}

// In-Context Preview Rendering for Explorer Grid Cards
function renderSingleLayerPreview(canvas, catId, traitId) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    
    if (catId === "03_body_shape" || catId === "04_body_color") {
        const zoom = 0.32;
        ctx.translate(64 - 256 * zoom, 64 - 270 * zoom);
        ctx.scale(zoom, zoom);
    } else if (catId === "05_belly_mark") {
        const zoom = 0.45;
        ctx.translate(64 - 256 * zoom, 64 - 340 * zoom);
        ctx.scale(zoom, zoom);
    } else if (catId === "06_mouth") {
        const zoom = 0.60;
        ctx.translate(64 - 256 * zoom, 64 - 245 * zoom);
        ctx.scale(zoom, zoom);
    } else if (catId === "07_eyes") {
        const zoom = 0.50;
        ctx.translate(64 - 256 * zoom, 64 - 205 * zoom);
        ctx.scale(zoom, zoom);
    } else if (catId === "08_headwear") {
        const zoom = 0.42;
        ctx.translate(64 - 256 * zoom, 64 - 160 * zoom);
        ctx.scale(zoom, zoom);
    } else if (catId === "09_handheld_accessories") {
        const zoom = 0.40;
        ctx.translate(64 - 320 * zoom, 64 - 350 * zoom);
        ctx.scale(zoom, zoom);
    } else {
        const scale = canvas.width / 512;
        ctx.scale(scale, scale);
    }

    // Render ghost face background if applicable
    if (catId !== "01_background" && catId !== "03_body_shape" && catId !== "04_body_color") {
        ctx.fillStyle = "#F1F5F9";
        ctx.strokeStyle = "#CBD5E1";
        ctx.lineWidth = 4;
        const cx = 256;
        ctx.beginPath(); ctx.ellipse(200, 130, 28, 90, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(312, 130, 28, 90, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, 230, 105, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    }

    renderLayerOnCanvas(ctx, 512, 512, catId, traitId);
    ctx.restore();
}

// Master Canvas Drawing Engine
function renderLayerOnCanvas(ctx, w, h, catId, traitId, customTraitsMap) {
    const scale = w / 512;
    ctx.save();
    ctx.scale(scale, scale);

    const currentTraits = customTraitsMap || ((document.getElementById("animatedStudioView")?.style.display !== "none") ? animActiveTraits : activeTraits);

    const cx = 256, cy = 290;

    // 01_BACKGROUNDS (25 Unique Backgrounds)
    if (catId === "01_background") {
        const bgData = GLOOBS_LAYERS_DATA["01_background"].find(b => b.id === traitId);
        if (bgData) {
            if (bgData.type === "solid") {
                const grad = ctx.createRadialGradient(cx, cy, 50, cx, cy, 320);
                grad.addColorStop(0, bgData.color1);
                grad.addColorStop(1, bgData.color2);
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, 512, 512);
            } else if (bgData.type === "gradient") {
                const grad = ctx.createLinearGradient(0, 0, 0, 512);
                grad.addColorStop(0, bgData.color1);
                grad.addColorStop(1, bgData.color2);
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, 512, 512);
            } else if (bgData.type === "grid") {
                ctx.fillStyle = bgData.color1;
                ctx.fillRect(0, 0, 512, 512);
                ctx.strokeStyle = bgData.color2;
                ctx.lineWidth = 2;
                for (let x = 0; x < 512; x += 32) {
                    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
                    ctx.beginPath(); ctx.moveTo(0, x); ctx.lineTo(512, x); ctx.stroke();
                }
            } else if (bgData.type === "checker") {
                const step = 64;
                for (let x = 0; x < 512; x += step) {
                    for (let y = 0; y < 512; y += step) {
                        ctx.fillStyle = ((x / step + y / step) % 2 === 0) ? bgData.color1 : bgData.color2;
                        ctx.fillRect(x, y, step, step);
                    }
                }
            } else {
                ctx.fillStyle = bgData.color1 || "#E5E7EB";
                ctx.fillRect(0, 0, 512, 512);
            }
        }
        ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
        ctx.beginPath(); ctx.ellipse(cx, 440, 110, 20, 0, 0, Math.PI*2); ctx.fill();
    }

    // 02_AURA_BACK (15 Unique Background FX)
    else if (catId === "02_aura_back") {
        if (traitId.includes("sparkle")) {
            ctx.fillStyle = "#FBBF24"; ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2;
            [[100, 140], [390, 150], [90, 360], [420, 340], [256, 70]].forEach(([sx, sy]) => {
                ctx.beginPath(); ctx.arc(sx, sy, 8, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            });
        } else if (traitId.includes("carrots")) {
            ctx.fillStyle = "#F97316"; ctx.strokeStyle = "#16A34A"; ctx.lineWidth = 3;
            [[100, 140], [390, 150], [80, 350], [420, 330]].forEach(([cx_val, cy_val]) => {
                ctx.beginPath(); ctx.moveTo(cx_val-10, cy_val-15); ctx.lineTo(cx_val+10, cy_val-15); ctx.lineTo(cx_val, cy_val+20); ctx.fill();
                ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.arc(cx_val, cy_val-18, 5, 0, Math.PI*2); ctx.fill(); ctx.fillStyle = "#F97316";
            });
        } else if (traitId.includes("easter_eggs")) {
            const eggCols = ["#F472B6", "#38BDF8", "#FACC15", "#A78BFA"];
            [[110, 160, 0], [390, 170, 1], [90, 330, 2], [410, 340, 3]].forEach(([ex, ey, cIdx]) => {
                ctx.fillStyle = eggCols[cIdx]; ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.ellipse(ex, ey, 14, 18, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            });
        } else if (traitId.includes("neon_ring")) {
            ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 14; ctx.shadowColor = "#38BDF8"; ctx.shadowBlur = 20;
            ctx.beginPath(); ctx.arc(cx, cy, 180, 0, Math.PI * 2); ctx.stroke(); ctx.shadowBlur = 0;
        } else if (traitId.includes("bubbles")) {
            [[120, 140, 20], [390, 160, 24], [90, 360, 18], [420, 340, 22]].forEach(([bx, by, br]) => {
                ctx.fillStyle = "rgba(167, 243, 208, 0.6)"; ctx.strokeStyle = "#34D399"; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            });
        } else if (traitId.includes("sparks")) {
            ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(90, 200); ctx.lineTo(130, 220); ctx.lineTo(110, 250); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(380, 200); ctx.lineTo(420, 220); ctx.lineTo(400, 250); ctx.stroke();
        } else if (traitId.includes("hearts")) {
            ctx.fillStyle = "#F472B6";
            [[110, 150], [400, 160], [90, 330]].forEach(([hx, hy]) => {
                ctx.beginPath(); ctx.arc(hx-8, hy-8, 10, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.arc(hx+8, hy-8, 10, 0, Math.PI*2); ctx.fill();
            });
        } else if (traitId.includes("stars")) {
            ctx.fillStyle = "#FDE047";
            [[120, 120, 15], [390, 110, 20], [100, 370, 18]].forEach(([sx, sy, sr]) => {
                ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI*2); ctx.fill();
            });
        } else if (traitId.includes("fumes")) {
            ctx.fillStyle = "rgba(132, 204, 22, 0.4)";
            ctx.beginPath(); ctx.arc(100, 350, 40, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(410, 350, 40, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("flame")) {
            ctx.fillStyle = "#F97316";
            ctx.beginPath(); ctx.moveTo(100, 420); ctx.lineTo(120, 340); ctx.lineTo(140, 420); ctx.fill();
            ctx.beginPath(); ctx.moveTo(370, 420); ctx.lineTo(390, 340); ctx.lineTo(410, 420); ctx.fill();
        } else if (traitId.includes("cosmic_ring")) {
            ctx.strokeStyle = "#8B5CF6"; ctx.lineWidth = 10;
            ctx.beginPath(); ctx.ellipse(cx, cy, 210, 60, -0.2, 0, Math.PI*2); ctx.stroke();
        } else if (traitId.includes("shadows")) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
            ctx.beginPath(); ctx.arc(110, 280, 25, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(400, 280, 25, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("halo")) {
            ctx.strokeStyle = "#06B6D4"; ctx.lineWidth = 8;
            ctx.beginPath(); ctx.ellipse(cx, 110, 90, 20, 0, 0, Math.PI*2); ctx.stroke();
        } else if (traitId.includes("wings")) {
            ctx.fillStyle = "rgba(74, 222, 128, 0.8)"; ctx.strokeStyle = "#16A34A"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(160, 240); ctx.lineTo(40, 180); ctx.lineTo(60, 260); ctx.lineTo(160, 280); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(352, 240); ctx.lineTo(472, 180); ctx.lineTo(452, 260); ctx.lineTo(352, 280); ctx.fill(); ctx.stroke();
        }
    }

    // 03_BODY_SHAPE & 04_BODY_COLOR (30 Distinct Body Shapes)
    else if (catId === "03_body_shape" || catId === "04_body_color") {
        const colorId = (catId === "04_body_color") ? traitId : (currentTraits["04_body_color"] || "color_warm_cream_tan");
        const colorData = GLOOBS_LAYERS_DATA["04_body_color"].find(c => c.id === colorId) || { main: "#FFFFFF", sec: "#F1F5F9" };
        const shapeId = (catId === "03_body_shape") ? traitId : (currentTraits["03_body_shape"] || "shape_standing_doodle_bunny");
        const headwearId = currentTraits["08_headwear"] || "";

        ctx.fillStyle = colorData.main;
        ctx.strokeStyle = "#111827";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (!headwearId.includes("cardboard_box")) {
            ctx.beginPath(); ctx.ellipse(200, 130, 28, 90, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FCE7F3";
            ctx.beginPath(); ctx.ellipse(200, 130, 14, 68, -0.08, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = colorData.main;
            ctx.beginPath(); ctx.ellipse(312, 130, 28, 90, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FCE7F3";
            ctx.beginPath(); ctx.ellipse(312, 130, 14, 68, 0.08, 0, Math.PI * 2); ctx.fill();
        }

        ctx.fillStyle = colorData.main;

        if (shapeId.includes("chubby_bun") || shapeId.includes("classic_chubby") || shapeId.includes("chunky")) {
            ctx.beginPath(); ctx.arc(cx, 220, 100, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(cx, 345, 125, 88, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(132, 330, 20, 42, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(380, 330, 20, 42, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(185, 425, 30, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(327, 425, 30, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("tall_drippy") || shapeId.includes("dripping")) {
            ctx.beginPath();
            ctx.moveTo(170, 180);
            ctx.quadraticCurveTo(160, 300, 150, 410);
            ctx.arc(170, 425, 20, 0, Math.PI);
            ctx.arc(220, 435, 25, 0, Math.PI);
            ctx.arc(280, 430, 22, 0, Math.PI);
            ctx.arc(340, 425, 20, 0, Math.PI);
            ctx.quadraticCurveTo(350, 300, 342, 180);
            ctx.arc(256, 180, 86, Math.PI, 0);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("double_stack") || shapeId.includes("double_blob")) {
            ctx.beginPath(); ctx.arc(cx, 195, 82, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(cx, 345, 108, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(150, 330, 16, 36, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(362, 330, 16, 36, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("melted_puddle") || shapeId.includes("liquid")) {
            ctx.beginPath();
            ctx.arc(cx, 230, 95, Math.PI * 0.9, Math.PI * 0.1, false);
            ctx.quadraticCurveTo(420, 320, 445, 420);
            ctx.quadraticCurveTo(256, 448, 67, 420);
            ctx.quadraticCurveTo(92, 320, 161, 230);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("spiked_slime") || shapeId.includes("sprout")) {
            ctx.beginPath();
            ctx.arc(cx, 230, 100, Math.PI * 0.85, Math.PI * 0.15, false);
            ctx.lineTo(370, 280); ctx.lineTo(398, 320); ctx.lineTo(365, 350); ctx.lineTo(398, 390); ctx.lineTo(345, 420);
            ctx.lineTo(300, 435); ctx.lineTo(256, 420); ctx.lineTo(212, 435); ctx.lineTo(167, 420);
            ctx.lineTo(114, 390); ctx.lineTo(147, 350); ctx.lineTo(114, 320); ctx.lineTo(142, 280);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("jellyfish") || shapeId.includes("tentacle")) {
            ctx.beginPath();
            ctx.arc(cx, 230, 100, Math.PI, 0);
            ctx.lineTo(356, 340);
            ctx.quadraticCurveTo(370, 400, 350, 430); ctx.quadraticCurveTo(330, 400, 310, 350);
            ctx.quadraticCurveTo(290, 410, 270, 435); ctx.quadraticCurveTo(250, 410, 230, 350);
            ctx.quadraticCurveTo(210, 410, 190, 435); ctx.quadraticCurveTo(170, 410, 150, 350);
            ctx.quadraticCurveTo(130, 400, 110, 430); ctx.quadraticCurveTo(130, 360, 156, 230);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("horned") || shapeId.includes("monster")) {
            ctx.beginPath();
            ctx.arc(cx, 230, 105, Math.PI * 0.85, Math.PI * 0.15, false);
            ctx.quadraticCurveTo(365, 340, 345, 410);
            ctx.arc(320, 420, 25, 0, Math.PI * 0.9, false);
            ctx.quadraticCurveTo(256, 420, 192, 420);
            ctx.arc(192, 420, 25, Math.PI * 0.1, Math.PI, false);
            ctx.quadraticCurveTo(147, 340, 151, 230);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#F97316";
            [[125, 210], [112, 260], [108, 310], [387, 210], [400, 260], [404, 310]].forEach(([sx, sy]) => {
                ctx.beginPath(); ctx.arc(sx, sy, 13, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            });
            ctx.fillStyle = colorData.main;
        }
        else if (shapeId.includes("cube_slime") || shapeId.includes("block")) {
            ctx.beginPath();
            ctx.roundRect(140, 160, 232, 260, 28);
            ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(125, 310, 18, 35, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(387, 310, 18, 35, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("pyramid_blob")) {
            ctx.beginPath();
            ctx.moveTo(cx, 130);
            ctx.lineTo(395, 420); ctx.lineTo(117, 420);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("pear_shape") || shapeId.includes("bean")) {
            ctx.beginPath();
            ctx.arc(cx, 190, 68, Math.PI, 0);
            ctx.quadraticCurveTo(375, 300, 362, 410);
            ctx.arc(312, 420, 28, 0, Math.PI * 0.9);
            ctx.quadraticCurveTo(256, 425, 200, 420);
            ctx.arc(200, 420, 28, Math.PI * 0.1, Math.PI);
            ctx.quadraticCurveTo(137, 300, 187, 190);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("cloud_slime") || shapeId.includes("pudding")) {
            ctx.beginPath();
            ctx.arc(cx, 180, 62, Math.PI, 0);
            ctx.arc(330, 220, 45, -Math.PI/2, Math.PI/4);
            ctx.arc(360, 310, 50, -Math.PI/4, Math.PI/2);
            ctx.arc(310, 400, 50, 0, Math.PI/2);
            ctx.arc(202, 400, 50, Math.PI/2, Math.PI);
            ctx.arc(152, 310, 50, Math.PI/2, Math.PI*1.25);
            ctx.arc(182, 220, 45, Math.PI*0.75, Math.PI*1.5);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("ghostly_blob") || shapeId.includes("swirl")) {
            ctx.beginPath();
            ctx.arc(cx, 210, 95, Math.PI, 0);
            ctx.quadraticCurveTo(360, 320, 330, 410);
            ctx.quadraticCurveTo(280, 445, 256, 390);
            ctx.quadraticCurveTo(220, 445, 180, 410);
            ctx.quadraticCurveTo(150, 320, 161, 210);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("starfish_blob")) {
            ctx.beginPath();
            ctx.arc(cx, 200, 72, Math.PI, 0);
            ctx.lineTo(395, 260); ctx.lineTo(345, 330);
            ctx.lineTo(385, 420); ctx.lineTo(256, 380);
            ctx.lineTo(127, 420); ctx.lineTo(167, 330);
            ctx.lineTo(117, 260);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        else if (shapeId.includes("blob_wings") || shapeId.includes("winged")) {
            ctx.beginPath();
            ctx.arc(cx, 230, 105, Math.PI * 0.85, Math.PI * 0.15, false);
            ctx.quadraticCurveTo(365, 340, 345, 410);
            ctx.arc(320, 420, 25, 0, Math.PI * 0.9, false);
            ctx.quadraticCurveTo(256, 420, 192, 420);
            ctx.arc(192, 420, 25, Math.PI * 0.1, Math.PI, false);
            ctx.quadraticCurveTo(147, 340, 151, 230);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(100, 320, 45, 20, 0.4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(412, 320, 45, 20, -0.4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        }
        else {
            ctx.beginPath();
            ctx.arc(cx, 230, 105, Math.PI * 0.85, Math.PI * 0.15, false);
            ctx.quadraticCurveTo(365, 340, 345, 410);
            ctx.arc(320, 420, 25, 0, Math.PI * 0.9, false);
            ctx.quadraticCurveTo(256, 420, 192, 420);
            ctx.arc(192, 420, 25, Math.PI * 0.1, Math.PI, false);
            ctx.quadraticCurveTo(147, 340, 151, 230);
            ctx.closePath(); ctx.fill(); ctx.stroke();

            ctx.beginPath(); ctx.ellipse(142, 330, 16, 40, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(370, 330, 16, 40, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        ctx.fillStyle = "#F472B6";
        ctx.beginPath(); ctx.ellipse(190, 260, 18, 11, 0, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(322, 260, 18, 11, 0, 0, Math.PI*2); ctx.fill();
    }

    // 05_OUTFITS & HOODIES (15 Unique Outfits)
    else if (catId === "05_belly_mark" && !traitId.includes("none")) {
        ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;

        // 1. Cyberpunk Neon Techwear Jacket
        if (traitId.includes("techwear_jacket") || traitId.includes("techwear")) {
            ctx.fillStyle = "#0F172A"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(148, 290); ctx.quadraticCurveTo(256, 280, 364, 290);
            ctx.lineTo(378, 415); ctx.lineTo(134, 415); ctx.closePath(); ctx.fill(); ctx.stroke();

            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(cx, 285, 95, 18, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();

            ctx.strokeStyle = "#06B6D4"; ctx.lineWidth = 5; ctx.shadowColor = "#06B6D4"; ctx.shadowBlur = 10;
            ctx.beginPath(); ctx.moveTo(cx, 285); ctx.lineTo(cx, 415); ctx.stroke(); ctx.shadowBlur = 0;

            ctx.fillStyle = "#EC4899"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 3;
            ctx.fillRect(165, 320, 182, 14); ctx.strokeRect(165, 320, 182, 14);
            ctx.fillRect(175, 360, 162, 14); ctx.strokeRect(175, 360, 162, 14);
            ctx.fillStyle = "#FACC15"; ctx.fillRect(cx-12, 316, 24, 22); ctx.fillRect(cx-12, 356, 24, 22);

            ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(190, 345, 10, 0, Math.PI*2); ctx.fill();
        }
        // 2. Denim Overalls + Carrot Pocket
        else if (traitId.includes("denim_overalls") || traitId.includes("overalls")) {
            ctx.fillStyle = "#2563EB"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(175, 305); ctx.lineTo(337, 305); ctx.lineTo(365, 415); ctx.lineTo(147, 415); ctx.closePath();
            ctx.fill(); ctx.stroke();

            ctx.fillRect(175, 275, 26, 35); ctx.strokeRect(175, 275, 26, 35);
            ctx.fillRect(311, 275, 26, 35); ctx.strokeRect(311, 275, 26, 35);

            ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#B45309"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(188, 305, 7, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(324, 305, 7, 0, Math.PI*2); ctx.fill(); ctx.stroke();

            ctx.fillStyle = "#1D4ED8"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(216, 335); ctx.lineTo(296, 335); ctx.lineTo(288, 395); ctx.lineTo(224, 395); ctx.closePath();
            ctx.fill(); ctx.stroke();

            ctx.fillStyle = "#F97316"; ctx.strokeStyle = "#C2410C"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(cx-14, 340); ctx.lineTo(cx+16, 310); ctx.lineTo(cx+4, 345); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.arc(cx+18, 305, 6, 0, Math.PI*2); ctx.fill();
        }
        // 3. Red Samurai Kimono & Armor
        else if (traitId.includes("samurai_kimono") || traitId.includes("samurai")) {
            ctx.fillStyle = "#DC2626"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(148, 290); ctx.quadraticCurveTo(256, 280, 364, 290);
            ctx.lineTo(378, 415); ctx.lineTo(134, 415); ctx.closePath(); ctx.fill(); ctx.stroke();

            ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 8;
            ctx.beginPath(); ctx.moveTo(175, 290); ctx.lineTo(280, 370); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(337, 290); ctx.lineTo(232, 370); ctx.stroke();

            ctx.fillStyle = "#111827"; ctx.fillRect(152, 365, 208, 30); ctx.strokeRect(152, 365, 208, 30);

            ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(cx, 330, 16, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#DC2626"; ctx.beginPath(); ctx.arc(cx, 330, 8, 0, Math.PI*2); ctx.fill();
        }
        // 4. Streetwear Camo Puffer Jacket
        else if (traitId.includes("camo_puffer") || traitId.includes("puffer")) {
            ctx.fillStyle = "#4D7C0F"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(142, 290); ctx.quadraticCurveTo(256, 280, 370, 290);
            ctx.lineTo(385, 415); ctx.lineTo(127, 415); ctx.closePath(); ctx.fill(); ctx.stroke();

            ctx.fillStyle = "#1E293B";
            ctx.beginPath(); ctx.ellipse(180, 330, 25, 12, 0.4, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(320, 360, 30, 15, -0.3, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#A3E635";
            ctx.beginPath(); ctx.ellipse(300, 320, 22, 10, 0.2, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(200, 375, 28, 12, -0.4, 0, Math.PI*2); ctx.fill();

            ctx.strokeStyle = "#111827"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(148, 330); ctx.quadraticCurveTo(256, 340, 364, 330); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(142, 370); ctx.quadraticCurveTo(256, 380, 370, 370); ctx.stroke();

            ctx.fillStyle = "#3F6212"; ctx.beginPath(); ctx.ellipse(cx, 282, 100, 20, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, 282); ctx.lineTo(cx, 415); ctx.stroke();
        }
        // 5. Cosmic Astronaut Spacesuit
        else if (traitId.includes("astronaut_suit") || traitId.includes("astronaut")) {
            ctx.fillStyle = "#F8FAFC"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(148, 290); ctx.quadraticCurveTo(256, 280, 364, 290);
            ctx.lineTo(378, 415); ctx.lineTo(134, 415); ctx.closePath(); ctx.fill(); ctx.stroke();

            ctx.fillStyle = "#0284C7"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.ellipse(cx, 285, 95, 18, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();

            ctx.fillStyle = "#1E40AF"; ctx.beginPath(); ctx.arc(195, 340, 16, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(195, 340, 10, 0, Math.PI); ctx.stroke();

            ctx.fillStyle = "#334155"; ctx.fillRect(280, 325, 45, 35); ctx.strokeRect(280, 325, 45, 35);
            ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(292, 337, 4, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#22D3EE"; ctx.beginPath(); ctx.arc(310, 337, 4, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#FACC15"; ctx.fillRect(288, 348, 28, 5);
        } else if (traitId.includes("silver_medallion")) {
            ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(cx, 290, 60, 0.2, Math.PI - 0.2); ctx.stroke();
            ctx.fillStyle = "#E2E8F0"; ctx.beginPath(); ctx.arc(cx, 350, 16, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("heart")) {
            ctx.fillStyle = "#F43F5E";
            ctx.beginPath(); ctx.arc(cx-12, 335, 14, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(cx+12, 335, 14, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.moveTo(cx-25, 343); ctx.lineTo(cx+25, 343); ctx.lineTo(cx, 370); ctx.fill();
        } else if (traitId.includes("spiral")) {
            ctx.strokeStyle = "#8B5CF6"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(cx, 345, 25, 0, Math.PI*3); ctx.stroke();
        } else if (traitId.includes("star")) {
            ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#CA8A04"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(cx, 345, 24, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("creamy")) {
            ctx.fillStyle = "rgba(254, 243, 199, 0.9)"; ctx.strokeStyle = "#D97706"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.ellipse(cx, 345, 55, 35, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("third_eye")) {
            ctx.fillStyle = "#A855F7"; ctx.beginPath(); ctx.ellipse(cx, 345, 22, 14, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(cx, 345, 8, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("stitched")) {
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(cx-30, 345); ctx.lineTo(cx+30, 345); ctx.stroke();
            [-20, 0, 20].forEach(sx => { ctx.beginPath(); ctx.moveTo(cx+sx, 332); ctx.lineTo(cx+sx, 358); ctx.stroke(); });
        } else if (traitId.includes("slime_core")) {
            ctx.fillStyle = "#22D3EE"; ctx.shadowColor = "#22D3EE"; ctx.shadowBlur = 15;
            ctx.beginPath(); ctx.arc(cx, 345, 22, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
        } else if (traitId.includes("button")) {
            ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(cx, 345, 12, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        }
    }

    // 06_MOUTH & EXPRESSIONS (25 Unique Mouths)
    else if (catId === "06_mouth") {
        const mx = 256, my = 245;
        ctx.strokeStyle = "#111827"; ctx.lineWidth = 5; ctx.lineCap = "round";

        if (traitId.includes("barcode")) {
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath(); ctx.ellipse(mx, my+15, 85, 40, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#111827";
            [mx-60, mx-48, mx-40, mx-32, mx-20, mx-10, mx, mx+10, mx+22, mx+35, mx+48, mx+58].forEach((lx, idx) => {
                const lw = (idx % 3 === 0) ? 7 : 3;
                ctx.fillRect(lx, my-10, lw, 38);
            });
            ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
            ctx.fillText("0 1 2 3 4 5 6 7 8 9", mx, my+42);
        } else if (traitId.includes("stitched")) {
            ctx.beginPath(); ctx.moveTo(mx-60, my+10); ctx.lineTo(mx+60, my+10); ctx.stroke();
            [-50, -30, -10, 10, 30, 50].forEach(sx => {
                ctx.beginPath(); ctx.moveTo(mx+sx, my-2); ctx.lineTo(mx+sx, my+22); ctx.stroke();
            });
        } else if (traitId.includes("screaming")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(mx, my+20, 45, 35, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#EC4899"; ctx.beginPath(); ctx.arc(mx, my+38, 25, Math.PI, 0); ctx.fill();
            ctx.fillStyle = "rgba(74, 222, 128, 0.85)"; ctx.strokeStyle = "#16A34A"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(mx-20, my+35); ctx.lineTo(mx-20, my+65); ctx.arc(mx-15, my+65, 5, Math.PI, 0); ctx.lineTo(mx-10, my+35); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("flat_chill")) {
            ctx.beginPath(); ctx.moveTo(mx-35, my+10); ctx.lineTo(mx+35, my+10); ctx.stroke();
        } else if (traitId.includes("cute_w")) {
            ctx.fillStyle = "#F472B6"; ctx.beginPath(); ctx.ellipse(mx, my, 8, 6, 0, 0, Math.PI*2); ctx.fill();
            ctx.strokeStyle = "#111827"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(mx-16, my+5, 16, 0, Math.PI); ctx.stroke();
            ctx.beginPath(); ctx.arc(mx+16, my+5, 16, 0, Math.PI); ctx.stroke();
        } else if (traitId.includes("bunny_whiskers")) {
            ctx.fillStyle = "#F472B6"; ctx.strokeStyle = "#BE185D"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(mx-10, my-15); ctx.lineTo(mx+10, my-15); ctx.lineTo(mx, my-5); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(mx-10, my, 10, 0, Math.PI); ctx.stroke();
            ctx.beginPath(); ctx.arc(mx+10, my, 10, 0, Math.PI); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.fillRect(mx-6, my+5, 12, 14); ctx.strokeRect(mx-6, my+5, 12, 14);
            ctx.beginPath(); ctx.moveTo(mx, my+5); ctx.lineTo(mx, my+19); ctx.stroke();
            ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(mx-25, my-10); ctx.lineTo(mx-85, my-25); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(mx-25, my); ctx.lineTo(mx-90, my); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(mx+25, my-10); ctx.lineTo(mx+85, my-25); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(mx+25, my); ctx.lineTo(mx+90, my); ctx.stroke();
        } else if (traitId.includes("carrot_munch")) {
            ctx.fillStyle = "#F97316"; ctx.strokeStyle = "#C2410C"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(mx-50, my); ctx.lineTo(mx+30, my-15); ctx.lineTo(mx+20, my+18); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.arc(mx-55, my, 10, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#E11D48"; ctx.beginPath(); ctx.arc(mx, my+5, 14, 0, Math.PI); ctx.fill();
        } else if (traitId.includes("vampire")) {
            ctx.fillStyle = "#9F1239"; ctx.beginPath(); ctx.arc(mx, my-5, 38, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath(); ctx.moveTo(mx-22, my-5); ctx.lineTo(mx-14, my-5); ctx.lineTo(mx-18, my+16); ctx.fill();
            ctx.beginPath(); ctx.moveTo(mx+14, my-5); ctx.lineTo(mx+22, my-5); ctx.lineTo(mx+18, my+16); ctx.fill();
        } else if (traitId.includes("tongue_out")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(mx, my, 32, 0, Math.PI); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#F472B6"; ctx.beginPath(); ctx.ellipse(mx, my+25, 20, 28, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("shocked")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(mx, my+10, 26, 36, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("bubblegum")) {
            ctx.fillStyle = "#F472B6"; ctx.strokeStyle = "#DB2777"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(mx+18, my+5, 38, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(mx+8, my-10, 10, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("pacifier")) {
            ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.ellipse(mx, my+10, 30, 20, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#0284C7"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(mx, my+28, 16, 0, Math.PI); ctx.stroke();
        } else if (traitId.includes("gold_tooth")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(mx, my-5, 38, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FACC15"; ctx.fillRect(mx-12, my-5, 24, 16); ctx.strokeRect(mx-12, my-5, 24, 16);
        } else if (traitId.includes("whistle")) {
            ctx.fillStyle = "#E11D48"; ctx.beginPath(); ctx.arc(mx, my+10, 16, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("drooling")) {
            ctx.beginPath(); ctx.arc(mx, my+5, 28, 0, Math.PI); ctx.stroke();
            ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.ellipse(mx+18, my+28, 8, 18, 0, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("mustache")) {
            ctx.fillStyle = "#1E293B";
            ctx.beginPath(); ctx.ellipse(mx-26, my+5, 26, 12, -0.3, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(mx+26, my+5, 26, 12, 0.3, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(mx, my+18, 18, 0, Math.PI); ctx.stroke();
        } else if (traitId.includes("pipe")) {
            ctx.fillStyle = "#78350F"; ctx.fillRect(mx+15, my+10, 40, 14); ctx.strokeRect(mx+15, my+10, 40, 14);
            ctx.fillRect(mx+46, my-15, 24, 38); ctx.strokeRect(mx+46, my-15, 24, 38);
            ctx.fillStyle = "rgba(255, 255, 255, 0.7)"; ctx.beginPath(); ctx.arc(mx+58, my-30, 10, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("lip_bite")) {
            ctx.beginPath(); ctx.arc(mx, my+5, 34, 0, Math.PI); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.fillRect(mx-18, my+15, 36, 12); ctx.strokeRect(mx-18, my+15, 36, 12);
        } else if (traitId.includes("snake")) {
            ctx.beginPath(); ctx.arc(mx, my, 28, 0, Math.PI); ctx.stroke();
            ctx.strokeStyle = "#DC2626"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(mx, my+10); ctx.lineTo(mx-12, my+35); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(mx, my+10); ctx.lineTo(mx+12, my+35); ctx.stroke();
        } else if (traitId.includes("monster")) {
            ctx.fillStyle = "#9F1239"; ctx.beginPath(); ctx.ellipse(mx, my+10, 48, 28, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF";
            [-32, -16, 0, 16, 32].forEach(tx => { ctx.beginPath(); ctx.moveTo(mx+tx-7, my-8); ctx.lineTo(mx+tx+7, my-8); ctx.lineTo(mx+tx, my+10); ctx.fill(); });
        } else if (traitId.includes("pixel")) {
            ctx.fillStyle = "#1E293B"; ctx.fillRect(mx-40, my+5, 80, 18);
        } else if (traitId.includes("devil")) {
            ctx.fillStyle = "#DC2626"; ctx.beginPath(); ctx.arc(mx, my-5, 38, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath(); ctx.moveTo(mx-32, my-5); ctx.lineTo(mx-22, my-5); ctx.lineTo(mx-27, my+18); ctx.fill();
            ctx.beginPath(); ctx.moveTo(mx+22, my-5); ctx.lineTo(mx+32, my-5); ctx.lineTo(mx+27, my+18); ctx.fill();
        } else if (traitId.includes("dumb_derp")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(mx, my+10, 28, 22, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.fillRect(mx-9, my-10, 18, 16);
        } else if (traitId.includes("happy_grin")) {
            ctx.fillStyle = "#E11D48"; ctx.beginPath(); ctx.arc(mx, my-5, 42, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.fillRect(mx-32, my-5, 64, 14);
        } else {
            ctx.fillStyle = "#E11D48"; ctx.beginPath(); ctx.arc(mx, my-5, 36, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.fillRect(mx-22, my-5, 44, 12);
        }
    }

    // 07_EYES & EYEWEAR (25 Unique Eyes)
    else if (catId === "07_eyes") {
        const ex = 256, ey = 205;
        const headwearId = currentTraits["08_headwear"] || "";

        if (headwearId.includes("cardboard_box")) {
            ctx.fillStyle = "#111827";
            ctx.beginPath(); ctx.arc(ex-40, ey+25, 8, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(ex+40, ey+25, 8, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("eyepatch")) {
            ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.ellipse(ex-42, ey, 24, 22, 0, 0, Math.PI*2); ctx.fill();
            ctx.strokeStyle = "#111827"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex-90, ey-25); ctx.lineTo(ex+10, ey+25); ctx.stroke();
            ctx.beginPath(); ctx.arc(ex+42, ey, 7, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("dead_x")) {
            ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(ex+30, ey-12); ctx.lineTo(ex+50, ey+12); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ex+50, ey-12); ctx.lineTo(ex+30, ey+12); ctx.stroke();
            ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(ex-42, ey, 7, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("ruby_red")) {
            [-42, 42].forEach(offset => {
                ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 4;
                ctx.beginPath(); ctx.arc(ex+offset, ey, 24, 0, Math.PI*2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = "#E11D48"; ctx.beginPath(); ctx.arc(ex+offset, ey, 14, 0, Math.PI*2); ctx.fill();
                ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex+offset-5, ey-5, 5, 0, Math.PI*2); ctx.fill();
            });
        } else if (traitId.includes("kawaii")) {
            [-44, 44].forEach(offset => {
                ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.ellipse(ex+offset, ey, 24, 30, 0, 0, Math.PI*2); ctx.fill();
                ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex+offset-8, ey-10, 10, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.arc(ex+offset+8, ey+8, 5, 0, Math.PI*2); ctx.fill();
            });
        } else if (traitId.includes("visor")) {
            ctx.fillStyle = "#06B6D4"; ctx.strokeStyle = "#0891B2"; ctx.lineWidth = 5; ctx.shadowColor = "#06B6D4"; ctx.shadowBlur = 15;
            ctx.fillRect(ex-75, ey-20, 150, 40); ctx.shadowBlur = 0;
        } else if (traitId.includes("googly")) {
            ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(ex-40, ey, 24, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(ex-32, ey, 10, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex+40, ey, 24, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(ex+32, ey, 10, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("anime")) {
            [-42, 42].forEach(offset => {
                ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.ellipse(ex+offset, ey, 22, 28, 0, 0, Math.PI*2); ctx.fill();
                ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex+offset-8, ey-10, 9, 0, Math.PI*2); ctx.fill();
            });
        } else if (traitId.includes("vr")) {
            ctx.fillStyle = "#1E293B"; ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 5;
            ctx.fillRect(ex-70, ey-22, 140, 44); ctx.strokeRect(ex-70, ey-22, 140, 44);
            ctx.fillStyle = "#0EA5E9"; ctx.fillRect(ex-60, ey-12, 120, 24);
        } else if (traitId.includes("angry")) {
            ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(ex-65, ey-25); ctx.lineTo(ex-20, ey-10); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ex+65, ey-25); ctx.lineTo(ex+20, ey-10); ctx.stroke();
            ctx.fillStyle = "#111827";
            ctx.beginPath(); ctx.arc(ex-42, ey, 10, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(ex+42, ey, 10, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("cyclops")) {
            ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(ex, ey, 38, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#E11D48"; ctx.beginPath(); ctx.arc(ex, ey, 18, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(ex, ey, 8, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("laser")) {
            ctx.fillStyle = "#EF4444"; ctx.shadowColor = "#EF4444"; ctx.shadowBlur = 20;
            ctx.beginPath(); ctx.arc(ex-42, ey, 14, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(ex+42, ey, 14, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
            ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(ex-42, ey); ctx.lineTo(0, ey-40); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ex+42, ey); ctx.lineTo(512, ey-40); ctx.stroke();
        } else if (traitId.includes("hypno")) {
            [-42, 42].forEach(offset => {
                ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
                ctx.beginPath(); ctx.arc(ex+offset, ey, 20, 0, Math.PI*3); ctx.stroke();
            });
        } else if (traitId.includes("high")) {
            [-42, 42].forEach(offset => {
                ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
                ctx.beginPath(); ctx.arc(ex+offset, ey, 20, 0, Math.PI*2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = "#111827"; ctx.fillRect(ex+offset-22, ey-22, 44, 22);
            });
        } else if (traitId.includes("wink")) {
            ctx.strokeStyle = "#111827"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(ex-42, ey, 18, Math.PI, 0); ctx.stroke();
            ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(ex+42, ey, 18, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("3d")) {
            ctx.fillStyle = "#EF4444"; ctx.fillRect(ex-60, ey-15, 50, 30);
            ctx.fillStyle = "#06B6D4"; ctx.fillRect(ex+10, ey-15, 50, 30);
            ctx.strokeStyle = "#111827"; ctx.lineWidth = 4; ctx.strokeRect(ex-65, ey-18, 130, 36);
        } else if (traitId.includes("matrix")) {
            ctx.fillStyle = "#111827"; ctx.fillRect(ex-70, ey-18, 140, 36);
            ctx.fillStyle = "#22C55E"; ctx.font = "12px monospace"; ctx.fillText("10101", ex-30, ey+5);
        } else if (traitId.includes("button")) {
            [-42, 42].forEach(offset => {
                ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.arc(ex+offset, ey, 20, 0, Math.PI*2); ctx.fill();
                ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(ex+offset-8, ey-8); ctx.lineTo(ex+offset+8, ey+8); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(ex+offset+8, ey-8); ctx.lineTo(ex+offset-8, ey+8); ctx.stroke();
            });
        } else if (traitId.includes("shades") || traitId.includes("sunglasses")) {
            ctx.fillStyle = "#111827"; ctx.fillRect(ex-75, ey-18, 150, 36);
            ctx.fillStyle = "#FFFFFF"; ctx.fillRect(ex-65, ey-8, 35, 10); ctx.fillRect(ex+20, ey-8, 35, 10);
        } else if (traitId.includes("neon")) {
            ctx.strokeStyle = "#22D3EE"; ctx.lineWidth = 6; ctx.shadowColor = "#22D3EE"; ctx.shadowBlur = 15;
            ctx.beginPath(); ctx.arc(ex-42, ey, 20, 0, Math.PI*2); ctx.stroke();
            ctx.beginPath(); ctx.arc(ex+42, ey, 20, 0, Math.PI*2); ctx.stroke(); ctx.shadowBlur = 0;
        } else if (traitId.includes("sleeping")) {
            ctx.strokeStyle = "#111827"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(ex-42, ey-5, 18, 0, Math.PI); ctx.stroke();
            ctx.beginPath(); ctx.arc(ex+42, ey-5, 18, 0, Math.PI); ctx.stroke();
            ctx.fillStyle = "#8B5CF6"; ctx.font = "bold 20px sans-serif"; ctx.fillText("Zzz", ex+60, ey-20);
        } else if (traitId.includes("heart")) {
            [-42, 42].forEach(offset => {
                ctx.fillStyle = "#F43F5E";
                ctx.beginPath(); ctx.arc(ex+offset-10, ey-8, 12, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.arc(ex+offset+10, ey-8, 12, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.moveTo(ex+offset-22, ey-2); ctx.lineTo(ex+offset+22, ey-2); ctx.lineTo(ex+offset, ey+20); ctx.fill();
            });
        } else if (traitId.includes("star")) {
            [-42, 42].forEach(offset => {
                ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(ex+offset, ey, 20, 0, Math.PI*2); ctx.fill();
            });
        } else if (traitId.includes("monocle")) {
            ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.ellipse(ex-42, ey, 7, 10, 0, 0, Math.PI*2); ctx.fill();
            ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(ex+42, ey, 22, 0, Math.PI*2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ex+64, ey); ctx.lineTo(ex+64, ey+80); ctx.stroke();
        } else {
            ctx.fillStyle = "#111827";
            ctx.beginPath(); ctx.ellipse(ex-42, ey, 7, 10, 0, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(ex+42, ey, 7, 10, 0, 0, Math.PI*2); ctx.fill();
        }
    }

    // 08_HEADWEAR & BEANIES (20 EXPLICIT UNIQUE HEADWEARS)
    else if (catId === "08_headwear" && !traitId.includes("none")) {
        const hx = 256, hy = 160;
        ctx.strokeStyle = "#111827"; ctx.lineWidth = 6;

        // 1. Classic Black Beanie (Keep 1st of them as requested!)
        if (traitId.includes("classic_black_beanie")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(hx, hy, 105, 55, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillRect(hx-108, hy-15, 216, 35); ctx.strokeRect(hx-108, hy-15, 216, 35);
            ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(hx-100, hy+2); ctx.lineTo(hx+100, hy+2); ctx.stroke();
        }
        // 2. Studded Devil Beanie (2nd Item: Metallic Silver/Gold Studs + Red Horns!)
        else if (traitId.includes("studded_devil_beanie") || traitId.includes("studded")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(hx, hy, 105, 55, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillRect(hx-108, hy-15, 216, 35); ctx.strokeRect(hx-108, hy-15, 216, 35);
            // Silver Metallic Studs on Cuff
            ctx.fillStyle = "#F8FAFC"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
            [-80, -40, 0, 40, 80].forEach(sx => {
                ctx.beginPath(); ctx.arc(hx+sx, hy+2, 7, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            });
            // Red Devil Horns
            ctx.fillStyle = "#EF4444"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(hx-75, hy-45); ctx.lineTo(hx-102, hy-88); ctx.lineTo(hx-55, hy-62); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(hx+75, hy-45); ctx.lineTo(hx+102, hy-88); ctx.lineTo(hx+55, hy-62); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        // 3. Black Beanie ('B' Red Tag) (3rd Item: Bright Red Woven Fabric Tag hanging with white 'B'!)
        else if (traitId.includes("beanie_b_red_tag") || traitId.includes("red_tag")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(hx, hy, 105, 55, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillRect(hx-108, hy-15, 216, 35); ctx.strokeRect(hx-108, hy-15, 216, 35);
            // Red Fabric Tag on Left Side Cuff
            ctx.fillStyle = "#DC2626"; ctx.fillRect(hx-95, hy-8, 30, 36); ctx.strokeRect(hx-95, hy-8, 30, 36);
            ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "center"; ctx.fillText("B", hx-80, hy+16);
        }
        // 4. Green Bunny Baseball Cap (4th Item: Vibrant Green Cap + Extended Visor + White Bunny Embroidered Head Emblem!)
        else if (traitId.includes("green_bunny_cap")) {
            ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.ellipse(hx, hy-12, 108, 52, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillRect(hx-110, hy-14, 220, 22); ctx.strokeRect(hx-110, hy-14, 220, 22);
            // Extended Visor
            ctx.fillStyle = "#15803D"; ctx.beginPath(); ctx.ellipse(hx-25, hy+12, 115, 20, -0.1, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            // Embroidered White Bunny Head Emblem
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(hx, hy-25, 14, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(hx-6, hy-45, 5, 13, -0.1, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(hx+6, hy-45, 5, 13, 0.1, 0, Math.PI*2); ctx.fill();
        }
        // 5. Devil Beanie ('B' Logo)
        else if (traitId.includes("devil_beanie_b")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(hx, hy, 105, 55, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillRect(hx-108, hy-15, 216, 35); ctx.strokeRect(hx-108, hy-15, 216, 35);
            ctx.fillStyle = "#DC2626";
            ctx.beginPath(); ctx.moveTo(hx-75, hy-45); ctx.lineTo(hx-100, hy-85); ctx.lineTo(hx-55, hy-60); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(hx+75, hy-45); ctx.lineTo(hx+100, hy-85); ctx.lineTo(hx+55, hy-60); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#DC2626"; ctx.font = "bold 20px sans-serif"; ctx.textAlign = "center"; ctx.fillText("B", hx, hy+10);
        }
        // 6. Purple Horn 'BUN' Beanie
        else if (traitId.includes("purple_horn")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(hx, hy, 105, 55, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillRect(hx-108, hy-15, 216, 35); ctx.strokeRect(hx-108, hy-15, 216, 35);
            ctx.fillStyle = "#8B5CF6";
            ctx.beginPath(); ctx.moveTo(hx-75, hy-45); ctx.lineTo(hx-95, hy-85); ctx.lineTo(hx-55, hy-60); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(hx+75, hy-45); ctx.lineTo(hx+95, hy-85); ctx.lineTo(hx+55, hy-60); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center"; ctx.fillText("BUN", hx, hy+10);
        }
        // 7. Cardboard Box Head + Blue Penguin
        else if (traitId.includes("cardboard_box")) {
            ctx.fillStyle = "#D97706"; ctx.fillRect(hx-115, hy-40, 230, 160); ctx.strokeRect(hx-115, hy-40, 230, 160);
            ctx.fillStyle = "#F59E0B"; ctx.fillRect(hx-95, hy-20, 60, 22); ctx.strokeRect(hx-95, hy-20, 60, 22);
            ctx.fillStyle = "#111827"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center"; ctx.fillText("NICE!", hx-65, hy-5);
            ctx.fillStyle = "#DC2626"; ctx.fillRect(hx+60, hy-40, 25, 40);
            ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(hx-20, hy-55, 18, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(hx-20, hy-53, 11, 0, Math.PI*2); ctx.fill();
        }
        // 8. Red Gaming Headphones
        else if (traitId.includes("headphones")) {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(hx, hy, 105, 55, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillRect(hx-108, hy-15, 216, 35); ctx.strokeRect(hx-108, hy-15, 216, 35);
            ctx.strokeStyle = "#DC2626"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(hx, hy-10, 115, Math.PI*0.85, Math.PI*0.15, false); ctx.stroke();
            ctx.fillStyle = "#DC2626"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
            ctx.fillRect(hx-125, hy-15, 24, 60); ctx.strokeRect(hx-125, hy-15, 24, 60);
            ctx.fillRect(hx+101, hy-15, 24, 60); ctx.strokeRect(hx+101, hy-15, 24, 60);
        }
        // 9. Fluffy Bunny Ears
        else if (traitId.includes("fluffy_bunny_ears")) {
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(hx-50, hy-90, 26, 85, -0.2, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#F472B6"; ctx.beginPath(); ctx.ellipse(hx-50, hy-90, 14, 60, -0.2, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(hx+50, hy-90, 26, 85, 0.2, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#F472B6"; ctx.beginPath(); ctx.ellipse(hx+50, hy-90, 14, 60, 0.2, 0, Math.PI*2); ctx.fill();
        }
        // 10. Drooping Lop Ears
        else if (traitId.includes("lop_floppy")) {
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(hx-110, hy+20, 28, 80, 0.4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#F472B6"; ctx.beginPath(); ctx.ellipse(hx-110, hy+20, 15, 55, 0.4, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(hx+110, hy+20, 28, 80, -0.4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#F472B6"; ctx.beginPath(); ctx.ellipse(hx+110, hy+20, 15, 55, -0.4, 0, Math.PI*2); ctx.fill();
        }
        // 11. Cyberpunk Neon Rabbit Ears
        else if (traitId.includes("cyber_rabbit")) {
            ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 8; ctx.shadowColor = "#38BDF8"; ctx.shadowBlur = 15;
            ctx.beginPath(); ctx.moveTo(hx-40, hy); ctx.lineTo(hx-70, hy-120); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(hx+40, hy); ctx.lineTo(hx+70, hy-120); ctx.stroke(); ctx.shadowBlur = 0;
        }
        // 12. Golden Bunny Crown
        else if (traitId.includes("golden_bunny_crown")) {
            ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.ellipse(hx-45, hy-85, 22, 75, -0.2, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(hx+45, hy-85, 22, 75, 0.2, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        }
        // 13. Party Hat Cone
        else if (traitId.includes("party_hat")) {
            ctx.fillStyle = "#F472B6"; ctx.beginPath(); ctx.moveTo(hx, hy-85); ctx.lineTo(hx-42, hy+15); ctx.lineTo(hx+42, hy+15); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.arc(hx, hy-92, 14, 0, Math.PI*2); ctx.fill();
        }
        // 14. Golden King Crown
        else if (traitId.includes("golden_crown")) {
            ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.moveTo(hx-55, hy+15); ctx.lineTo(hx-55, hy-35); ctx.lineTo(hx-28, hy); ctx.lineTo(hx, hy-45); ctx.lineTo(hx+28, hy); ctx.lineTo(hx+55, hy-35); ctx.lineTo(hx+55, hy+15); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        // 15. Red Cozy Winter Beanie
        else if (traitId.includes("cozy_beanie")) {
            ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(hx, hy+10, 65, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(hx, hy-60, 16, 0, Math.PI*2); ctx.fill();
        }
        // 16. Yellow Bucket Hat
        else if (traitId.includes("bucket_hat")) {
            ctx.fillStyle = "#FACC15"; ctx.fillRect(hx-65, hy-30, 130, 45); ctx.strokeRect(hx-65, hy-30, 130, 45);
            ctx.fillRect(hx-85, hy+10, 170, 15); ctx.strokeRect(hx-85, hy+10, 170, 15);
        }
        // 17. Green Frog Cap
        else if (traitId.includes("frog_hat")) {
            ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.arc(hx, hy+10, 65, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(hx-35, hy-50, 18, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(hx+35, hy-50, 18, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        }
        // 18. Silver Viking Helmet
        else if (traitId.includes("viking")) {
            ctx.fillStyle = "#94A3B8"; ctx.beginPath(); ctx.arc(hx, hy+10, 65, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FEF3C7"; ctx.beginPath(); ctx.moveTo(hx-65, hy); ctx.lineTo(hx-95, hy-45); ctx.lineTo(hx-55, hy-20); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(hx+65, hy); ctx.lineTo(hx+95, hy-45); ctx.lineTo(hx+55, hy-20); ctx.fill(); ctx.stroke();
        }
        // 19. Starry Wizard Hat
        else if (traitId.includes("wizard")) {
            ctx.fillStyle = "#6366F1"; ctx.beginPath(); ctx.moveTo(hx, hy-100); ctx.lineTo(hx-65, hy+15); ctx.lineTo(hx+65, hy+15); ctx.fill(); ctx.stroke();
        }
        else {
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(hx, hy, 105, 55, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillRect(hx-108, hy-15, 216, 35); ctx.strokeRect(hx-108, hy-15, 216, 35);
        }
    }

    // 09_HANDHELDS & PETS (15 Unique Handhelds)
    else if (catId === "09_handheld_accessories" && !traitId.includes("none")) {
        ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;

        if (traitId.includes("black_kitty")) {
            const kx = 380, ky = 410;
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(kx, ky, 22, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(kx-18, ky-15); ctx.lineTo(kx-10, ky-30); ctx.lineTo(kx-2, ky-18); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(kx+2, ky-18); ctx.lineTo(kx+10, ky-30); ctx.lineTo(kx+18, ky-15); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(kx-8, ky-4, 4, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(kx+8, ky-4, 4, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("shiba_inu")) {
            const sx = 390, sy = 405;
            ctx.fillStyle = "#D97706"; ctx.beginPath(); ctx.arc(sx, sy, 26, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FEF3C7"; ctx.beginPath(); ctx.arc(sx, sy+6, 16, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#D97706";
            ctx.beginPath(); ctx.moveTo(sx-20, sy-15); ctx.lineTo(sx-12, sy-35); ctx.lineTo(sx, sy-20); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(sx, sy-20); ctx.lineTo(sx+12, sy-35); ctx.lineTo(sx+20, sy-15); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#DC2626"; ctx.fillRect(sx-18, sy+18, 36, 8);
        } else if (traitId.includes("dino")) {
            const dx = 135, dy = 345;
            ctx.fillStyle = "#84CC16"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(dx, dy, 24, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(dx-15, dy+25, 18, 25, 0.2, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.moveTo(dx-20, dy-15); ctx.lineTo(dx-30, dy-10); ctx.lineTo(dx-18, dy-2); ctx.fill();
        } else if (traitId.includes("boba")) {
            const bx = 380, by = 350;
            ctx.fillStyle = "rgba(254, 243, 199, 0.95)";
            ctx.beginPath(); ctx.moveTo(bx-20, by-35); ctx.lineTo(bx+20, by-35); ctx.lineTo(bx+15, by+30); ctx.lineTo(bx-15, by+30); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#84CC16"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(bx, by-50); ctx.lineTo(bx+5, by-33); ctx.stroke();
            ctx.fillStyle = "#111827";
            [[bx-8, by+15], [bx+5, by+18], [bx, by+22]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI*2); ctx.fill(); });
        } else if (traitId.includes("skateboard")) {
            const rx = 385, ry = 350;
            ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.ellipse(rx, ry, 18, 55, 0.2, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#DC2626"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center"; ctx.fillText("S", rx, ry+5);
        } else if (traitId.includes("pup")) {
            const px = 100, py = 415;
            ctx.fillStyle = "#F8FAFC"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(px, py, 20, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(px+8, py-5, 8, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.moveTo(px+10, py); ctx.lineTo(150, 360); ctx.stroke();
        } else if (traitId.includes("peace")) {
            ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(385, 320, 16, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.fillRect(375, 285, 8, 30); ctx.strokeRect(375, 285, 8, 30);
            ctx.fillRect(388, 280, 8, 32); ctx.strokeRect(388, 280, 8, 32);
        } else if (traitId.includes("golden_carrot")) {
            const ax = 385, ay = 330;
            ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#CA8A04"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(ax-35, ay-40); ctx.lineTo(ax+25, ay-40); ctx.lineTo(ax-5, ay+60); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.ellipse(ax-10, ay-50, 18, 8, -Math.PI/4, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("easter_egg")) {
            const ax = 385, ay = 330;
            ctx.fillStyle = "#D97706"; ctx.fillRect(ax-30, ay-10, 50, 40); ctx.strokeRect(ax-30, ay-10, 50, 40);
            ctx.fillStyle = "#F472B6"; ctx.beginPath(); ctx.arc(ax-15, ay-15, 10, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(ax+5, ay-18, 10, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("watch")) {
            const ax = 385, ay = 330;
            ctx.fillStyle = "#F8FAFC"; ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.arc(ax, ay, 26, 0, Math.PI*2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, ay-14); ctx.stroke();
        } else if (traitId.includes("gold_chain")) {
            ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(256, 310, 75, 0.2, Math.PI - 0.2); ctx.stroke();
            ctx.fillStyle = "#EAB308"; ctx.beginPath(); ctx.arc(256, 385, 18, 0, Math.PI*2); ctx.fill();
        } else if (traitId.includes("bow_tie")) {
            ctx.fillStyle = "#EF4444";
            ctx.beginPath(); ctx.moveTo(220, 320); ctx.lineTo(220, 350); ctx.lineTo(256, 335); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(292, 320); ctx.lineTo(292, 350); ctx.lineTo(256, 335); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("controller")) {
            ctx.fillStyle = "#EF4444"; ctx.fillRect(355, 315, 60, 30); ctx.strokeRect(355, 315, 60, 30);
            ctx.fillStyle = "#111827"; ctx.fillRect(365, 325, 12, 12);
        } else if (traitId.includes("lollipop")) {
            const ax = 385, ay = 330;
            ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, ay+50); ctx.stroke();
            ctx.fillStyle = "#EC4899"; ctx.beginPath(); ctx.arc(ax, ay-15, 25, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        } else if (traitId.includes("pizza")) {
            const ax = 385, ay = 330;
            ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.moveTo(ax-30, ay-30); ctx.lineTo(ax+30, ay-30); ctx.lineTo(ax, ay+40); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#E11D48"; ctx.beginPath(); ctx.arc(ax, ay, 6, 0, Math.PI*2); ctx.fill();
        }
    }

    ctx.restore();
}

function updateTraitsInspector() {
    const list = document.getElementById("activeTraitsList");
    if (!list) return;
    list.innerHTML = "";

    LAYER_CATEGORIES.forEach(cat => {
        const item = GLOOBS_LAYERS_DATA[cat.id]?.find(i => i.id === activeTraits[cat.id]);
        const row = document.createElement("div");
        row.className = "trait-item-row";
        row.innerHTML = `<span class="cat-label">${cat.name}:</span> <span class="trait-val">${item ? item.name : 'Default'}</span>`;
        list.appendChild(row);
    });
}

function setupEventListeners() {
    document.getElementById("btnRandomize")?.addEventListener("click", randomizeGloob);
    document.getElementById("btnRabbitGloob")?.addEventListener("click", generateSpecialtyBunBun);
    document.getElementById("btnDownloadGloob")?.addEventListener("click", downloadCurrentGloob);
    document.getElementById("btnGenerateBatch")?.addEventListener("click", generateBatchCollection);

    document.getElementById("btnDownloadZip")?.addEventListener("click", downloadAllLayersZip);
    document.getElementById("btnDownloadZipBatch")?.addEventListener("click", downloadAllLayersZip);
    document.getElementById("btnDownloadFolderZip")?.addEventListener("click", () => downloadCategoryZip(currentTab));

    // Animated Studio Event Listeners
    document.getElementById("animPresetSelect")?.addEventListener("change", (e) => {
        animPreset = e.target.value;
    });

    document.getElementById("animCharacterMotionSelect")?.addEventListener("change", (e) => {
        animCharacterMotion = e.target.value;
    });

    document.getElementById("animSpeedSlider")?.addEventListener("input", (e) => {
        animSpeed = parseFloat(e.target.value);
        const txt = document.getElementById("speedValueText");
        if (txt) txt.innerText = `${animSpeed.toFixed(1)}x`;
    });

    document.getElementById("btnAnimRandomize")?.addEventListener("click", randomizeAnimatedGloob);
    document.getElementById("btnDownloadAnimatedWebM")?.addEventListener("click", () => recordAndDownloadWebM("btnDownloadAnimatedWebM"));
    document.getElementById("btnDownloadAnimatedWebMSidebar")?.addEventListener("click", () => recordAndDownloadWebM("btnDownloadAnimatedWebMSidebar"));
    document.getElementById("btnDownloadAnimatedSnapshot")?.addEventListener("click", downloadAnimatedSnapshot);
    document.getElementById("btnDownloadAnimatedSnapshotSidebar")?.addEventListener("click", downloadAnimatedSnapshot);
    document.getElementById("btnGenerateAnimBatch")?.addEventListener("click", generateAnimatedBatchCollection);
}

function randomizeGloob() {
    LAYER_CATEGORIES.forEach(cat => {
        const items = GLOOBS_LAYERS_DATA[cat.id];
        if (items && items.length > 0) {
            const randItem = items[Math.floor(Math.random() * items.length)];
            activeTraits[cat.id] = randItem.id;
        }
    });

    initTraitsGrid();
    renderMainStage();
}

function generateSpecialtyBunBun() {
    activeTraits["01_background"] = "bg_clean_studio_gray";
    activeTraits["02_aura_back"] = "aura_none";
    activeTraits["03_body_shape"] = "shape_standing_doodle_bunny";
    activeTraits["04_body_color"] = "color_warm_cream_tan";
    activeTraits["05_belly_mark"] = "outfit_purple_hoodie";
    activeTraits["06_mouth"] = "mouth_barcode_grin";
    activeTraits["07_eyes"] = "eyes_eyepatch_chill";
    activeTraits["08_headwear"] = "head_classic_black_beanie";
    activeTraits["09_handheld_accessories"] = "acc_boba_bubble_tea";

    currentTab = "08_headwear";
    initTabs();
    initTraitsGrid();
    renderMainStage();
}

function downloadCurrentGloob() {
    const canvas = document.getElementById("mainStageCanvas");
    const link = document.createElement("a");
    link.download = `BunBun_NFT_${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
}

// 📁 Download a single category's layers as a ZIP
async function downloadCategoryZip(catId) {
    if (typeof JSZip === "undefined") {
        alert("JSZip library is loading, please try again in a second!");
        return;
    }

    const cat = LAYER_CATEGORIES.find(c => c.id === catId);
    if (!cat) return;

    const items = GLOOBS_LAYERS_DATA[catId] || [];
    if (items.length === 0) return;

    const btn = document.getElementById("btnDownloadFolderZip");
    if (btn) { btn.disabled = true; btn.innerText = "⏳ Rendering..."; }

    const zip = new JSZip();
    const savedTraits = Object.assign({}, activeTraits);

    for (let i = 0; i < items.length; i++) {
        const item = items[i];

        // Temporarily override activeTraits so body layers render their own variant
        if (catId === "04_body_color") {
            activeTraits["04_body_color"] = item.id;
            activeTraits["03_body_shape"] = savedTraits["03_body_shape"] || "shape_standing_doodle_bunny";
        } else if (catId === "03_body_shape") {
            activeTraits["03_body_shape"] = item.id;
            activeTraits["04_body_color"] = savedTraits["04_body_color"] || "color_warm_cream_tan";
        }

        const canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext("2d");
        renderLayerOnCanvas(ctx, 512, 512, catId, item.id);

        // Restore immediately after rendering
        activeTraits["03_body_shape"] = savedTraits["03_body_shape"];
        activeTraits["04_body_color"] = savedTraits["04_body_color"];

        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
        zip.file(`${item.id}.png`, blob);

        if (btn) btn.innerText = `⏳ Packing (${i + 1}/${items.length})...`;
    }

    // Restore full state
    Object.assign(activeTraits, savedTraits);

    const zipBlob = await zip.generateAsync({ type: "blob" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(zipBlob);
    link.download = `${catId}_layers.zip`;
    link.click();

    if (btn) { btn.disabled = false; btn.innerText = "📁 Download Folder ZIP"; }
}

// 📦 Download All 200 Trait Layers PNG Files packed into a ZIP Archive
async function downloadAllLayersZip() {
    if (typeof JSZip === "undefined") {
        alert("JSZip library is loading, please try again in a second!");
        return;
    }

    const btn1 = document.getElementById("btnDownloadZip");
    const btn2 = document.getElementById("btnDownloadZipBatch");
    const updateBtnText = (txt) => {
        if (btn1) btn1.innerText = txt;
        if (btn2) btn2.innerText = txt;
    };

    updateBtnText("⏳ Rendering 200 Layers...");

    const zip = new JSZip();
    let count = 0;

    // Save the original active traits so we can restore after export
    const savedTraits = Object.assign({}, activeTraits);

    for (const cat of LAYER_CATEGORIES) {
        const folder = zip.folder(cat.id);
        const items = GLOOBS_LAYERS_DATA[cat.id] || [];

        for (const item of items) {
            const canvas = document.createElement("canvas");
            canvas.width = 512;
            canvas.height = 512;
            const ctx = canvas.getContext("2d");

            // Override activeTraits so body_color & body_shape render their own variant,
            // not whatever the user currently has selected in the UI.
            if (cat.id === "04_body_color") {
                activeTraits["04_body_color"] = item.id;
                // Use a neutral default shape so the colour is clearly visible
                activeTraits["03_body_shape"] = savedTraits["03_body_shape"] || "shape_standing_doodle_bunny";
            } else if (cat.id === "03_body_shape") {
                activeTraits["03_body_shape"] = item.id;
                // Keep the currently selected colour so the shape is filled properly
                activeTraits["04_body_color"] = savedTraits["04_body_color"] || "color_warm_cream_tan";
            }

            renderLayerOnCanvas(ctx, 512, 512, cat.id, item.id);

            // Restore for next iteration
            activeTraits["03_body_shape"] = savedTraits["03_body_shape"];
            activeTraits["04_body_color"] = savedTraits["04_body_color"];

            const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
            folder.file(`${item.id}.png`, blob);

            count++;
            updateBtnText(`⏳ Packing (${count}/200)...`);
        }
    }

    updateBtnText("📦 Creating ZIP File...");
    const zipBlob = await zip.generateAsync({ type: "blob" });

    // Fully restore the UI state after export
    Object.assign(activeTraits, savedTraits);
    renderMainStage();

    const link = document.createElement("a");
    link.href = URL.createObjectURL(zipBlob);
    link.download = "The_Gloobs_200_NFT_Layers.zip";
    link.click();

    updateBtnText("📦 Download All 200 Layers (ZIP)");
}

function generateBatchCollection() {
    const countInput = document.getElementById("batchCount");
    const count = parseInt(countInput ? countInput.value : 10) || 10;
    const gallery = document.getElementById("collectionGallery");
    if (!gallery) return;

    gallery.innerHTML = "";
    generatedCollection = [];

    for (let i = 1; i <= count; i++) {
        const tokenTraits = {};
        const metadataAttributes = [];

        LAYER_CATEGORIES.forEach(cat => {
            const items = GLOOBS_LAYERS_DATA[cat.id];
            const randItem = items[Math.floor(Math.random() * items.length)];
            tokenTraits[cat.id] = randItem.id;
            metadataAttributes.push({
                trait_type: cat.name,
                value: randItem.name
            });
        });

        const itemCanvas = document.createElement("canvas");
        itemCanvas.width = 256;
        itemCanvas.height = 256;
        const ctx = itemCanvas.getContext("2d");

        LAYER_CATEGORIES.forEach(cat => {
            renderLayerOnCanvas(ctx, 256, 256, cat.id, tokenTraits[cat.id]);
        });

        const dataUrl = itemCanvas.toDataURL("image/png");

        const tokenMetadata = {
            name: `Bun-Bun #${i}`,
            description: `A Doodled Streetwear Bunny NFT generated from 200 custom trait layers.`,
            image: `ipfs://QmBunBunCollection/images/${i}.png`,
            attributes: metadataAttributes
        };

        generatedCollection.push({ id: i, image: dataUrl, metadata: tokenMetadata });

        const itemCard = document.createElement("div");
        itemCard.className = "nft-card";
        itemCard.innerHTML = `
            <img src="${dataUrl}" alt="Bun-Bun #${i}" />
            <div class="nft-info">
                <h4>Bun-Bun #${i}</h4>
                <button onclick="downloadSingleNft(${i})">Download</button>
            </div>
        `;
        gallery.appendChild(itemCard);
    }
}

function downloadSingleNft(index) {
    const item = generatedCollection.find(n => n.id === index);
    if (item) {
        const link = document.createElement("a");
        link.download = `BunBun_${index}.png`;
        link.href = item.image;
        link.click();
    }
}

/* ==========================================================================
   ANIMATED GLOOBS ENGINE & MOTION CANVAS RENDERING
   ========================================================================== */

let animActiveTraits = {
    "01_background": "bg_cyber_grad",
    "02_aura_back": "aura_sparkle_doodles",
    "03_body_shape": "shape_standing_doodle_bunny",
    "04_body_color": "color_warm_cream_tan",
    "05_belly_mark": "outfit_techwear_jacket",
    "06_mouth": "mouth_barcode_grin",
    "07_eyes": "eyes_eyepatch_chill",
    "08_headwear": "head_classic_black_beanie",
    "09_handheld_accessories": "acc_boba_bubble_tea"
};

let animCurrentTab = "05_belly_mark";
let animPreset = "sparkles";
let animCharacterMotion = "float";
let animSpeed = 1.0;
let animTime = 0;
let animFrameId = null;

// Dynamic Particles & FX State
let animSparkles = Array.from({ length: 25 }, () => ({
    x: Math.random() * 512,
    y: Math.random() * 512,
    size: Math.random() * 6 + 2,
    speed: Math.random() * 1.5 + 0.5,
    alpha: Math.random(),
    pulseSpeed: Math.random() * 0.05 + 0.02
}));

let animCarrots = Array.from({ length: 12 }, () => ({
    x: Math.random() * 512,
    y: Math.random() * 512,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.04,
    speed: Math.random() * 1.2 + 0.4,
    size: Math.random() * 14 + 12
}));

let animBubbles = Array.from({ length: 20 }, () => ({
    x: Math.random() * 512,
    y: Math.random() * 512,
    radius: Math.random() * 12 + 6,
    speed: Math.random() * 1.5 + 0.5,
    wobble: Math.random() * Math.PI * 2
}));

let animFlames = Array.from({ length: 30 }, () => ({
    x: 256 + (Math.random() - 0.5) * 220,
    y: 380 + Math.random() * 60,
    radius: Math.random() * 18 + 8,
    vy: Math.random() * 2 + 1,
    alpha: 1
}));

let animMatrixDrops = Array.from({ length: 24 }, (_, i) => ({
    x: i * 22,
    y: Math.random() * 512,
    speed: Math.random() * 4 + 2,
    chars: "01GLOOBSBUNNY10"
}));

function initStudioModeNavigation() {
    const btnStatic = document.getElementById("tabStaticMode");
    const btnAnimated = document.getElementById("tabAnimatedMode");
    const viewStatic = document.getElementById("staticStudioView");
    const viewAnimated = document.getElementById("animatedStudioView");

    if (btnStatic && btnAnimated && viewStatic && viewAnimated) {
        btnStatic.addEventListener("click", () => {
            btnStatic.classList.add("active");
            btnAnimated.classList.remove("active");
            viewStatic.style.display = "block";
            viewAnimated.style.display = "none";
        });

        btnAnimated.addEventListener("click", () => {
            btnAnimated.classList.add("active");
            btnStatic.classList.remove("active");
            viewAnimated.style.display = "block";
            viewStatic.style.display = "none";
            
            // Ensure animated stage starts running
            if (!animFrameId) {
                startAnimatedLoop();
            }
        });
    }
}

function initAnimatedTabs() {
    const tabsNav = document.getElementById("animatedCategoryTabs");
    if (!tabsNav) return;
    tabsNav.innerHTML = "";

    LAYER_CATEGORIES.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = `tab-btn ${cat.id === animCurrentTab ? 'active' : ''}`;
        btn.innerHTML = `<span>${cat.name}</span> <span class="badge">${cat.count}</span>`;
        btn.addEventListener("click", () => {
            animCurrentTab = cat.id;
            document.querySelectorAll("#animatedCategoryTabs .tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            initAnimatedTraitsGrid();
        });
        tabsNav.appendChild(btn);
    });
}

function initAnimatedTraitsGrid() {
    const grid = document.getElementById("animatedTraitsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const items = GLOOBS_LAYERS_DATA[animCurrentTab] || [];
    items.forEach(item => {
        const card = document.createElement("div");
        const isSelected = animActiveTraits[animCurrentTab] === item.id;
        card.className = `trait-card ${isSelected ? 'selected' : ''}`;

        const cvs = document.createElement("canvas");
        cvs.width = 128;
        cvs.height = 128;
        renderSingleLayerPreview(cvs, animCurrentTab, item.id);

        card.appendChild(cvs);
        const label = document.createElement("span");
        label.className = "trait-title";
        label.innerText = item.name;
        card.appendChild(label);

        card.addEventListener("click", () => {
            animActiveTraits[animCurrentTab] = item.id;

            // Automatically sync Motion FX preset if selecting an Aura trait
            if (animCurrentTab === "02_aura_back") {
                if (item.id.includes("sparkle")) animPreset = "sparkles";
                else if (item.id.includes("carrot") || item.id.includes("egg")) animPreset = "carrots";
                else if (item.id.includes("bubble")) animPreset = "bubbles";
                else if (item.id.includes("ring") || item.id.includes("halo")) animPreset = "neon_pulse";
                else if (item.id.includes("flame")) animPreset = "flames";
                else if (item.id.includes("poison") || item.id.includes("slime") || item.id.includes("ghost")) animPreset = "matrix";

                const sel = document.getElementById("animPresetSelect");
                if (sel) sel.value = animPreset;
            } else if (animCurrentTab === "03_body_shape") {
                animCharacterMotion = "auto";
                const mSel = document.getElementById("animCharacterMotionSelect");
                if (mSel) mSel.value = "auto";
            }

            document.querySelectorAll("#animatedTraitsGrid .trait-card").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            updateAnimatedActiveTraitsList();
        });

        grid.appendChild(card);
    });
}

// 🐰 Master Shape-Specific Custom Animation Physics Engine
function getShapeAnimation(shapeId, time) {
    let offsetY = 0;
    let offsetX = 0;
    let scaleX = 1;
    let scaleY = 1;
    let rotAngle = 0;

    const s = shapeId || "shape_standing_doodle_bunny";

    // 1. Bunny Shapes: Hop & Ear Wiggle
    if (s === "shape_standing_doodle_bunny" || s === "shape_chubby_bun") {
        offsetY = -Math.abs(Math.sin(time * 3.5)) * 14;
        scaleY = 1 + Math.sin(time * 3.5) * 0.05;
        scaleX = 1 - Math.sin(time * 3.5) * 0.04;
        rotAngle = Math.sin(time * 3.5) * 0.04;
    }
    // 2. Chubby / Squish Blobs: Jelly Squish & Stretch
    else if (["shape_classic_chubby", "shape_pudding_blob", "shape_squish_gloob", "shape_chunky_blob", "shape_bean_gloob", "shape_egg_blob"].includes(s)) {
        scaleY = 1 + Math.sin(time * 3.2) * 0.10;
        scaleX = 1 - Math.sin(time * 3.2) * 0.08;
        offsetY = Math.sin(time * 3.2) * 5;
    }
    // 3. Drippy & Liquid Slimes: Melt & Liquid Wave Flow
    else if (["shape_tall_drippy", "shape_melted_puddle", "shape_dripping_blob", "shape_liquid_flow", "shape_swirl_slime"].includes(s)) {
        offsetY = Math.sin(time * 1.8) * 7;
        rotAngle = Math.sin(time * 2.5) * 0.09;
        scaleY = 1 + Math.sin(time * 2) * 0.06;
        scaleX = 1 + Math.cos(time * 2) * 0.05;
    }
    // 4. Ghost / Jellyfish / Flying Shapes: Floating Hover & Drift
    else if (["shape_floating_jellyfish", "shape_ghostly_blob", "shape_cloud_slime", "shape_blob_wings"].includes(s)) {
        offsetY = Math.sin(time * 1.5) * 16;
        offsetX = Math.cos(time * 1.2) * 9;
        rotAngle = Math.sin(time * 1.5) * 0.05;
    }
    // 5. Monster / Spiked Slimes: Stomp & Tremble Shake
    else if (["shape_spiked_slime", "shape_monster_blob", "shape_horned_blob", "shape_pumpkin_gloob"].includes(s)) {
        offsetY = -Math.abs(Math.sin(time * 4.5)) * 8;
        scaleX = 1 + Math.sin(time * 6) * 0.04;
        rotAngle = Math.sin(time * 12) * 0.025;
    }
    // 6. Tentacle / Tailed / Arm Blobs: Tentacle Wave Sway
    else if (["shape_tentacle_bottom", "shape_blob_tail", "shape_blob_arms", "shape_starfish_blob", "shape_sprout_blob"].includes(s)) {
        rotAngle = Math.sin(time * 2.8) * 0.09;
        offsetY = Math.sin(time * 2) * 8;
        scaleX = 1 + Math.sin(time * 2.8) * 0.03;
    }
    // 7. Cube / Pyramid / Stacked Shapes: Robotic Step Hover
    else {
        offsetY = Math.sin(time * 2) * 9;
        scaleY = 1 + Math.sin(time * 2) * 0.03;
    }

    return { offsetY, offsetX, scaleX, scaleY, rotAngle };
}

function startAnimatedLoop() {
    const canvas = document.getElementById("animatedStageCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function renderFrame() {
        animTime += 0.03 * animSpeed;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 1. Render Background layer
        const bgCat = "01_background";
        const bgId = animActiveTraits[bgCat] || "bg_cyber_grad";
        renderLayerOnCanvas(ctx, 512, 512, bgCat, bgId);

        // 2. Render Motion Particle FX Overlay
        renderParticleFX(ctx, 512, 512);

        // 3. Render Animated Character Stage with Shape-Customized Transforms
        ctx.save();

        let offsetY = 0;
        let offsetX = 0;
        let scaleX = 1;
        let scaleY = 1;
        let rotAngle = 0;

        const currentShape = animActiveTraits["03_body_shape"] || "shape_standing_doodle_bunny";
        const shapeAnim = getShapeAnimation(currentShape, animTime);

        if (!animCharacterMotion || animCharacterMotion === "auto") {
            // Apply shape's native custom animation
            offsetY = shapeAnim.offsetY;
            offsetX = shapeAnim.offsetX;
            scaleX = shapeAnim.scaleX;
            scaleY = shapeAnim.scaleY;
            rotAngle = shapeAnim.rotAngle;
        } else if (animCharacterMotion === "float") {
            offsetY = Math.sin(animTime * 2.2) * 14;
        } else if (animCharacterMotion === "pulse") {
            scaleX = scaleY = 1 + Math.sin(animTime * 3) * 0.04;
        } else if (animCharacterMotion === "wiggle") {
            rotAngle = Math.sin(animTime * 4) * 0.06;
        }

        ctx.translate(256 + offsetX, 256 + offsetY);
        ctx.scale(scaleX, scaleY);
        ctx.rotate(rotAngle);
        ctx.translate(-256, -256);

        // Render Character Layers in z-index order (skipping 01_background)
        LAYER_CATEGORIES.forEach(cat => {
            if (cat.id !== "01_background") {
                const traitId = animActiveTraits[cat.id];
                if (traitId) {
                    // Natural eye blink physics: close eyes for 150ms every 3 seconds
                    const blinkCycle = animTime % 3.0;
                    if (cat.id === "07_eyes" && blinkCycle > 2.85) {
                        ctx.fillStyle = "#1E293B";
                        ctx.lineWidth = 4; ctx.strokeStyle = "#000";
                        ctx.beginPath(); ctx.ellipse(225, 235, 14, 2, 0, 0, Math.PI * 2); ctx.stroke();
                        ctx.beginPath(); ctx.ellipse(287, 235, 14, 2, 0, 0, Math.PI * 2); ctx.stroke();
                    } else {
                        renderLayerOnCanvas(ctx, 512, 512, cat.id, traitId);
                    }
                }
            }
        });

        ctx.restore();

        updateAnimatedActiveTraitsList();
        animFrameId = requestAnimationFrame(renderFrame);
    }

    if (animFrameId) cancelAnimationFrame(animFrameId);
    animFrameId = requestAnimationFrame(renderFrame);
}

// Motion Particle Systems Canvas Renderer
function renderParticleFX(ctx, w, h) {
    ctx.save();

    if (animPreset === "sparkles") {
        animSparkles.forEach(p => {
            p.y -= p.speed * animSpeed;
            if (p.y < 0) p.y = h;
            p.alpha += p.pulseSpeed;
            const currentAlpha = Math.abs(Math.sin(p.alpha));

            ctx.fillStyle = `rgba(253, 224, 71, ${currentAlpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            // Starburst cross line
            ctx.strokeStyle = `rgba(255, 255, 255, ${currentAlpha * 0.8})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(p.x - p.size * 1.5, p.y); ctx.lineTo(p.x + p.size * 1.5, p.y);
            ctx.moveTo(p.x, p.y - p.size * 1.5); ctx.lineTo(p.x, p.y + p.size * 1.5);
            ctx.stroke();
        });
    } else if (animPreset === "carrots") {
        animCarrots.forEach(c => {
            c.y -= c.speed * animSpeed;
            c.rot += c.rotSpeed * animSpeed;
            if (c.y < -20) c.y = h + 20;

            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rot);
            ctx.font = `${c.size}px sans-serif`;
            ctx.fillText("🥕", -c.size / 2, c.size / 2);
            ctx.restore();
        });
    } else if (animPreset === "bubbles") {
        animBubbles.forEach(b => {
            b.y -= b.speed * animSpeed;
            b.wobble += 0.05 * animSpeed;
            const xOffset = Math.sin(b.wobble) * 15;
            if (b.y < -20) b.y = h + 20;

            ctx.fillStyle = "rgba(147, 197, 253, 0.25)";
            ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(b.x + xOffset, b.y, b.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        });
    } else if (animPreset === "neon_pulse") {
        const radius = 180 + Math.sin(animTime * 2.5) * 20;
        ctx.strokeStyle = `rgba(236, 72, 153, ${0.5 + Math.sin(animTime * 3) * 0.3})`;
        ctx.lineWidth = 6;
        ctx.shadowColor = "#EC4899";
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(256, 260, radius, 0, Math.PI * 2);
        ctx.stroke();
    } else if (animPreset === "matrix") {
        ctx.fillStyle = "#10B981";
        ctx.font = "14px monospace";
        animMatrixDrops.forEach(d => {
            d.y += d.speed * animSpeed;
            if (d.y > h) d.y = 0;
            const char = d.chars[Math.floor(Math.random() * d.chars.length)];
            ctx.fillText(char, d.x, d.y);
        });
    } else if (animPreset === "rainbow") {
        const hue = (animTime * 60) % 360;
        ctx.fillStyle = `hsla(${hue}, 100%, 50%, 0.12)`;
        ctx.fillRect(0, 0, w, h);
    } else if (animPreset === "flames") {
        animFlames.forEach(f => {
            f.y -= f.vy * animSpeed;
            f.alpha -= 0.015 * animSpeed;
            if (f.alpha <= 0) {
                f.y = 380 + Math.random() * 60;
                f.x = 256 + (Math.random() - 0.5) * 220;
                f.alpha = 1;
            }
            ctx.fillStyle = `rgba(249, 115, 22, ${f.alpha * 0.5})`;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    ctx.restore();
}

function updateAnimatedActiveTraitsList() {
    const list = document.getElementById("animatedActiveTraitsList");
    if (!list) return;
    list.innerHTML = "";

    LAYER_CATEGORIES.forEach(cat => {
        const item = GLOOBS_LAYERS_DATA[cat.id]?.find(i => i.id === animActiveTraits[cat.id]);
        const row = document.createElement("div");
        row.className = "trait-item-row";
        row.innerHTML = `<span class="cat-label">${cat.name}:</span> <span class="trait-val">${item ? item.name : 'Default'}</span>`;
        list.appendChild(row);
    });
}

function randomizeAnimatedGloob() {
    LAYER_CATEGORIES.forEach(cat => {
        const items = GLOOBS_LAYERS_DATA[cat.id];
        if (items && items.length > 0) {
            const randItem = items[Math.floor(Math.random() * items.length)];
            animActiveTraits[cat.id] = randItem.id;
        }
    });

    const presets = ["sparkles", "carrots", "bubbles", "neon_pulse", "matrix", "rainbow", "flames"];
    const motions = ["float", "pulse", "wiggle", "none"];

    animPreset = presets[Math.floor(Math.random() * presets.length)];
    animCharacterMotion = motions[Math.floor(Math.random() * motions.length)];

    const pSel = document.getElementById("animPresetSelect");
    if (pSel) pSel.value = animPreset;

    const mSel = document.getElementById("animCharacterMotionSelect");
    if (mSel) mSel.value = animCharacterMotion;

    initAnimatedTraitsGrid();
}

// 🎬 Record Live Canvas Stream & Download WebM Video
async function recordAndDownloadWebM(buttonId) {
    const canvas = document.getElementById("animatedStageCanvas");
    if (!canvas) return;

    const btn = document.getElementById(buttonId);
    const origText = btn ? btn.innerText : "";

    if (btn) {
        btn.disabled = true;
        btn.innerText = "⏳ Recording 3s Video...";
    }

    try {
        const stream = canvas.captureStream(30); // 30 FPS stream
        let options = { mimeType: 'video/webm;codecs=vp9' };
        if (!MediaRecorder.isTypeSupported(options.mimeType)) {
            options = { mimeType: 'video/webm' };
        }

        const mediaRecorder = new MediaRecorder(stream, options);
        const chunks = [];

        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                chunks.push(e.data);
            }
        };

        mediaRecorder.onstop = () => {
            const blob = new Blob(chunks, { type: 'video/webm' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `BunBun_Animated_${Date.now()}.webm`;
            link.click();

            if (btn) {
                btn.disabled = false;
                btn.innerText = "✅ Download Started!";
                setTimeout(() => { btn.innerText = origText; }, 2000);
            }
        };

        mediaRecorder.start();

        // Record for 3.2 seconds (perfect loop)
        setTimeout(() => {
            mediaRecorder.stop();
        }, 3200);

    } catch (err) {
        console.error("WebM recording error:", err);
        alert("Video recording fallback: Downloading PNG snapshot instead!");
        downloadAnimatedSnapshot();
        if (btn) {
            btn.disabled = false;
            btn.innerText = origText;
        }
    }
}

// 📸 Download Single Animated Canvas Frame Snapshot
function downloadAnimatedSnapshot() {
    const canvas = document.getElementById("animatedStageCanvas");
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `BunBun_Animated_Snapshot_${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
}

// 🎬 Generate Collection of Live Animated Gloobs with Unique Motion & Particle FX
function generateAnimatedBatchCollection() {
    const countInput = document.getElementById("animBatchCount");
    const count = parseInt(countInput ? countInput.value : 6) || 6;
    const gallery = document.getElementById("animCollectionGallery");
    if (!gallery) return;

    gallery.innerHTML = "";

    const motionTypes = ["float", "pulse", "wiggle", "bounce", "sway"];
    const fxPresets = ["sparkles", "carrots", "bubbles", "neon_pulse", "matrix", "rainbow", "flames"];
    const presetLabels = {
        sparkles: "✨ Sparkles",
        carrots: "🥕 Carrots",
        bubbles: "🫧 Bubbles",
        neon_pulse: "⚡ Neon Pulse",
        matrix: "🌧 Matrix Code",
        rainbow: "🌈 Rainbow Glow",
        flames: "🔥 Fiery Flames"
    };

    for (let i = 1; i <= count; i++) {
        const tokenTraits = {};
        LAYER_CATEGORIES.forEach(cat => {
            const items = GLOOBS_LAYERS_DATA[cat.id];
            tokenTraits[cat.id] = items[Math.floor(Math.random() * items.length)].id;
        });

        // Pick distinct motion FX, preset, and speed for THIS specific NFT
        const itemMotion = motionTypes[(i - 1) % motionTypes.length];
        const itemFx = fxPresets[(i - 1) % fxPresets.length];
        const itemSpeed = 0.7 + Math.random() * 0.9; // Unique speed

        // Create isolated local particle system state for this mini canvas
        const localSparkles = Array.from({ length: 12 }, () => ({
            x: Math.random() * 256, y: Math.random() * 256,
            size: Math.random() * 4 + 2, speed: Math.random() * 1.2 + 0.4, alpha: Math.random()
        }));
        const localCarrots = Array.from({ length: 6 }, () => ({
            x: Math.random() * 256, y: Math.random() * 256,
            rot: Math.random() * Math.PI * 2, rotSpeed: (Math.random() - 0.5) * 0.05, speed: Math.random() * 1 + 0.3
        }));
        const localBubbles = Array.from({ length: 8 }, () => ({
            x: Math.random() * 256, y: Math.random() * 256,
            radius: Math.random() * 6 + 4, speed: Math.random() * 1 + 0.4, wobble: Math.random() * Math.PI
        }));
        const localFlames = Array.from({ length: 12 }, () => ({
            x: 128 + (Math.random() - 0.5) * 110, y: 190 + Math.random() * 30,
            radius: Math.random() * 10 + 4, vy: Math.random() * 1.5 + 0.8, alpha: 1
        }));
        const localMatrixDrops = Array.from({ length: 12 }, (_, idx) => ({
            x: idx * 22, y: Math.random() * 256, speed: Math.random() * 3 + 1.5
        }));

        const card = document.createElement("div");
        card.className = "nft-card";

        const cvs = document.createElement("canvas");
        cvs.width = 256;
        cvs.height = 256;
        card.appendChild(cvs);

        const info = document.createElement("div");
        info.className = "nft-info";
        info.innerHTML = `
            <div>
                <h4>Animated #${i}</h4>
                <span style="font-size:0.7rem; color: var(--accent-pink); font-weight:700;">${presetLabels[itemFx]} • ${itemMotion.toUpperCase()}</span>
            </div>
            <button id="btnDlAnimBatch_${i}">🎬 Download WebM</button>
        `;
        card.appendChild(info);
        gallery.appendChild(card);

        // Run independent mini animation loop for card canvas with unique motion & FX
        const ctx = cvs.getContext("2d");
        let localTime = Math.random() * 10;

        function renderCardFrame() {
            localTime += 0.03 * itemSpeed;
            ctx.clearRect(0, 0, 256, 256);

            // 1. Render Background
            renderLayerOnCanvas(ctx, 256, 256, "01_background", tokenTraits["01_background"]);

            // 2. Render Unique Local Particle FX
            ctx.save();
            if (itemFx === "sparkles") {
                localSparkles.forEach(p => {
                    p.y -= p.speed * itemSpeed;
                    if (p.y < 0) p.y = 256;
                    p.alpha += 0.04;
                    ctx.fillStyle = `rgba(253, 224, 71, ${Math.abs(Math.sin(p.alpha))})`;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
                });
            } else if (itemFx === "carrots") {
                localCarrots.forEach(c => {
                    c.y -= c.speed * itemSpeed; c.rot += c.rotSpeed;
                    if (c.y < -15) c.y = 270;
                    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
                    ctx.font = "14px sans-serif"; ctx.fillText("🥕", -7, 7); ctx.restore();
                });
            } else if (itemFx === "bubbles") {
                localBubbles.forEach(b => {
                    b.y -= b.speed * itemSpeed; b.wobble += 0.05;
                    if (b.y < -10) b.y = 266;
                    ctx.fillStyle = "rgba(147, 197, 253, 0.3)"; ctx.strokeStyle = "#FFF"; ctx.lineWidth = 1;
                    ctx.beginPath(); ctx.arc(b.x + Math.sin(b.wobble) * 8, b.y, b.radius, 0, Math.PI * 2);
                    ctx.fill(); ctx.stroke();
                });
            } else if (itemFx === "neon_pulse") {
                const rad = 85 + Math.sin(localTime * 2.5) * 12;
                ctx.strokeStyle = `rgba(236, 72, 153, ${0.6 + Math.sin(localTime * 3) * 0.3})`;
                ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(128, 130, rad, 0, Math.PI * 2); ctx.stroke();
            } else if (itemFx === "matrix") {
                ctx.fillStyle = "#10B981"; ctx.font = "11px monospace";
                localMatrixDrops.forEach(d => {
                    d.y += d.speed * itemSpeed; if (d.y > 256) d.y = 0;
                    ctx.fillText("01GLOOBS"[Math.floor(Math.random() * 8)], d.x, d.y);
                });
            } else if (itemFx === "rainbow") {
                const hue = (localTime * 50) % 360;
                ctx.fillStyle = `hsla(${hue}, 100%, 50%, 0.15)`; ctx.fillRect(0, 0, 256, 256);
            } else if (itemFx === "flames") {
                localFlames.forEach(f => {
                    f.y -= f.vy * itemSpeed; f.alpha -= 0.02;
                    if (f.alpha <= 0) { f.y = 190 + Math.random() * 30; f.x = 128 + (Math.random() - 0.5) * 110; f.alpha = 1; }
                    ctx.fillStyle = `rgba(249, 115, 22, ${f.alpha * 0.5})`;
                    ctx.beginPath(); ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2); ctx.fill();
                });
            }
            ctx.restore();

            // 3. Render Distinct Motion Transforms tailored to this NFT's unique base shape!
            ctx.save();
            const shapeAnim = getShapeAnimation(tokenTraits["03_body_shape"], localTime);

            let offsetY = shapeAnim.offsetY * 0.6;
            let offsetX = shapeAnim.offsetX * 0.6;
            let scaleX = shapeAnim.scaleX;
            let scaleY = shapeAnim.scaleY;
            let rotAngle = shapeAnim.rotAngle;

            ctx.translate(128 + offsetX, 128 + offsetY);
            ctx.scale(0.5 * scaleX, 0.5 * scaleY);
            ctx.rotate(rotAngle);
            ctx.translate(-256, -256);

            LAYER_CATEGORIES.forEach(cat => {
                if (cat.id !== "01_background") {
                    renderLayerOnCanvas(ctx, 512, 512, cat.id, tokenTraits[cat.id]);
                }
            });
            ctx.restore();

            requestAnimationFrame(renderCardFrame);
        }
        requestAnimationFrame(renderCardFrame);

        // Wire up 1-click WebM video download for each unique animated card
        setTimeout(() => {
            const btn = document.getElementById(`btnDlAnimBatch_${i}`);
            btn?.addEventListener("click", () => {
                const stream = cvs.captureStream(30);
                let mime = 'video/webm;codecs=vp9';
                if (!MediaRecorder.isTypeSupported(mime)) mime = 'video/webm';
                const rec = new MediaRecorder(stream, { mimeType: mime });
                const chunks = [];
                btn.innerText = "⏳ Recording...";
                rec.ondataavailable = e => chunks.push(e.data);
                rec.onstop = () => {
                    const blob = new Blob(chunks, { type: 'video/webm' });
                    const link = document.createElement('a');
                    link.href = URL.createObjectURL(blob);
                    link.download = `BunBun_Animated_${i}_${itemFx}.webm`;
                    link.click();
                    btn.innerText = "🎬 Download WebM";
                };
                rec.start();
                setTimeout(() => rec.stop(), 3000);
            });
        }, 100);
    }
}


