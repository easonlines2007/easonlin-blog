---
publish: true
title: Lec 9，10 -  Recursion
description: ""
topic: CS61A - Lin
category: lin
tags: []
order: 9
date: 2026-11-14
---
# inverse cascade
```python
###这是自己第一次写的：
def inverse_cascade(n):
	grow(n//10)
	print(n)
	shrink(n//10)
	
def shrink(n):
	if n > 0:
		print(n)
		shrink(n//10)

def grow(n):
	if n > 0:
		grow(n//10)
		print(n)
```
可以优化成：![截屏2026-11-14 13.19.46.png](</attachments/obsidian-9113783d57a433e1c69c9824.png>)

# tree recursion
斐波那契
![截屏2026-11-14 13.50.45.png](</attachments/obsidian-98d340808b20d1ef9c07d479.png>)

count partition
![截屏2026-11-14 18.44.17.png](</attachments/obsidian-0d00054731f6e4a9bf050d6b.png>)
