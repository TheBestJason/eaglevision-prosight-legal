t: People counting reports and CSV export: ProSight for Windows
d: The Counting page of ProSight for Windows: in and out today, how many are inside, charts by day, week and month, the limit alert, CSV export and deleting.
h1: The Counting page
lede: How many went in and out, how many are probably inside, and how today compares with the day before.
{P} The function in this chapter needs the ProSight subscription.
![counting.png] The Counting page of one place. All numbers are made up.
If nothing is counted yet, the page tells you to draw a [counting line](counting-line) first.
![counting-empty.png] The page before the first line is drawn.
Choose the place at the top if there are several.
## today | Today
![counting-today.png] In, out, and the estimate of who is inside.
| Number | Meaning |
| **In today**, **Out today** | Since midnight |
| **Inside now, estimated** | In minus out since the time at which nobody is inside. Never below 0 |
The number inside drifts during the day, because everybody who was missed stays in it.
## correct | Correct the number inside
1. Count, and choose **Correct**.
2. Type the number, 0 to 100000, and choose **Save**.
![counting-correct.png] Setting the number by hand.
From then on it is counted from your number. The page says when it was corrected.
## chart | Day, week and month
![counting-day.png] One day by the hour. The striped hour was not watched all the time.
![counting-week.png] One week, beginning with Monday.
![counting-month.png] One month by the day.
Green is in, blue is out. **‹** and **›** go to the period before and after. The line below compares with the period before. If the period is still going on, it compares only up to the same time.
**Striped** means that the camera was away, the PC was too busy, or ProSight was not running for part of that time. The numbers are then too low.
## numbers | The numbers as a table
![counting-numbers.png] Numbers opens the same values as a table.
## settings | Settings of the place
![counting-settings.png] The settings and the export at the end of the page.
| Setting | What it does | Default | Range |
| **Nobody is inside at** | The number inside goes back to 0 at this time every day. Choose a time when the place is empty | 4:00 | Any time |
| **Tell me when more than … are inside** | A [notice](notifications), at most every 10 minutes. It does not need notices for movement | Off | From 1 |
## csv | Save as CSV
Choose the first and last day, and **Save as CSV**. The last 30 days are filled in, and up to about two years are possible. The file has one line for each hour and opens in Excel and other programs.
| Column | Content |
| Place, Date, Hour | Where and when |
| Counted | People or vehicles |
| In, Out | The numbers |
| Watched % | How much of the hour was watched |
| State | Whether the hour is complete |
An hour counts as complete if at least 98% of it was watched. Leave out incomplete hours when you compare.
## delete | Delete the numbers
**Delete these numbers** removes all numbers of this place for good. They do not disappear by themselves, and they do not depend on how long recordings are kept.
## ended | When the subscription ends
Counting stops. The numbers already there can still be read.
