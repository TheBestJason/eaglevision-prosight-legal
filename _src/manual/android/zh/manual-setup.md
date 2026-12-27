t: ProSight手动设置摄像头：端口、路径和登录
d: ProSight手动设置页面的每个输入框：品牌预设、IP地址、端口、视频流路径、路径中的登录信息、麦克风、扬声器和连接测试。
h1: 手动设置（高级）
lede: 摄像头地址的每个部分都有单独的输入框，输入时会显示完整的地址。

## open | 打开页面

在配对页面点**Manual setup (advanced)**（手动设置，高级）。

![manual-setup.jpg] 手动设置

## fields | 输入框

| 输入框 | 填写内容 |
| Fill from a brand preset (optional)（使用品牌预设，可选） | 选择厂商，会自动填好端口和常用路径。之后两项都可以修改。 |
| Name（名称） | 在实时画面和提醒里显示的名称 |
| IP address（IP地址） | 摄像头的地址，例如`192.168.1.64` |
| Port（端口） | 554，除非摄像头使用其他端口 |
| Stream path（视频流路径） | 地址后面的部分，例如`/stream1`。选好品牌后，点三个点的按钮可以看到该品牌使用的其他路径。 |
| Username、Password（用户名、密码） | 摄像头的登录信息。**SHOW**（显示）和**HIDE**（隐藏）用来显示或隐藏密码。 |

![brand-preset.jpg] 选择品牌预设

## switches | 开关

| 开关 | 什么时候打开 |
| Credentials in the path（路径中包含登录信息） | 用于Hiseeu、Escam和其他Xiongmai摄像头，它们要求把登录信息写在路径里。 |
| Camera has a microphone（摄像头有麦克风） | 摄像头会传送声音。声音检测（Sound detection）需要打开它。 |
| Camera has a speaker（摄像头有扬声器） | 摄像头可以播放声音。打开后可以使用**Talk**（对讲）。 |

## test | 测试并添加

**Stream address**（视频流地址）显示将要使用的完整地址。里面的密码直接可见，请留意身边有没有人。点**Test and add**（测试并添加）：应用会连接摄像头，有应答才会保存。如果没有应答，会显示原因，已填的内容保持不变，你可以改正一处后再试。
