# 构建 SkillSync 的 Mac 应用

检查整个技能目录请选工作台，只查 `SKILL.md` 的格式可以选轻量版。两种版本都提供 Windows 和 Linux 下载。Mac 工作台内含 Node.js 运行环境。 [查看各平台下载](../README.md#下载)

下面介绍如何从源码组装 Apple 芯片版应用。请在仓库根目录操作，构建 Mac 程序需安装 Xcode Command Line Tools。打包时请使用新的空白工作区，不要带入个人数据。

## 编译源码

前提：Node 24、npm。桌面构建还需要 macOS Xcode Command Line Tools。

```sh
npm ci
npm run build
```

## 单独构建轻量版

打开多份 SKILL.md，修改后点「复查全部文档」。导出清单会重新检查每份草稿。需要检查文件夹或查看历史报告时，请打开同包的 SkillSync 工作台。

```sh
npm run build:browser
python3 desktop/build_app.py --offline --output /tmp/new-offline
```

轻量版使用独立的应用标识和存储，只打包静态页面。发布时在同一份源码上分别构建两个程序，将它们放在同一个 Mac 压缩包中，解压后分别检查签名并用 `--smoke-check` 启动。

## 准备运行时

先完成上面的源码编译，再组装新运行目录：

```sh
python3 desktop/prepare_runtime.py --output /tmp/new-runtime
```

构建器复制当前 Node 24 可执行文件及其许可，并从 package-lock.json 安装生产依赖，不复制开发 node_modules。

## 打包与验证

```sh
python3 desktop/build_app.py --runtime /tmp/new-runtime --output /tmp/new-apps
```

请为两个输出目录都指定尚不存在的路径，以免覆盖旧安装或数据。正式构建要求 Git 干净，运行清单绑定当前提交；本地未提交预览需显式 --preview。

把生成的应用复制到新目录，确认离开源码目录也能打开「帮助 → 使用指南」。分别在桌面和 390 像素宽的窗口检查。用一个只含示例文字的技能目录完成两次检查。改一个字段后打开「与上次对比」，确认变化和报告目录正确。

源码检查：

```sh
npm run type-check
npm run lint
npm test
```

本机生成的应用使用临时签名，未经 Apple 公证。发布时附上运行时版本、源码提交和 SHA-256 校验和，并保留随包组件的许可。

如果 Node 安装方式没有在标准位置保存完整许可，可给 prepare_runtime.py 传入 --node-license /path/to/official/NODE-LICENSE.txt，文件必须对应实际运行时版本。

## 版本与兼容性

- 现有 Apple 芯片包要求 macOS 13.5 或更高版本。最低版本由包内可执行文件的部署目标决定，发布前请核对 `source-manifest.json` 和应用信息。清单检查只读取文件摘要。
- 安装好的命令行工具支持 Node.js 20 及以上版本。开发、测试和桌面打包使用 Node.js 24。GitHub 发行以通过检查的主分支提交和对应版本标签为准。
- 测试使用 Vitest 5。升级依赖时请复核 [package.json](../package.json) 中针对 `typescript-estree` 的 `minimatch` 版本覆盖，确认上游版本兼容后再移除。
