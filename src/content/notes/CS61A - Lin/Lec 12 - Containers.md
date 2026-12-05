---
publish: true
title: Lec 12 - Containers
description: ""
topic: CS61A - Lin
category: lin
tags: []
order: 12
date: 2026-11-18
---
# list的嵌套
![Pasted image 20261118154958.png](</attachments/obsidian-a54e9f5c7e3fbc23f409aacc.png>)
# slicing operator
- 对于数组的取出比 for 更方便， 创造了一个新的 list
![Pasted image 20261118155218.png](</attachments/obsidian-248f11a18f7e1d420b679a02.png>)

# Sequence Aggregation 聚合
```python
sum(interable[, start])  -> value
```
- start 可选，可用于起始数值/类型提供
- 不能聚合字符串或不同类型
![Pasted image 20261118155822.png](</attachments/obsidian-32e21ebe8b33255502486e21.png>)

```python
max(iterable[, key=func])  -> value
```
- key是调用的func
![Pasted image 20261118160142.png](</attachments/obsidian-4e04e6261fc19efbb8108625.png>)

```python
all(iterable) -> bool
```
![Pasted image 20261118160349.png](</attachments/obsidian-28b156ad8ad9226599f6416a.png>)

# Strings
 - \n 只占一个字符
 ![Pasted image 20261118163718.png](</attachments/obsidian-59f2478cd3cf797980ccde4e.png>)
# Dictionary
- 把value 绑定到 key 上
- 可通过key 查找value， 不能value 找key
- 本质是key 的序列
- value 也可以是个 list
- key 不能是list / dictionary
- 不能对两个key同时赋不同的value 
![Pasted image 20261118164254.png](</attachments/obsidian-c9fba2e23e1af428b530239c.png>) 
![Pasted image 20261118183027.png](</attachments/obsidian-a0ad337117b052e6f9a16e41.png>)
![Pasted image 20261118183015.png](</attachments/obsidian-e4f014671be30e41288c0fbd.png>)
