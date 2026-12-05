---
publish: true
title: Lec 7,8 - Functional Abstraction, Function Examples
description: ""
topic: CS61A - Lin
category: lin
tags: []
order: 7
date: 2026-11-09
---
# lambda 的 环境图
![截屏2026-11-08 16.25.41.png](</attachments/obsidian-093881a214157de2831b18f0.png>)

# Return
|               |                     |
| ------------- | ------------------- |
| `break`       | 结束当前循环              |
| `continue`    | 跳过本轮，继续下一轮循环        |
| `return`      | 立即结束整个函数            |
| `return None` | 立即结束整个函数，并返回 `None` |
# print
```python
>>>print(print(5))
>>>5
>>>None
```

# trace装饰器
- 修饰器可以理解为 func A = 修饰（func A）
![截屏2026-11-09 17.14.12.png](</attachments/obsidian-191b7002c0f741a61e51c316.png>)![截屏2026-11-09 17.14.58.png](</attachments/obsidian-e52d135f08bac010cb6748d1.png>)