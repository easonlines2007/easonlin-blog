---
publish: true
title: Lec 14 - Trees【‼️】
description: ""
topic: CS61A - Lin
category: lin
tags: []
order: 14
date: 2026-11-22
---
# Tree abstraction
- label 指的是node 的value![Pasted image 20261121132000.png](</attachments/obsidian-717fda458f5f200279cf104a.png>)

- assert : true 继续执行，false 中断
- type：判断是否类型，返回boolean
![Pasted image 20261122110032.png](</attachments/obsidian-8333ad8b9faa80d948ccc8a8.png>)

# Tree processing
### input or output 是 tree 的 函数 一般本身是 tree递归 的
- 斐波那契树
![Pasted image 20261122110608.png](</attachments/obsidian-0bf6a52704d591017c077336.png>)

- 写tree recursion的基本要义就是 base case + 聚合return
![Pasted image 20261122111157.png](</attachments/obsidian-3f96588f51172740bfa0a90b.png>) 
### 从另一个tree创建tree 的 函数 通常也是递归的
![Pasted image 20261122112559.png](</attachments/obsidian-c1ed9afc2bc17bd65af5e4af.png>)
- increment_leaves
![Pasted image 20261122113447.png](</attachments/obsidian-68c2676edc0ad48bd606629b.png>)
- increment
![Pasted image 20261122113424.png](</attachments/obsidian-70e7f4aa8b757019236900e5.png>)

### Print tree
```python
def print_tree(t, indent=0)
	print(' ' * indent + str(label(t)))
	for b in branches(t)
		print_tree(b, indent+1)
```
![Pasted image 20261122113951.png](</attachments/obsidian-5d9d32cc0cda40424393aa75.png>)

# 递归的两种思路
### 利用返回值
- 求这棵树所有节点的和
```python
def sum_tree(t):
    total = label(t)
    for b in branches(t):
        total += sum_tree(b)
    return total
```
![Pasted image 20261122115035.png](</attachments/obsidian-4e542a87998df7003139c5a6.png>)
![Pasted image 20261122115102.png](</attachments/obsidian-2819a58aadec5b8c29f7281e.png>)
### 信息作为参数下传
- 求根节点到每个叶子节点的路径之和
```python
def path_sums(t, total=0):
    total += label(t)

    if is_leaf(t):
        return [total]

    result = []
    for b in branches(t):
        result += path_sums(b, total)

    return result
```
![Pasted image 20261122115307.png](</attachments/obsidian-d2f8c8a014578f96073aca3c.png>)

### ex: tree sum
![Pasted image 20261122120044.png](</attachments/obsidian-dee55f5ff103ee3e31ac2a5f.png>)

### ex: tree path count
![Pasted image 20261122121647.png](</attachments/obsidian-295e7f8fb0511dede69293a2.png>)