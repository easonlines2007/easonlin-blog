---
title: MIT 18.06 - Lin
description: MIT 18.06 线性代数手写笔记，共 27 页，涵盖向量空间、正交投影、行列式、特征值与相似矩阵。
topic: MIT 18.06 - Lin
category: lin
date: 2026-12-03
tags:
  - lineal algebra
status: ready
publish: true
---

讲次沿用原稿编号，带批注的行列式部分按教材页码排列。点击任意扫描图可查看大图。

## 向量空间与线性方程组

### 第 5–6 讲 · 转置、置换与向量空间

置换矩阵满足 $P^{-1}=P^{\mathsf T}$。列空间 $C(A)$ 由矩阵各列的线性组合构成，零空间 $N(A)$ 由满足 $Ax=0$ 的向量构成。

<div class="note-scan-grid">

[![扫描 01 · 转置、置换矩阵与对称矩阵](/attachments/mit-1806-lin/01.webp)](/attachments/mit-1806-lin/01.webp)

[![扫描 02 · 向量空间、子空间与列空间](/attachments/mit-1806-lin/02.webp)](/attachments/mit-1806-lin/02.webp)

[![扫描 03 · 子空间的交集与列空间例题](/attachments/mit-1806-lin/03.webp)](/attachments/mit-1806-lin/03.webp)

[![扫描 04 · 零空间的定义与封闭性](/attachments/mit-1806-lin/04.webp)](/attachments/mit-1806-lin/04.webp)

</div>

### 第 7–8 讲 · 齐次解与通解

消元后，用自由变量构造零空间的一组基。若 $b\in C(A)$，则 $Ax=b$ 的通解可写为 $x=x_p+x_n$，其中 $x_p$ 是一个特解，$x_n\in N(A)$。

<div class="note-scan-grid">

[![扫描 05 · 第 7 讲：主元、自由变量与零空间的特殊解](/attachments/mit-1806-lin/05.webp)](/attachments/mit-1806-lin/05.webp)

[![扫描 06 · 第 8 讲：可解条件、特解与通解](/attachments/mit-1806-lin/06.webp)](/attachments/mit-1806-lin/06.webp)

</div>

### 第 9–11、13 讲 · 基、维数与四个基本子空间

基既线性无关，又张成整个空间。对秩为 $r$ 的 $m\times n$ 矩阵，列空间和行空间的维数都是 $r$，零空间和左零空间的维数分别是 $n-r$ 和 $m-r$。

<div class="note-scan-grid">

[![扫描 07 · 第 9 讲：线性无关、张成、基与维数](/attachments/mit-1806-lin/07.webp)](/attachments/mit-1806-lin/07.webp)

[![扫描 08 · 第 10 讲：四个基本子空间及其基与维数](/attachments/mit-1806-lin/08.webp)](/attachments/mit-1806-lin/08.webp)

[![扫描 09 · 第 11 讲：向量空间的基与秩一矩阵](/attachments/mit-1806-lin/09.webp)](/attachments/mit-1806-lin/09.webp)

[![扫描 10 · 第 13 讲：消元、秩与零空间复习](/attachments/mit-1806-lin/10.webp)](/attachments/mit-1806-lin/10.webp)

</div>

## 正交性、投影与最小二乘

### 第 14–15 讲 · 正交补与投影

零空间与行空间互为正交补，左零空间与列空间互为正交补。把 $b$ 投影到 $C(A)$ 时，残差 $b-p$ 与 $C(A)$ 正交。

<div class="note-scan-grid">

[![扫描 11 · 第 14 讲：正交向量、正交子空间与正交补](/attachments/mit-1806-lin/11.webp)](/attachments/mit-1806-lin/11.webp)

[![扫描 12 · 第 15 讲：向直线和列空间投影](/attachments/mit-1806-lin/12.webp)](/attachments/mit-1806-lin/12.webp)

</div>

### 第 16–17 讲 · 最小二乘与 Gram–Schmidt

最小二乘解满足正规方程 $A^{\mathsf T}A\hat{x}=A^{\mathsf T}b$。若 $Q$ 的列正交归一，则向其列空间的投影矩阵可简化为 $QQ^{\mathsf T}$。

<div class="note-scan-grid">

[![扫描 13 · 第 16 讲：最小二乘、正规方程与直线拟合](/attachments/mit-1806-lin/13.webp)](/attachments/mit-1806-lin/13.webp)

[![扫描 14 · 第 17 讲：正交归一基与 Gram–Schmidt 正交化](/attachments/mit-1806-lin/14.webp)](/attachments/mit-1806-lin/14.webp)

</div>

## 行列式 · 教材批注

交换两行会使行列式变号，将一行的倍数加到另一行上则保持行列式不变。消元到三角矩阵后，用对角线元素的乘积并计入换行符号即可求得行列式。下方批注对应 Gilbert Strang 的《Introduction to Linear Algebra》第 5 版，第 247–252 页。[教材目录](https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_TOC.pdf)

<div class="note-scan-grid">

[![扫描 15 · 第 247 页：行列式概览与矩阵可逆性](/attachments/mit-1806-lin/15.webp)](/attachments/mit-1806-lin/15.webp)

[![扫描 16 · 第 248 页：消元主元与行交换](/attachments/mit-1806-lin/16.webp)](/attachments/mit-1806-lin/16.webp)

[![扫描 17 · 第 249 页：行列式的三个基本性质](/attachments/mit-1806-lin/17.webp)](/attachments/mit-1806-lin/17.webp)

[![扫描 18 · 第 250 页：相同行、行加法与零行](/attachments/mit-1806-lin/18.webp)](/attachments/mit-1806-lin/18.webp)

[![扫描 19 · 第 251 页：三角矩阵、奇异矩阵与主元乘积](/attachments/mit-1806-lin/19.webp)](/attachments/mit-1806-lin/19.webp)

[![扫描 20 · 第 252 页：乘积法则与转置](/attachments/mit-1806-lin/20.webp)](/attachments/mit-1806-lin/20.webp)

</div>

## 特征值与对角化

### 第 21–22 讲 · 特征向量与矩阵幂

先解 $\det(A-\lambda I)=0$ 求特征值，再求对应的非零特征向量。若有一组由特征向量构成的基，则 $A=S\Lambda S^{-1}$，计算矩阵幂可化为对角矩阵的幂。

<div class="note-scan-grid">

[![扫描 21 · 第 21 讲：特征值、特征向量与投影矩阵的例子](/attachments/mit-1806-lin/21.webp)](/attachments/mit-1806-lin/21.webp)

[![扫描 22 · 第 22 讲：对角化、矩阵幂与斐波那契数列](/attachments/mit-1806-lin/22.webp)](/attachments/mit-1806-lin/22.webp)

</div>

### 第 23 讲 · 微分方程与矩阵指数

常系数系统 $u'=Au$ 的解写作 $u(t)=e^{At}u(0)$。若 $A$ 可对角化，可把解拆成按 $e^{\lambda t}$ 演化的特征向量分量。

<div class="note-scan-grid">

[![扫描 23 · 第 23 讲：矩阵指数、常系数微分方程与稳定性](/attachments/mit-1806-lin/23.webp)](/attachments/mit-1806-lin/23.webp)

</div>

## 对称、正定与相似矩阵

### 第 25–26 讲 · 对称矩阵、复数与傅里叶矩阵

实对称矩阵可以正交对角化。复数空间的内积要取共轭，标准化的傅里叶矩阵是酉矩阵。

<div class="note-scan-grid">

[![扫描 24 · 第 25 讲：实对称矩阵及其正交对角化](/attachments/mit-1806-lin/24.webp)](/attachments/mit-1806-lin/24.webp)

[![扫描 25 · 第 26 讲：复数内积、酉矩阵与快速傅里叶变换](/attachments/mit-1806-lin/25.webp)](/attachments/mit-1806-lin/25.webp)

</div>

### 第 27–28 讲 · 正定与相似

实对称矩阵正定等价于其特征值全为正，也等价于 $x^{\mathsf T}Ax>0$ 对每个非零 $x$ 成立。相似矩阵具有相同的特征值，重复特征值可能没有足够多的线性无关特征向量。

<div class="note-scan-grid">

[![扫描 26 · 第 27 讲：正定矩阵、二次型与主元判据](/attachments/mit-1806-lin/26.webp)](/attachments/mit-1806-lin/26.webp)

[![扫描 27 · 第 28 讲：相似变换、重根与 Jordan 形](/attachments/mit-1806-lin/27.webp)](/attachments/mit-1806-lin/27.webp)

</div>
