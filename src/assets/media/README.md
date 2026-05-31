# 素材存放目录（App 实际读取位置）

**所有生成好的图片/视频都放在本目录 `src/assets/media/` 下，扁平存放、不要建子文件夹。**
代码（src/lib/assets.ts）会自动扫描这里的文件，按「文件名」匹配显示，无需改代码。

支持的格式：`.jpg .jpeg .png .webp .mp4`

## 命名规则（文件名 = 唯一匹配键）

### 模板（templates.ts 里的模板 id，如 tpl_store_coffee）
- 封面图：`<模板id>_cover.jpg`      例 `tpl_store_coffee_cover.jpg`
- 预览视频：`<模板id>_preview.mp4`   例 `tpl_store_coffee_preview.mp4`
- 完整示例视频：`<模板id>_full.mp4`  例 `tpl_store_coffee_full.mp4`
- 镜头示例图：`<模板id>_s<镜头号>_img.jpg`   例 `tpl_store_coffee_s1_img.jpg`
- 镜头示范视频：`<模板id>_s<镜头号>_clip.mp4` 例 `tpl_store_coffee_s1_clip.mp4`

### 技法词典（techniques.ts 里的技法 id，如 tech_ws）
- 封面图：`<技法id>_cover.jpg`        例 `tech_ws_cover.jpg`
- 示范视频：`<技法id>_demo.mp4`       例 `tech_ws_demo.mp4`
- 错误对比图：`<技法id>_bad.jpg`      例 `tech_ws_bad.jpg`
- 正确对比图：`<技法id>_good.jpg`     例 `tech_ws_good.jpg`

放进来就生效，缺的文件会自动显示「待提供素材」占位。
