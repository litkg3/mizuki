---
title: 部署vuepress-theme-reco教程
published: 2024-01-15
description: VuePress-Theme-Reco博客主题从环境准备到本地预览的完整部署教程
alias: "vuepress-theme-reco"
tags: ["tutorial", "vuepress"]
category: "Technology"
---
## 前言
在我最近打算部署详细部署`vuepress-theme-reco`的时候，发现网上好多的教程已经不适应了，于是我打算写这样一篇教程    [reco 主题](https://vuepress-theme-reco.recoluan.com/docs/guide/getting-started.html)  

## 准备工作
+ 准备一个 github 账号
+ 安装 git
+ 安装 VSCode
+ 安装最新版本的 node.js

> 安装这三个工具的教程详见[点击查看](https://litkg.com/2023/09/29/%E4%BD%BF%E7%94%A8Github%E5%92%8CVSCode%E9%83%A8%E7%BD%B2Hexo/)（此文章的前部分）
>

> 务必确保你的`node.js`版本是最新版本，本教程对`node.js`的版本要求较高
>

+ 充满“魔法”的网络，后续不再强调
+ 还有一个灵活的大脑（doge）

## 初始化项目
1. 新建一个文件夹，例如`D:\A`，并在`VSCode`里打开这个文件夹
2. 使用`Ctrl+~`快捷键打开终端
3. 输入命令来初始化项目

```plain
npx @vuepress-reco/theme-cli init B
```

4. 按照提示填写完信息，这里就选择`2.x`版本了  
![](https://bu.dusays.com/2023/12/02/656aef79d0aa5.png)
5. 此时你会在目录下看到一个名为`B`的文件夹，就说明安装成功了

## 本地化预览
在`D:\A\B\.vuepress\config.ts`文件里，将原来的`theme`后的语句改为如图的，注意缩进！  
![](https://bu.dusays.com/2023/12/02/656af00362c94.png)

```plain
  theme: recoTheme({
    locales: {
      '/': {
        lang: 'zh-CN'
      }
    },
```

然后再在终端输入`npm run dev`就可以实现本地化预览了

## 后续工作
**完成上述工作后，它会给你一个默认的界面，如果想要更高程度的自定义可以查看**[主题官网](https://vuepress-theme-reco.recoluan.com/docs/guide/getting-started.html)**以及**[vuepress 中文网](https://v2.vuepress.vuejs.org/zh/reference/config.html)

