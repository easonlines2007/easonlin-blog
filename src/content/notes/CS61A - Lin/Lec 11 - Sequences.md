---
publish: true
title: Lec 11 - Sequences
description: ""
topic: CS61A - Lin
category: lin
tags: []
order: 11
date: 2026-11-21
---
# List
![截屏2026-11-14 18.58.01.png](</attachments/obsidian-4b8bb7d4f20b1d7ce60164be.png>)
- list 大小为4，但是由于从0开始，最后一位是odds[3] ,
- list 可以做计算，先求值再计算，计算后的结果作为int，可再次传入list
- list还有以下用法⬇️
```python
>>> pair = [1, 2]
>>> x, y = pair
>>> x
1
>>> y
2
```
![Pasted image 20261114225758.png](</attachments/obsidian-1b1064bb406216b55cfca20f.png>)

# Containers
```python
>>> digits = [1, 8, 2, 8]
>>> 1 in digits
True
>>> 5 not in digits   ==   not(5 in digits)
True
### in 是用来找 元素 的
```

# For Statements
![Pasted image 20261114232303.png](</attachments/obsidian-d5596ea1481cae53aa37abcc.png>)

# Ranges
 - range(-2, 2) 包含 -2, -1, 0, 1.  (左闭右开)
 - 0-index 索引
![Pasted image 20261114232744.png](</attachments/obsidian-d384321572442f901a841d30.png>)

![Pasted image 20261114233117.png](</attachments/obsidian-c6160bad15a10a803a9c08cd.png>) ![Pasted image 20261114233413.png](</attachments/obsidian-a6775cda93a5af7f4273eb84.png>)