# GOKE Agriculture (国科农牧) — Flagship International Official Website

面向海内外现代规模化牧场与农牧集团打造的国科诚泰（GROUP GOKE）新一代国际化双语旗舰官方网站。

## 核心亮点

- **品牌化工业美学**：以深森林松绿（`#0B1610`）、GOKE 生态绿（`#8CB241` / `#9ECC48`）与矿石暖白（`#F7F8F5`）构建高精度欧系重工画册美学，全站透明反白/浅底高清 Logo 自适应，零廉价矢量占位图。
- **真实 4K 视觉资产驱动**：
  - 4 张电影级 16:9 工业实景大片（无人推料机器人牛舍、TMR 中央厨房蓝调全景、旋转挤奶与 AIoT 智牧大厅、绿色集装箱环保与沼气工程）；
  - 8 款核心旗舰装备 4K AI 商业棚拍级纯白底真机图交互展台；
  - 完整收录 **189 款双语真实产品**（129 款整机/系统/方案 + 60 款原厂精密备件），全部支持站内详情页、多图切换、全屏放大、技术规格参数表与一键带参询盘。
- **克制、物理级顺滑的动效体系**：
  - 遵循 GPU `transform`/`opacity` 原则与强 `ease-out` 曲线（`cubic-bezier(0.23, 1, 0.32, 1)`）；
  - 包含 Hero 三域交互切换与缓推镜、视口单次滚动揭示与错峰入场、数据平滑递增、4K 白底展台阻尼切换；
  - 完整支持 `@media (hover: hover) and (pointer: fine)` 门控与 `@media (prefers-reduced-motion: reduce)` 无障碍降级。
- **完整国际化与双语无缝体验**：
  - 任意页面一键 `EN / 中文` 原地无缝切换（不跳回首页），动态同步页面 `<title>` 与语言属性；
  - 真实可下载 22.9MB 官方综合画册 PDF、Google Patents 专利直链核验、URL 参数自动回填询盘表单、清晰可扫描二维码弹窗；
  - 移动端零遮挡底部吸底转化条与完整抽屉菜单。

## 本地启动与构建

```bash
cd /Users/sylvawang/Blueway/goke-official-website
pnpm install
pnpm run dev      # 开发预览：http://127.0.0.1:5188
pnpm run build    # 生产构建：输出至 dist/
pnpm run preview  # 静态预览：http://127.0.0.1:4188
```

如需重新从 `goke-product-studio` 同步最新产品与白底图资产：

```bash
python3 scripts/prepare_assets.py
```
