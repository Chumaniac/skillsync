---
name: SkillSync
colors:
  canvas: "#f5f7f9"
  surface: "#ffffff"
  ink: "#223344"
  accent: "#294e70"
spacing:
  control: 8px
  group: 16px
  section: 24px
---

# SkillSync

从左侧原文到右侧检查结果，给出可以找到、修改、重新检查的错误位置。

## 色彩与层次

浅色依次为底色、内容面、正文和主操作。深色对应 `#0f1317`、`#161b21`、`#e2e8ee`、`#8db4d6`。原生焦点、错误和警告保留独立语义。

## 布局与组件

- 文档用等宽字体，长行自动换行。行、列按原始逻辑行和 Unicode 码点计算，与解析器保持一致。
- 绿色勾号和文字表示格式通过，错误同时标出原句、位置和处理方法。未复查前禁用下载。
- 手机端先编辑再看结果。检查后焦点落在结果标题，按 F8 选中出错位置。

## 回归检查

用含重复名称的文件测试定位；覆盖多文档切换取消、超限、非法编码、修改后重新检查及下载内容。

## 设计参考

[Stringers · github](https://github.com/komako-workshop/stringers/tree/main/design-md/github) · [Stringers · linear](https://github.com/komako-workshop/stringers/tree/main/design-md/linear) · [DESIGN.md](https://github.com/google-labs-code/design.md)
