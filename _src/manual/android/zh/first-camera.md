t: ProSight快速入门：五分钟配对第一个摄像头
d: ProSight快速入门：在摄像头里打开ONVIF，让应用在Wi-Fi里找到它，用摄像头自己的密码登录，然后就能看到实时画面。
h1: 第一个摄像头
lede: 装好应用后，用最短的步骤看到实时画面。

## steps | 操作步骤

1. 先在厂商自己的应用或网页里设置好摄像头，让它连上你的Wi-Fi并设好密码。
2. 在那里找到名为ONVIF或RTSP的选项并打开。很多摄像头出厂时是关闭的。[摄像头设置指南](https://guides.dimitec.ca/)会告诉你它在哪里。
3. 在ProSight里打开**Devices**（设备）。搜索会自动开始。
4. 在列表里找到摄像头，点**Pair**（配对）。
5. 输入摄像头的用户名和密码，不是ProSight账号的，然后点**Pair**。
6. 等待应用检查视频流。出现**Pairing Success!**（配对成功）时，会告诉你摄像头分到了几号位置。
7. 打开**Live**（实时画面）。

![search-found.jpg] 在网络里找到的摄像头

![live-single.jpg] 实时画面

## not-found | 列表里没有你的摄像头

先点一次**Search again**（重新搜索）。如果还是没有，请看[找不到摄像头](troubleshooting#not-found)，或者用地址添加：[用RTSP地址添加摄像头](add-by-rtsp-url)。

## next | 接下来做什么

- 配对其他摄像头，总共最多八个。
- 在画面里走动一下，确认能收到[移动提醒](motion-alerts)。
- 如果要全天运行，请给设备接上充电器。
