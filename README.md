# 星落单机版固定构建资源

供 `luckyking232/starfall-standalone` 本地构建使用，主仓库通过 `resources/game` 锁定具体提交。

- `base/official-build23/apk/`：原APK目录中的二进制文件、DEX、原生库、资源表及视频，保持原字节。
- `base/official-build23/bundles/`：从原PlayerAssets卷展开的12,868个完整Unity bundle，原名映射在清单中。
- `base/official-build23/metadata/`：两份原ZIP文件头、对齐、签名块和中央目录元数据，不含压缩载荷副本。
- `base/official-build23/manifest.json`：`apk-directory-v1`布局、文件身份与原目录映射；用于精确重建官方底包。
- `frozen/`：版本 `134405862109014364` 的7,528个冻结增量文件及暂存清单，原字节不变。
- `inventory.json`：schema2完整输入SHA-256清单，主仓库另固定其散列。

原底包还原目标：1,703,386,193字节，SHA-256 `ab9a6977a701aa6e7c4bef8777d47f0dde18910cfff21d8bc88c73908cdeb7ad`。
准备工具位于主仓库，采用raw Deflate level9重建原容器，核对全部内容后才发布本地缓存。

这是公开普通Git仓库，不使用LFS或Release；不提交生成的底包缓存、资源卷、单机APK、私钥或参考视频。
旧33段保留在历史提交5e1ef9f中。首次获取建议使用主仓库记录的浅子模块，例如 `git submodule update --init --recursive --depth 1`，普通完整克隆仍包含旧表示的历史对象。

完整操作见[主仓库开发者手册](https://github.com/luckyking232/starfall-standalone/blob/main/docs/developer-guide.md)。
