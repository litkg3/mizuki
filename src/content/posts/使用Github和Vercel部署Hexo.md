---
title: 使用Github和Vercel部署Hexo
published: 2023-12-02
description: 从零开始使用GitHub与Vercel部署Hexo博客的完整图文教程，含环境配置与代码推送
alias: "hexo_deploy"
tags: ["github", "hexo"]
category: "Technology"
---


## 介绍
+ GitHub 是一个面向开源的代码项目的托管平台，你可以利用 Github 作为自己的服务器，将页面托管到 Github 上  
+ VS Code 是微软发布的运行于多平台，针对于编写现代 Web 和云应用的跨平台源代码编辑器，你可以在这里编辑代码并将更改推送到 Github 上 
+ Vercel 是一个云计算平台，主要用于托管、构建和部署静态网站和单页面应用程序

## 注册 Github
在国内因为网络连接的问题，会时常出现网络不稳定导致打不开的情况的发生，因此我们可以下载[Watt Toolkit](https://steampp.net/)（steam++）来加速我们的网络  
![](https://bu.dusays.com/2023/09/29/6516cd18e93c8.png)  
勾选我们需要的服务在点击`一键加速`即可完成加速（按需求选）  
然后我们打开 Github 的官网[https://github.com/](Github)点击右上角的`Sign up`完成注册  
![](https://bu.dusays.com/2023/09/29/6516cd1a2af72.png)

## node.js
[node.js 官网](https://nodejs.org/en/download)  
按照自己的机器选择对应的版本下载，我是 windous 64 位  
![](https://bu.dusays.com/2023/09/29/6516cd1831978.png)  
然后差不多就是一直下一步，直到安装完成~

node.js 的详细安装教程：[详细教程](https://www.cnblogs.com/matanzhang/p/11441693.html)

## Git
[Git 官网](https://git-scm.com/downloads) 

和 node.js 一样，安装好自己对应的版本后一直下一步就好了  
![](https://bu.dusays.com/2023/09/29/6516cd184e812.png)

Git 的详细安装教程：[详细教程](https://www.cnblogs.com/jytx/p/5602927.html)

## VS Code
[VS Code 官网](https://code.visualstudio.com/) 

按照自己的机器选择对应的版本下载，我是 windous 64 位

![](https://bu.dusays.com/2023/09/29/6516cd19c5d2d.png)

安装完成后，可以点击侧边栏的四个小方块的按钮（Extensions 拓展），搜索`Chinese`关键词来安装中文语言包，安装好后右下角会弹出一个弹窗提示让你切换语言并重启  

![](https://bu.dusays.com/2023/09/29/6516cd1928f9d.png)

> 提示：以下使用 VSCode 绑定 github 的教程基于科学上网的前提下（好处是这样操作简易），否则会提示`fetch failed`，平民教程参考：[详细教程](https://cloud.tencent.com/developer/article/2215632?areaSource=102001.11&traceId=Y9SWa-6snX-Oc2WtzmDnb)
>

重启 VSCode 后，在顶部的搜索框里输入`>git`的关键词后任意点击一个，可以以第一个为例，它会让你连接你的 Github 账号，你只需要一步步根据指引来做就可以了

![](https://bu.dusays.com/2023/09/29/6516cd5d1fadd.png)

## 检查环境
同时按下 Win 键和 R 键打开运行窗口，输入`cmd``，然后输入以下命令，有相应版本信息显示则安装成功，若不正确可以卸载软件重新安装。

```plain
git --version
node -v
npm -v
```

## Hexo 安装
选择一个磁盘，新建一个文件夹，自己重命名文件夹（这里的文件夹尽量选择英文路径下的，以方便以后操作，如：我的文件夹为：D:\example-hexo），这样博客相关文件将储存在此文件夹下。  
然后我们打开 VSCode，使用快捷键`Shifit+K+O`打开新建的文件夹，再使用快捷键`Ctrl+~`呼出终端

输入以下命令安装 Hexo

```plain
npm install -g hexo-cli
```

## Hexo 初始化
输入以下命令初始化 Hexo，更换括号里的内容，记得删除括号  

```plain
hexo init (你的博客名称)
```

然后 cd 到新的文件夹并在新窗口打开，包括以后的所有命令都在新文件夹操作，因此你可以把此文件夹移至其他路径下

```plain
cd (你的博客名称)
code .
```

Hexo 安装完成后，将会在指定文件夹中新建所需要的文件，Hexo 文件夹下的目录如下：  
![](https://bu.dusays.com/2023/09/29/6516cd5d34207.png)

## 本地显示 Hexo
在新窗口执行以下命令

```plain
hexo g
hexo s
```

![](https://bu.dusays.com/2023/09/29/6516cd2f7de07.png)

然后你可以访问[http://localhost:4000/ ](http://localhost:4000/)查看效果  
![](https://bu.dusays.com/2023/09/29/6516cd306812b.png)

## Hexo 安装主题
安装的主题以[butterfly](https://github.com/jerryc127/hexo-theme-butterfly)主题为例：

###安装方式

1. **使用 Git 安装**  
安装 butterfly 主题

```plain
git clone -b master https://github.com/jerryc127/hexo-theme-butterfly.git themes/butterfly
```

更新方法：再运行一下这个命令

2. **使用 npm 安装**  

> 使用 npm 安装，主题文件会被隐藏在`node_modules\hexo-theme-butterfly`路径下
>

```plain
npm install hexo-theme-butterfly
```

> 升级方法：在 Hexo 根目录下，运行`npm update hexo-theme-butterfly`
>

如果下载过慢或卡住，可以把`npm`字符换成`pnpm`，如果提示出错，需要使用 npm 安装 pnpm，执行以下命令

```plain
npm install pnpm -g
```

修改 Hexo 根目录下的`_config.yml`，把主题改为 butterfly

```plain
theme: butterfly
```

更多详细教程请访问[Github 仓库](https://github.com/jerryc127/hexo-theme-butterfly)查看文档或者自行百度

## 安装 pug 以及 stylus 插件
```plain
npm install hexo-renderer-pug hexo-renderer-stylus --save
```

**然后再次 Hexo 三连查看效果**

```plain
hexo cl
hexo g
hexo s
```

![](https://bu.dusays.com/2023/09/29/6516cd2f80ab1.png)

## 升级建议
**此建议**`适用`**于任一 Hexo 主题**

> 升级完成后，请到 Github 的 Releases 界面查看新版的更新内容。对照里面有标注 _config 文件的变更内容（如有）
>

为了减少升级主题后带来的不便，请使用以下方法（建议，可以不做）。

在 hexo 的根目录创建一个文件`_config.butterfly.yml`，并把主题目录的`_config.yml`内容复制到`` _config.butterfly.yml` 去。( 注意：复制的是主题的 _config.yml，而不是 hexo 的 _config.yml)

## 发布到 Github
> 在此之前，确保你的网络连接正常  
>

点击`源代码管理-发布到Github-再输入仓库名`  
这里的仓库名建议设置为`<你的 GitHub 用户名>.github.io`，便于部署 Github Pages  
![](https://bu.dusays.com/2023/09/29/6516cd6297229.png)  
![](https://bu.dusays.com/2023/09/29/6516cd2fe61c3.png)  
此时 hexo 已经成功部署到 Github 上了  

> 若以上操作会产生网络问题，请参考以下教程：[详细教程](https://cloud.tencent.com/developer/article/2063322)
>

## Github Pages 的实现
> 如果你想实现 Github Pages，但是刚才没有更改仓库名，可以前往仓库设置将仓库名改为以上格式
>

创建`.github/workflows/pages.yml`文件，没有 workfolws 文件夹手动建一个

`添加内容:`

```plain
name: Pages

on:
  push:
    branches:
      - main # default branch

jobs:
  pages:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v2
      - name: Use Node.js 16.x
        uses: actions/setup-node@v2
        with:
          node-version: "16"
      - name: Cache NPM dependencies
        uses: actions/cache@v2
        with:
          path: node_modules
          key: ${{ runner.OS }}-npm-cache
          restore-keys: |
            ${{ runner.OS }}-npm-cache
      - name: Install Dependencies
        run: npm install
      - name: Build
        run: npm run build
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./public
```

当部署作业完成后，产生的页面会放在储存库中的 gh-pages 分支

在储存库中前往`Settings > Pages > Branch`，并将`branch`改为 `gh-pages`

过一段时间后前往`https://<你的 GitHub 用户名>.github.io`查看网站

## 使用[vercel](https://vercel.com)自定义域名
选择 github 登录，然后点击右上角的`Add New...-project-你的博客仓库-import-Deploy`，等待一段时间后就托管到 vercel 了。  

这时候我们会看到已经生成了一个网页，但是这个网页被墙了，国内是访问不了的，所以然后我们继续到`Dashboard`（面板），选择`setting-domains`在方框中添加你的域名，我们再将 vercel 提供的`CNAME值`添加到 DNS 解析商（你可以使用 cloudflare、阿里云、腾讯云等等都不影响）  
过一段时间后你就可以在你的域名下访问 hexo 了！  

## 总结
恭喜你~！到目前为你几乎完成了 90% 的工作，快去根据主题文件美化你的主题吧！  
如果你还有问题或者需要更多信息，请查看[Hexo 官方文档](https://hexo.io/zh-cn/docs/)！  

> 参考文章：[安知鱼 Blog](https://blog.anheyu.com/posts/ddae.html)  
[butterfly 官网](https://butterfly.js.org)
>

