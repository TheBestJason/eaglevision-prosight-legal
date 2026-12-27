t: 电脑录像软件安装：ProSight Windows 版
d: 如何在 Windows 10 或 11 上下载和安装 ProSight，“未知发布者”警告是什么意思，什么情况下最好先等一等，以及安装程序会做哪些事。
h1: 安装
lede: 只有一个安装程序，不需要管理员权限。测试版还没有签名，所以 Windows 会警告发布者未知。
## download | 下载
请只从 [ProSight Windows 版](https://prosight.dimitec.ca/windows/)页面下载安装程序。文件名是 `ProSight-Setup-0.6.0.exe`。页面上还列出了它的 SHA-256 值。要核对，请在文件所在的文件夹中打开 PowerShell，输入 `Get-FileHash ProSight-Setup-0.6.0.exe`。如果两个值不一样，不要打开这个文件，请重新下载。
## warning | Windows 的警告
Windows 会显示发布者未知的警告，因为这个测试版还没有发布者签名。如果文件是从上面的页面下载的，请点**更多信息**，再点**仍要运行**。
> 如果开启了智能应用控制，Windows 很可能会阻止安装程序或程序的某些部分。请保持保护功能开启。不要为了 ProSight 关闭智能应用控制、杀毒软件或其他任何保护。请等待正在为微软商店准备的版本。
## steps | 安装步骤
1. 打开安装程序。安装界面是英文的。
2. 选择程序的安装文件夹，或保留建议的位置。这不是存放录像的文件夹，录像文件夹以后在**设置**中选择。
3. 等待安装完成，然后启动 ProSight。
ProSight 只为你的 Windows 用户安装。用其他 Windows 用户登录这台电脑的人看不到它。
## what | 安装程序做什么，不做什么
| 项目 | 会怎样 |
| 旧版本 | 如果 ProSight 正在运行，会让它先完成录像并关闭，然后替换程序文件。摄像头、设置和录像都会保留 |
| Windows 防火墙 | 不会放行任何程序。开启[在其他设备上观看](network-viewing)时，Windows 会询问你 |
| 随 Windows 启动 | 默认关闭，需要你来[开启](first-start#autostart) |
| 自动更新 | 没有。请看[更新](update) |
| 账号 | 不需要 |
## next | 下一步
接着阅读[第一次启动](first-start)。
