t: 所有设置、默认值和范围：ProSight Windows 版
d: 一份列表列出 ProSight Windows 版的每项设置及其默认值和范围：存储、移动、识别、第二份备份、网络、摄像头、规则和计数。
h1: 所有设置、默认值和范围
lede: 供查阅使用。点链接可以查看说明。
## storage | “设置”页：录像保存位置
| 设置 | 默认值 | 范围 |
| [文件夹](storage-space#folder) | `Videos\ProSight` | 你有写入权限的文件夹 |
| [录像空间](storage-space#folder) | 扣除留出的空间后，剩余可用空间的一半 | 1 GB 以上 |
| [添加另一块硬盘上的文件夹](several-disks) {P} | 无。新文件夹的初始值为 50 GB | 最多再加 8 个 |
| [空间用满时](storage-space#full) | **删除最旧的录像** | 或**停止录像** |
| [硬盘始终留出](storage-space#folder) | 10 GB | 1 GB 以上 |
| [录像保留](keep-recordings#days) | 3 天。订阅后为空间够用就保留 | 1 到 365 天，或空间够用就保留 {P} |
| [每个文件的长度](keep-recordings#length) | 10 分钟 | 5、10、15、30、60 |
## movement | “设置”页：移动
| 设置 | 默认值 | 范围 |
| [保留移动之前](movement#before-after) | 5 秒 | 0 到 60 |
| [保留移动之后](movement#before-after) | 10 秒 | 0 到 300 |
| [摄像头看到移动时通知我](notifications#movement) {P} | 关闭 | 开启、关闭 |
| [只通知识别到的目标](notifications#movement) | 开启 | 开启、关闭 |
## detection | “设置”页：人、车辆和动物
| 设置 | 默认值 | 范围 |
| [模型](detection-model) | **标准** | **更准确** {P} |
| [使用显卡](graphics-chip) {P} | 关闭 | 开启、关闭，以及使用哪块显卡 |
| [可占用的处理器时间](detection#processor) | 30% | 5% 到 80% |
## copy | “设置”页：第二份备份 {P}
| 设置 | 默认值 | 范围 |
| [保存第二份备份](second-copy) | 关闭 | 开启、关闭 |
| 文件夹 | 无 | 另一块硬盘，或网络文件夹 |
| 最多占用 | 100 GB | 1 GB 以上 |
| 复制哪些内容 | **人、车辆和动物，以及规则捕捉到的内容** | 或**任何移动** |
## network | “设置”页：家庭网络内观看 {P}
| 设置 | 默认值 | 范围 |
| [允许家里的其他设备观看](network-viewing) | 关闭 | 开启、关闭 |
| [用户名](network-users) | 无 | 最多 40 个字符 |
| 密码 | 无 | 10 到 200 个字符 |
| 权限 | **只能观看**。第一位是管理员 | 两个选项 |
| 摄像头 | **全部，包括以后添加的** | 全部，或其中几台 |
## language | “设置”页：语言

| 设置 | 默认值 | 范围 |
| [语言](first-start#language) | Windows 或浏览器的语言，否则为英文 | English、简体中文、فارسی |

## program | “设置”页：本程序
| 设置 | 默认值 | 范围 |
| [随 Windows 启动并在后台录像](first-start#autostart) | 关闭 | 开启、关闭 |
## camera | 摄像头的设置
| 设置 | 默认值 | 范围 |
| [录像](recording-modes) | **事件录像** | 事件、全天、时间表 {P}、不录像 |
| [时间](recording-schedule) {P} | 周一到周五 18:00 到 08:00 | 最多 50 个时间段 |
| [什么算作事件](recording-modes#what-counts) | **任何移动** | 两个选项 |
| [录制声音](recording-modes#sound) | 开启 | 开启、关闭 |
| [在时间轴上标出移动](movement#mark) | 开启 | 开启、关闭 |
| [摄像头被遮挡…时通知我](covered-or-moved-camera) | 开启 | 开启、关闭 |
| [同时记录摄像头自己发现的情况](camera-events) | 关闭 | 开启、关闭 |
| [移动灵敏度](movement#sensitivity) | 50 | 1 到 100 |
| [识别什么](detection#camera) | 人、车辆 | 人、车辆、动物 |
| [需要的把握程度](detection#sure) | 50% | 20% 到 95% |
| [录像保存到](keep-recordings#one-camera) {P} | 第一个文件夹 | 你添加的文件夹 |
| [最多占用](keep-recordings#one-camera) {P} | 按文件夹的上限 | 以 GB 为单位的数值 |
| [保留](keep-recordings#one-camera) {P} | 与所有摄像头相同 | 1 到 3650 天 |
| [ONVIF 端口](camera-settings#connection) | 查找到的值 | 1 到 65535 |
## rules | 安防规则 {P}
| 规则 | 默认值 | 范围 |
| [区域](zone) | 在里面，人和车辆 | 在里面、进入、离开 |
| [警戒线](line) | 双向，人和车辆 | 双向、朝 A 方向、朝 B 方向 |
| [滞留过久](staying-too-long) | 60 秒，人 | 1 到 86400 秒 |
| [禁停区](no-parking-zone) | 5 分钟，车辆 | 1 到 1440 分钟 |
| [人数过多](too-many-people) | 多于 5 人，持续 10 秒 | 1 到 100 人，1 到 86400 秒 |
| [计数线](counting-line) | 人 | 进和出可以对调 |
| 区域的角 | | 3 到 20 个 |
| 生效时间 | 任何时间 | 最多 50 个时间段 |
## live | “实时”页和“计数”页
| 设置 | 默认值 | 范围 |
| [布局](layouts) | **自动** | 2 × 2、3 × 3、4 × 4、一大多小 {P} |
| [自动翻页](layouts#move-on) {P} | **从不** | 5、10、20、30、60 秒 |
| [清零时间](counting-page#settings) {P} | 4:00 | 任何时间 |
| [通知我：超过…在里面时](counting-page#settings) {P} | 关闭 | 从 1 开始 |
## limits | 上限
| 项目 | 上限 |
| 摄像头 | 4 台，订阅后 32 台 {P} |
| 同时回放的摄像头 | 1 台，订阅后 4 台 {P} |
| 一台摄像头上的规则 | 16 条 {P} |
| 放大 | 8 倍 |
| 片段 | 10 秒到 24 小时 {P} |
| 从不录像的摄像头的事件 | 保留 30 天 |
| 问题 | 保留 90 天 |
| 有订阅时不连互联网 | 14 天 |
