---
title: Realme&ColorOS Root教程
published: 2023-08-18
description: Realme/ColorOS手机完整Root教程，含BootLoader解锁、Magisk安装与隐藏Root权限方法
alias: "realme_coloros"
tags: ["tutorial", "Android"]
category: "Technology"
---

## Realme&ColorOS Root教程
1. 解锁BootLoader  
[点击链接下载深度测试](https://wellqrg.lanzoui.com/b02ddjkoh)  提取码h4sg  
如果是RealmeUI2.0，下载安卓11版本  
如果是RealmeUI3.0，下载安卓12版本  
打开软件，申请深度测试，等待审核通过  
打开设置→关于手机  
狂点系统版本号（七次），打开开发者选项  
启用OEM解锁  
![](https://pic.imgdb.cn/item/64deeb73661c6c8e548b3ba5.jpg)
+ 先在你的电脑上下载[platform-tools](https://developer.android.google.cn/studio/releases/platform-tools?hl=zh-cn)  
win+r 输入cmd进入终端 输入sysdm.cpl  
在`高级-环境变量-系统变量`下找到Path 双击后新建platform-tools的路径 例如`D:\root\platform-tools_r34.0.4-windows\platform-tools`  
![](https://pic.imgdb.cn/item/64deee86661c6c8e5494510c.png)  
这样操作之后就能确保你的电脑能在fastboot和recovery连上手机  
+ 手机打开`深度测试`点击右上角 点击进入深度测试（进入BootLoader）  
USB连接手机，电脑终端输入`fastboot flashing unlock`  
按音量键选择UNLOCK THE BOOTLOADER，按电源键确认，请注意，这一步你的所有用户数据都会被清除，切记备份！！！  
重启之后，如果开发者选项中的OEM解锁如图是灰色的，说明解锁成功了
2. 安装Magisk  
[下载magisk](https://github.com/topjohnwu/Magisk/releases/tag/v25.2) 这个链接指向的是标准版magisk 你也可以在酷安找到其他版本的magisk  
3. ROOT（无twrp版）
+ 电脑上下载OTA包  
[点击查看realme gt包](https://forum.xda-developers.com/t/rmx2202-realme-gt-5g-ui2-0-ui3-0-ui4-0-full-package-update-file.4356507/) 你也可以在该网站找到你手机对应的包  
下载对应版本号的系统，解压出里面的payload.bin  
接着下载`payload-dumper` [下载链接（github链接 可能需要科学上网）](https://github.com/ssut/payload-dumper-go/releases/tag/1.2.2)  
请将`payload-dumper-go.exe`和`payload.bin`放在同一文件夹，终端中输入`payload-dumper-go.exe payload.bin -p boot`提取boot，然后你会在文件夹中找到名为boot.img的文件，把boot.img传到手机中  
+ 打开Magisk-安装-选择并修补一个文件-选择boot.img  
![](https://pic.imgdb.cn/item/64def3c2661c6c8e54a23e01.jpg)  
![](https://pic.imgdb.cn/item/64def421661c6c8e54a33c63.jpg)  
最后一行是patch(修补)后的boot镜像位置,  
把这个boot镜像传输到电脑  
+ 电脑USB连接手机，终端输入adb devices,若显示只有一个设备，输入`adb reboot bootloader`让手机进入fastboot，终端执行`fastboot flash boot 修补后的boot镜像.img`(记得加路径)， 然后输入`fastboot reboot`重启；  
若显示有两个设备，输入`adb -s 设备名 shell`然后输入`reboot bootloader`  and `fastboot flash boot 修补后的boot镜像.img`  
+ 这样之后 打开magisk，如果底下有“超级用户”就代表root成功了，恭喜你！祝您在玩机道路上一帆风顺！
4. magisk相关模块  
[LSPosed](https://github.com/LSPosed/LSPosed/releases/tag/v1.8.6)  
[冻它](https://www.coolapk.com/apk/io.github.jark006.freezeit)

> 注意：root有风险，刷机需谨慎！  
测试机型：realme gt  
参考文章：[点击链接](https://www.coolapk.com/feed/42977573?shareKey=MzY3NWM0OTBiN2RiNjRkNWI2NjQ~&shareUid=3361934&shareFrom=com.coolapk.market_13.3)
>

## Android 隐藏 root 权限教程
> 众所周知，安卓手机在 root 后会有一部分 APP 打开后卡在第一屏，或者因为种种原因打不开，这个时候隐藏 root 权限就非常重要了，教程如下：
>

1. [点击下载 Shamiko 模块](https://link.jscdn.cn/1drv/aHR0cHM6Ly8xZHJ2Lm1zL3UvcyFBaEI4XzA3QkRxMmxnWGJ1ZzRmMk52NnQ5NS0x.zip)
2. 确保你的 magisk 版本在 26.0 以上，然后将下载好后在 magisk 里安装模块，再打开 magisk 主页的 `设置-Magisk`，确保`遵守排除列表`这个开关是关着的（没错，就是关着的），然后再点击下面的`配置排除列表`，在里面找到你需要隐藏 root 权限的 app，单击 app，依次勾选在 app 下列出来的服务，直到全部勾选上（` 也可以看到 app 上方的进度条满了`）  
![](https://pic.imgdb.cn/item/64f3299f661c6c8e54d22ed9.jpg)
3. 重启手机
4. 这个时候其实你已经隐藏 root 权限成功了，你也可以下载 [momo](http://x1.ydyspc.com/momojiance_4.4.1.apk) 检测一下 root 权限  
![](https://pic.imgdb.cn/item/64f3271e661c6c8e54d1cbc4.jpg)

> 注意：root 有风险，刷机需谨慎
>

