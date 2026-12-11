# 星落单机版固定构建资源

供 `luckyking232/starfall-standalone` 本地构建使用。主仓库通过 `resources/game` 子模块固定本仓库的具体提交。

- `base/official-build23/`：官方底包的无损二进制分段与完整校验清单。
- `frozen/Bundles/`：版本 `134405862109014364` 的增量 AB、版本及目录文件，保持原字节。
- `frozen/staging-manifest.json`：逻辑资源路径、大小与原 MD5，PlayerAssets 内容由底包提供。
- `inventory.json`：固定资源输入的 SHA-256 清单。

这是普通 Git 资源仓库。资源准备和 APK 构建工具位于主仓库；准备工具在本地还原并校验底包，再生成单机 APK。本仓库不提交生成的扩展资源卷、成品 APK 或参考视频。

详细准备与构建步骤见主仓库文档。
