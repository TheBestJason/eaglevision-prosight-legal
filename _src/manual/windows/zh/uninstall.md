t: 卸载程序并删除数据：ProSight Windows 版
d: 从 Windows 10 或 11 中卸载 ProSight：先卸载程序；如果不想再保留录像、设置和备份，再自己动手删除这些文件夹。
h1: 卸载
lede: 卸载只移除程序。录像和设置会保留，直到你自己删除。
## steps | 卸载程序
1. 在 ProSight 的**设置**中，取消勾选**随 Windows 启动并在后台录像**；如果开启了**允许家里的其他设备观看**，也取消勾选。
2. 如果已登录，请在**账号**中点**退出登录**。
3. 在 Windows 中打开“设置 > 应用 > 安装的应用”。
4. 找到 **EagleVision ProSight**，点**卸载**。如果程序正在运行，会先完成录像。
## data | 同时删除数据
| 内容 | 位置 |
| 录像和导出的片段 | `Videos\ProSight`，或你选择的文件夹 |
| 第二份备份 | 你选择的文件夹中的 `ProSight copies` |
| 摄像头、设置、事件、日志 | `%LOCALAPPDATA%\EagleVision ProSight` |
要打开最后一个文件夹，请按 Windows 键加 R，照原样输入路径，然后按回车键。确定不再需要时，才删除这些文件夹。录像可能太大，回收站放不下，这时 Windows 会直接彻底删除。
如果没有删除数据，以后重新安装 ProSight，一切都会和以前一样。
## subscription | 卸载不会取消订阅
卸载程序不会结束订阅。请在 Google Play 中取消。
