t: 数据文件夹、日志和端口：ProSight Windows 版
d: ProSight Windows 版把设置、数据库、事件图片和日志存在哪里，使用哪些网络端口，以及把日志发给客服之前应该检查什么。
h1: 文件、日志和网络端口
lede: 各种文件都在哪里。供备份、联系客服和管理网络时参考。
## folder | 数据文件夹
按 Windows 键加 R，然后输入 `%LOCALAPPDATA%\EagleVision ProSight`。
| 名称 | 内容 |
| `eaglevision.db` 和名称开头相同的文件 | 摄像头、设置、规则，以及录像、事件、问题和计数数字的列表 |
| `events` | 事件的图片 |
| `prosight.log`、`prosight.log.old` | [日志](#log) |
| `secret.key` | 与数据库配套。没有它，就无法读取数据库中的摄像头密码 |
| `account.key`、`account.bin` | 登录信息。只在这台电脑和这个 Windows 用户下有效 |
| `runtime`、`window` | 程序的工作文件 |
ProSight 运行时，不要更改其中的任何内容。要备份，请先退出 ProSight，再复制整个文件夹。里面有访问摄像头所需的信息，请妥善保管副本。
录像不在这个文件夹中。请看[录像文件](recording-files)。
## log | 日志
ProSight 把自己做了什么写入 `prosight.log`。达到 5 MB 时会开始一个新文件，并把上一个保留为 `prosight.log.old`。可以用记事本打开，最新的内容在末尾。
写入之前，摄像头地址中的密码会被替换掉。**日志中可能有摄像头的名称和地址。**交给别人之前，请先通读一遍。
## support | 联系客服
请发送到 [support@dimitec.ca](mailto:support@dimitec.ca)，并附上：
- 版本号，在顶栏中可以看到
- 摄像头的型号，如果问题与摄像头有关
- 你做了什么、看到了什么，以及消息的原文
- 日志的最后一部分，请先自己看过
绝不要发送密码。
## ports | 网络端口
| 端口 | 用途 | 可从哪里访问 |
| TCP 47821，或其他空闲端口 | 程序窗口 | 仅限这台电脑 |
| TCP 47827 | [家里的其他设备](network-viewing) | 家庭网络，仅在开启时 |
| UDP 47826 | 这些设备的实时视频 | 同上 |
| 摄像头的 TCP 554 | 通过 RTSP 传输视频。摄像头也可能使用其他端口 | 从电脑到摄像头 |
| 摄像头的 ONVIF 端口，通常是 80、8000 或 2020 | 视频流、转动、事件 | 从电脑到摄像头 |
| UDP 3702 | 在网络中查找摄像头 | 家庭网络内部 |
## encryption | 有没有加密？
录像、导出的片段和第二份备份都是普通文件，没有加密。如果电脑或硬盘有被盗的可能，请在 Windows 中开启 BitLocker 或设备加密。
