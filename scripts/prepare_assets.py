#!/usr/bin/env python3
"""从 goke-product-studio 提取品牌资产、全量双语产品数据与高速网页预览图到 goke-official-website。"""
from __future__ import annotations
import json
import os
import shutil
from pathlib import Path

STUDIO = Path("/Users/sylvawang/Blueway/goke-product-studio")
TARGET = Path("/Users/sylvawang/Blueway/goke-official-website")

PUB_BRAND = TARGET / "public/media/brand"
PUB_PRODUCTS = TARGET / "public/media/products"
PUB_DOWNLOADS = TARGET / "public/downloads"
SRC_DATA = TARGET / "src/data"

for d in [PUB_BRAND, PUB_PRODUCTS, PUB_DOWNLOADS, SRC_DATA]:
    d.mkdir(parents=True, exist_ok=True)

# 1. 复制品牌 Logo 与官方画册 PDF
for fn in ["logo_en_clean.png", "logo_en_dark.png", "logo_cn_clean.png", "logo_cn_dark.png"]:
    src = STUDIO / "assets/brand" / fn
    if src.exists():
        shutil.copy2(src, PUB_BRAND / fn)

pdf_src = STUDIO / "assets/brand/GOKE_Farm_Integrated_Solutions.pdf"
if pdf_src.exists():
    shutil.copy2(pdf_src, PUB_DOWNLOADS / "GOKE-Farm-Integrated-Solutions.pdf")

# 2. 读取源数据
catalog = json.loads((STUDIO / "data/bilingual_catalog.json").read_text(encoding="utf-8"))
assets_list = json.loads((STUDIO / "data/asset_manifest.json").read_text(encoding="utf-8"))
ai_studio = json.loads((STUDIO / "data/ai_studio_manifest.json").read_text(encoding="utf-8"))
brand_info = json.loads((STUDIO / "data/brand_info.json").read_text(encoding="utf-8"))

# URL -> asset record 映射
url_map = {}
for rec in assets_list:
    for key in ("origUrl", "fallbackUrl", "usedUrl"):
        u = rec.get(key)
        if u:
            url_map[u] = rec

copied = set()

def copy_web_asset(rel_path: str, out_name: str | None = None) -> str | None:
    if not rel_path:
        return None
    src = STUDIO / rel_path
    if not src.exists():
        return None
    fname = out_name or src.name
    dst = PUB_PRODUCTS / fname
    if fname not in copied:
        shutil.copy2(src, dst)
        copied.add(fname)
    return f"./media/products/{fname}"

# 旗舰技术参数补强（仅来自已采集官方真实公开信息，绝不杜撰）
FLAGSHIP_ENRICH = {
    "goke-9ztl-pushing-robot": {
        "modelCode": "GOKE 9ZTL",
        "metricsEn": [
            {"value": "48V / 105Ah", "label": "LiFePO4 Battery"},
            {"value": "RTK + 3D LiDAR", "label": "Sensor Fusion"},
            {"value": "8-Ch Ultrasonic", "label": "Obstacle Sensing"},
            {"value": "24/7 Auto", "label": "Self-Charging Duty"},
        ],
        "metricsCn": [
            {"value": "48V / 105Ah", "label": "磷酸铁锂电池"},
            {"value": "RTK + 3D 雷达", "label": "融合无人导航"},
            {"value": "8 路超声波", "label": "多维智能避障"},
            {"value": "24h 自动回充", "label": "全天候巡航作业"},
        ],
        "tablesEn": [
            {
                "caption": "GOKE 9ZTL Published Core Specifications",
                "headers": ["Subsystem", "Published Technical Configuration"],
                "rows": [
                    ["Powertrain", "48V / 105Ah Lithium Iron Phosphate (LiFePO4) battery pack with automatic docking & self-charging"],
                    ["Autonomous Navigation", "RTK-GNSS + 3D LiDAR + 8-channel ultrasonic sensor fusion; autonomous mapping & speed regulation"],
                    ["Chassis Architecture", "Intelligent wire-controlled chassis (VCU + electric drive unit + electric lifting & steering system)"],
                    ["Working Attachment", "Patented heavy-duty feed pushing & remixing blade assembly"],
                    ["Operation & Fleet Control", "One-touch scheduled cruise via tablet / smartphone; compatible with GOKE Agricultural IoT platform"],
                ],
            }
        ],
        "tablesCn": [
            {
                "caption": "GOKE 9ZTL 公开核心技术配置",
                "headers": ["核心系统", "公开技术规格说明"],
                "rows": [
                    ["动力电池系统", "48V / 105Ah 磷酸铁锂电池组，支持自动回充保持 24 小时作业"],
                    ["融合无人导航", "RTK + 3D 激光雷达 + 8 路超声波传感器，自主建图、自适应调速与行人避障"],
                    ["线控底盘总成", "VCU 整车控制 + 驱动单元 + 电控升降与精准转向系统"],
                    ["工作执行总成", "专利重载推料铲组件，同步实现推料与二次搅拌功能"],
                    ["智能管控方式", "平板/手机一键设定定时巡航，原生兼容国科农牧物联网平台"],
                ],
            }
        ],
    },
    "goke-tmr-kitchen": {
        "modelCode": "GOKE TMR KITCHEN",
        "metricsEn": [
            {"value": "5,000+", "label": "Dairy Cows / Center"},
            {"value": "+50%", "label": "Processing Efficiency"},
            {"value": "-20%", "label": "Mixing Energy Use"},
            {"value": "1%–2%", "label": "Ration Dosing Error"},
        ],
        "metricsCn": [
            {"value": "5,000+ 头", "label": "单中心服务规模"},
            {"value": "+50% 以上", "label": "饲料加工效率提升"},
            {"value": "-20% 以上", "label": "搅拌综合能耗降低"},
            {"value": "1%–2%", "label": "原料添加精度误差"},
        ],
        "tablesEn": [
            {
                "caption": "GOKE Automatic TMR Central Kitchen Performance Benchmarks",
                "headers": ["Metric / Module", "Published Benchmark & Architecture"],
                "rows": [
                    ["Target Herd Scale", "5,000–10,000+ head mega-dairy & beef operations; modular upgrades available for existing barns"],
                    ["Processing Efficiency", "Improved by more than 50% compared to conventional wagon-only workflows"],
                    ["Labor Productivity", "Increased by over 30% through centralized PLC + IoT automation"],
                    ["Energy Savings", "Mixing energy consumption reduced by more than 20%"],
                    ["Ration Accuracy", "Ingredient dosing error controlled within 1%–2%"],
                    ["Core Subsystems", "Central PLC+IoT control, concentrate storage & dosing, roughage conveyor, liquid dosing, stationary mixer, discharge & delivery"],
                    ["Recognition", "Winner of 2024 Major Dairy Science & Technology Innovation Achievement"],
                ],
            }
        ],
        "tablesCn": [
            {
                "caption": "国科 TMR 中央厨房公开核心效能指标",
                "headers": ["指标 / 模块", "公开量化指标与系统构成"],
                "rows": [
                    ["适用牧场规模", "5,000–10,000+ 头大型规模化奶牛/肉牛牧场，支持老旧牧场模块化升级"],
                    ["加工效率提升", "较传统单机流程提高 50% 以上"],
                    ["劳动生产率", "通过中央 PLC+IoT 自动化集成提高 30% 以上"],
                    ["综合能耗降低", "固定式电驱搅拌综合能耗降低 20% 以上"],
                    ["配方投料精度", "饲料原料添加误差精准控制在 1%–2% 以内"],
                    ["六大核心子系统", "中央集成控制、精料存储添加、粗料添加、液体添加、搅拌混合与成品出料撒料系统"],
                    ["权威创新荣誉", "荣获“2024 奶业重大科技创新成果”"],
                ],
            }
        ],
    },
    "storti-dobermann-sw-gp": {
        "modelCode": "DOBERMANN 270/300/330",
        "metricsEn": [
            {"value": "27–33 m³", "label": "Mixing Capacity"},
            {"value": "245 HP", "label": "Deutz Powertrain"},
            {"value": "~2 t/min", "label": "Milling Intake Rate"},
            {"value": "±1% IP68", "label": "Weighing Precision"},
        ],
        "metricsCn": [
            {"value": "27–33 m³", "label": "搅拌舱容积"},
            {"value": "245 HP", "label": "道依茨大马力动力"},
            {"value": "近 2 吨/分", "label": "高效铣削取料速度"},
            {"value": "±1% IP68", "label": "四点精密称重传感器"},
        ],
        "tablesEn": [
            {
                "caption": "Storti Dobermann SW GP Key Engineering Parameters",
                "headers": ["Parameter", "Specification"],
                "rows": [
                    ["Models / Capacities", "Dobermann 270 (27 m³) / 300 (30 m³) / 330 (33 m³)"],
                    ["Auger Architecture", "Vertical twin-auger (2-Auger), self-propelled, front discharge"],
                    ["Engine", "Deutz 245 HP heavy-duty industrial diesel engine"],
                    ["Axle & Load Rating", "Single front + dual rear heavy-duty axles (14–15 t payload class)"],
                    ["Weighing System", "4 × Ø73 mm load cells, accuracy < ±1%, IP68 rated (-30°C to +65°C)"],
                    ["Milling Efficiency", "Up to ~2 tonnes/min precision silage intake with tungsten-alloy knives"],
                ],
            }
        ],
        "tablesCn": [
            {
                "caption": "Storti Dobermann SW GP 核心工程参数",
                "headers": ["工程参数", "规格说明"],
                "rows": [
                    ["系列型号 / 容积", "Dobermann 270（27 m³）/ 300（30 m³）/ 330（33 m³）"],
                    ["机型结构", "意大利原装 Storti 自走式立式双搅龙、前出料旗舰机型"],
                    ["动力总成", "Deutz 道依茨 245 马力重载工业发动机"],
                    ["重载车桥", "单前轮 + 双后轮重载驱动桥（14–15 吨承载级别）"],
                    ["称重传感系统", "4 个 Ø73 mm 传感器，精度 < ±1%，IP68 防护（-30℃ 至 +65℃）"],
                    ["取料与切割", "取料效率近 2 吨/分钟，搭载钨合金高耐磨花刀与冷暖防火逃生驾驶室"],
                ],
            }
        ],
    },
    "goke-feeding-pushing-robot": {
        "modelCode": "GOKE FPR-PRO",
        "metricsEn": [
            {"value": "2-in-1", "label": "Feed + Push Duty"},
            {"value": "Auto-Nav", "label": "Multi-Sensor Guidance"},
            {"value": "Electric", "label": "Zero Barn Emission"},
            {"value": "24h Cycle", "label": "Scheduled Precision"},
        ],
        "metricsCn": [
            {"value": "撒推一体", "label": "精准投喂+推料"},
            {"value": "多传感导航", "label": "智能路径避障"},
            {"value": "纯电静音", "label": "低应激零排放"},
            {"value": "24h 排程", "label": "高频少量鲜喂"},
        ],
    },
    "goke-inspection-robot": {
        "modelCode": "GOKE ISR-AI",
        "metricsEn": [
            {"value": "AI + Vision", "label": "Dual Optical Array"},
            {"value": "3D LiDAR", "label": "Autonomous Patrol"},
            {"value": "Env Sense", "label": "Temp / Gas / Humidity"},
            {"value": "Push + Scan", "label": "Dual-Task Platform"},
        ],
        "metricsCn": [
            {"value": "双目 AI 视觉", "label": "牛只行为体况巡检"},
            {"value": "3D 激光雷达", "label": "全自动无轨巡航"},
            {"value": "多维环控感知", "label": "温湿氨气实时监测"},
            {"value": "巡推一体", "label": "多功能复合底盘"},
        ],
    },
    "goke-manure-scraping-robot": {
        "modelCode": "GOKE MSR-HD",
        "metricsEn": [
            {"value": "Folding Blade", "label": "Hydraulic Wing Plow"},
            {"value": "RTK + LiDAR", "label": "Lane-Adaptive Nav"},
            {"value": "4WD Heavy", "label": "Slip-Resistant Drive"},
            {"value": "Low Stress", "label": "Cow-Friendly Speed"},
        ],
        "metricsCn": [
            {"value": "液压折叠翼铲", "label": "宽幅通道自适应清粪"},
            {"value": "RTK + 雷达", "label": "厘米级路径定位"},
            {"value": "四驱重载底盘", "label": "防滑耐磨高通过性"},
            {"value": "低扰动巡航", "label": "守护牛蹄与牧场卫生"},
        ],
    },
    "goke-pellet-supply-robot": {
        "modelCode": "GOKE 9ZTL-15ER",
        "metricsEn": [
            {"value": "Precision Dose", "label": "Targeted Pellet Supply"},
            {"value": "9ZTL-15ER", "label": "Dual Push & Supplement"},
            {"value": "Smart Cruise", "label": "Auto-Return Charging"},
            {"value": "Zero Waste", "label": "Ration Cost Control"},
        ],
        "metricsCn": [
            {"value": "精准定量补饲", "label": "精料颗粒定向投放"},
            {"value": "9ZTL-15ER", "label": "推料补饲双能协同"},
            {"value": "智能定时巡航", "label": "电量预警自动回充"},
            {"value": "降本增效", "label": "减少精料浪费损耗"},
        ],
    },
    "goke-feed-dispensing-robot": {
        "modelCode": "GOKE 9SLJ-30EVR",
        "metricsEn": [
            {"value": "9SLJ-30EVR", "label": "Large-Volume Hopper"},
            {"value": "Unmanned EV", "label": "Autonomous Delivery"},
            {"value": "Precision Drop", "label": "Uniform Ration Line"},
            {"value": "Zero Diesel", "label": "Quiet Electric Fleet"},
        ],
        "metricsCn": [
            {"value": "9SLJ-30EVR", "label": "大容量撒料车体"},
            {"value": "无人驾驶纯电", "label": "全自动牛舍精确撒料"},
            {"value": "均匀定量投喂", "label": "保障全群干物质采食"},
            {"value": "低碳零排放", "label": "大幅降低柴油运维成本"},
        ],
    },
}

# 3. 整理全量产品数据
out_products = []
scene_candidates = []

for p in catalog["products"]:
    slug = p["slug"]
    ai_rec = ai_studio.get(slug)
    is_flagship = bool(p.get("isFlagship") or ai_rec)

    # 选择最佳白底主图
    primary_img = None
    primary_orig = None
    if ai_rec:
        primary_img = copy_web_asset(ai_rec.get("webPath"))
        primary_orig = copy_web_asset(ai_rec.get("sourceOrigWeb"))

    gallery_out = []
    seen_imgs = set()

    if primary_img:
        gallery_out.append({"src": primary_img, "kind": "studio", "alt": p.get("titleEn", slug)})
        seen_imgs.add(primary_img)

    # 遍历画廊获取更多白底/实景图（最多取 6 张以保持极速）
    raw_gallery = p.get("gallery") or []
    for g in raw_gallery:
        u = g.get("origUrl") or g.get("fallbackUrl")
        rec = url_map.get(u)
        if not rec or not rec.get("ok"):
            continue
        w_path = rec.get("whiteBgWebPath")
        o_path = rec.get("origWebPath")
        bg_type = rec.get("bgType", "")

        # 收集高画质实景图候选（用于案例/新闻）
        if bg_type not in ("transparent", "white_clean", "green_solid") and rec.get("width", 0) >= 850 and rec.get("aspect", 1) >= 1.25:
            scene_candidates.append({
                "slug": slug,
                "titleEn": p.get("titleEn"),
                "titleCn": p.get("titleCn"),
                "category": p.get("category"),
                "width": rec.get("width"),
                "height": rec.get("height"),
                "origWebPath": o_path,
                "hash": rec.get("hash"),
            })

        chosen_rel = w_path if (w_path and (p.get("isAccessory") or bg_type in ("transparent", "white_clean", "green_solid") or not primary_img)) else (o_path or w_path)
        web_url = copy_web_asset(chosen_rel)
        if not web_url:
            continue
        if not primary_img:
            primary_img = web_url
        if web_url not in seen_imgs and len(gallery_out) < 6:
            gallery_out.append({
                "src": web_url,
                "kind": "studio" if chosen_rel == w_path else "field",
                "alt": g.get("alt") or p.get("titleEn", slug),
            })
            seen_imgs.add(web_url)

    # 若原主图也有实景版且不在画廊里，也加进第 2 张方便用户切换看真机实景
    if primary_orig and primary_orig not in seen_imgs and len(gallery_out) < 6:
        gallery_out.append({"src": primary_orig, "kind": "field", "alt": f"{p.get('titleEn', slug)} - Field View"})
        seen_imgs.add(primary_orig)

    # 合并旗舰补强字段
    enrich = FLAGSHIP_ENRICH.get(slug, {})
    metrics_en = enrich.get("metricsEn") or (p.get("metricsEn") or [])[:4]
    metrics_cn = enrich.get("metricsCn") or (p.get("metricsCn") or [])[:4]
    tables_en = enrich.get("tablesEn") or p.get("tablesEn") or []
    tables_cn = enrich.get("tablesCn") or p.get("tablesCn") or []

    # 清洗文本块（控制体积同时保留完整价值）
    def clean_blocks(blks):
        res = []
        for b in (blks or [])[:12]:
            if isinstance(b, dict):
                txt = (b.get("text") or "").strip()
                if txt and len(txt) > 2:
                    res.append({"type": b.get("type", "p"), "text": txt})
            elif isinstance(b, str) and b.strip():
                res.append({"type": "p", "text": b.strip()})
        return res

    # 清洗英文表格里旧站的机翻瑕疵（如 self-respect -> Self-Weight）
    def clean_tables(tbls):
        cleaned = []
        for t in (tbls or []):
            if not isinstance(t, dict):
                continue
            headers = [
                str(h).replace("self-respect", "Tare Weight").replace("(Mm)", "(mm)").replace("(Kg)", "(kg)").replace("(kw)", "(kW)")
                for h in (t.get("headers") or [])
            ]
            rows = []
            for r in (t.get("rows") or []):
                if isinstance(r, list):
                    rows.append([str(c).replace("self-respect", "Tare Weight") for c in r])
            if headers or rows:
                cleaned.append({
                    "caption": t.get("caption", ""),
                    "headers": headers,
                    "rows": rows,
                })
        return cleaned

    out_products.append({
        "slug": slug,
        "category": p.get("category", "tmr"),
        "categoryEn": p.get("categoryEn", ""),
        "categoryCn": p.get("categoryCn", ""),
        "subCategoryEn": p.get("subCategoryEn", ""),
        "subCategoryCn": p.get("subCategoryCn", ""),
        "isFlagship": is_flagship,
        "hasAiStudio": bool(ai_rec),
        "isAccessory": bool(p.get("isAccessory")),
        "modelCode": enrich.get("modelCode") or p.get("modelCode") or "",
        "titleEn": (p.get("titleEn") or "").strip(),
        "titleCn": (p.get("titleCn") or "").strip(),
        "leadEn": (p.get("leadEn") or p.get("summaryEn") or "").strip(),
        "leadCn": (p.get("leadCn") or p.get("summaryCn") or "").strip(),
        "image": primary_img or "",
        "gallery": gallery_out,
        "metricsEn": metrics_en,
        "metricsCn": metrics_cn,
        "blocksEn": clean_blocks(p.get("blocksEn")),
        "blocksCn": clean_blocks(p.get("blocksCn")),
        "tablesEn": clean_tables(tables_en),
        "tablesCn": clean_tables(tables_cn),
    })

# 排序：旗舰 8 款最前 -> 含参数表的核心整机 -> 其他整机 -> 备件
flagship_order = [
    "goke-9ztl-pushing-robot",
    "goke-tmr-kitchen",
    "storti-dobermann-sw-gp",
    "goke-feeding-pushing-robot",
    "goke-inspection-robot",
    "goke-manure-scraping-robot",
    "goke-pellet-supply-robot",
    "goke-feed-dispensing-robot",
]
order_map = {s: i for i, s in enumerate(flagship_order)}

out_products.sort(key=lambda x: (
    0 if x["slug"] in order_map else (1 if not x["isAccessory"] else 2),
    order_map.get(x["slug"], 999),
    -len(x["tablesEn"]),
    -len(x["gallery"]),
))

(SRC_DATA / "catalog.json").write_text(
    json.dumps({
        "categories": catalog["categories"],
        "brand": brand_info,
        "products": out_products,
    }, ensure_ascii=False, indent=2),
    encoding="utf-8",
)

print(f"Prepared {len(out_products)} products, copied {len(copied)} optimized web images.")
print(f"Flagships: {sum(1 for x in out_products if x['isFlagship'])}, Non-accessories: {sum(1 for x in out_products if not x['isAccessory'])}, With tables: {sum(1 for x in out_products if x['tablesEn'])}")
print("Top field scene candidates:")
seen_h = set()
for s in sorted(scene_candidates, key=lambda x: -x["width"]):
    if s["hash"] in seen_h:
        continue
    seen_h.add(s["hash"])
    print(f"  {s['slug']} | {s['width']}x{s['height']} | {s['origWebPath']} | {s['titleCn']}")
    if len(seen_h) >= 12:
        break
