# 星落单机版固定构建资源

供 `luckyking232/starfall-standalone` 本地构建使用，主仓库通过 `resources/game` 锁定具体提交。

- `base/official-build23/apk/assets/`：原APK的全部assets文件，包括原资源目录、视频及SDK资源，保持原字节。
- `base/official-build23/bundles/`：从原PlayerAssets卷展开的12,868个完整Unity bundle，原名映射在清单中。
- `frozen/` 包含 7,626 个增量资源包、4 份分类清单、1 份 `versions.json` 和 1 份暂存清单，共 7,632 个文件。暂存清单另列出由原底包提供的 11 个 `PlayerAssets` 文件。
- `inventory.json` 使用 schema 3，列出 20,918 个输入文件，共 4,183,843,149 字节。清单 SHA-256 为 `47bd9644b22a694f1f594dfe1a49d259252a9907c22c943c9a84b0402a081fc9`。

本版本在国服 D415 快照 `134405862109014364` 上加入 103 个日服增量包。合并后的 `versions.json` 时间戳为 `134406862109014366`，Data 版本为 416。分类清单共引用 13,161 个不同的包，其中 5,535 个由原底包提供。复现主仓库时请检出其 `resources/game` 指定的提交。集成进度见[主仓库 #136](https://github.com/luckyking232/starfall-standalone/issues/136)。

原底包程序、6个DEX、38个原生库、资源表、两份容器元数据及原`apk-directory-v1`清单已迁入[主仓库base/official-build23](https://github.com/luckyking232/starfall-standalone/tree/main/base/official-build23)，共850个原文件、210,027,675字节。主仓库准备器按逻辑路径从两个固定目录读取，完整重建官方底包；子模块路径仍为`resources/game`。这里不再保存程序文件的第二份当前副本。

原底包还原目标：1,703,386,193字节，SHA-256 `ab9a6977a701aa6e7c4bef8777d47f0dde18910cfff21d8bc88c73908cdeb7ad`。
准备工具位于主仓库，采用raw Deflate level9重建原容器，核对全部内容后才发布本地缓存。

这是公开普通Git仓库，不使用LFS或Release；不提交生成的底包缓存、资源卷、单机APK、私钥或参考视频。
旧33段保留在历史提交5e1ef9f中；完整目录表示保留在f96e28b等历史中。迁移追加提交，不重写旧历史。首次获取建议使用主仓库记录的浅子模块，例如 `git submodule update --init --recursive --depth 1`，普通完整克隆仍包含旧表示的历史对象。

完整操作见[主仓库开发者手册](https://github.com/luckyking232/starfall-standalone/blob/main/docs/developer-guide.md)。
