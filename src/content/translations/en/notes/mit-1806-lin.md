---
kind: notes
source: mit-1806-lin
title: MIT 18.06 - Lin
description: 27 pages of MIT 18.06 linear algebra notes on vector spaces, orthogonal projections, determinants, eigenvalues, and similar matrices.
sourceHash: 42fd2745cc6e8e1235487c3100d20d39c6f6e63bf7ef0139632cbfc858baeee8
publish: true
translationMethod: ai-assisted
---

Lecture numbers follow the handwritten originals. The annotated determinant section follows the textbook’s page numbers. Select any scan to open it at full size.

## Vector spaces and linear systems

### Lectures 5–6 · Transposes, permutations, and vector spaces

A permutation matrix satisfies $P^{-1}=P^{\mathsf T}$. The column space $C(A)$ consists of linear combinations of the columns of $A$, and the nullspace $N(A)$ consists of vectors satisfying $Ax=0$.

<div class="note-scan-grid">

[![Scan 01 · Transposes, permutations, and symmetric matrices](/attachments/mit-1806-lin/01.webp)](/attachments/mit-1806-lin/01.webp)

[![Scan 02 · Vector spaces, subspaces, and the column space](/attachments/mit-1806-lin/02.webp)](/attachments/mit-1806-lin/02.webp)

[![Scan 03 · Subspace intersections and a column-space example](/attachments/mit-1806-lin/03.webp)](/attachments/mit-1806-lin/03.webp)

[![Scan 04 · Definition and closure of the nullspace](/attachments/mit-1806-lin/04.webp)](/attachments/mit-1806-lin/04.webp)

</div>

### Lectures 7–8 · Homogeneous and complete solutions

After elimination, use the free variables to construct a nullspace basis. If $b\in C(A)$, the complete solution to $Ax=b$ is $x=x_p+x_n$, where $x_p$ is a particular solution and $x_n\in N(A)$.

<div class="note-scan-grid">

[![Scan 05 · Lecture 7: pivots, free variables, and special solutions](/attachments/mit-1806-lin/05.webp)](/attachments/mit-1806-lin/05.webp)

[![Scan 06 · Lecture 8: consistency, particular solutions, and the complete solution](/attachments/mit-1806-lin/06.webp)](/attachments/mit-1806-lin/06.webp)

</div>

### Lectures 9–11 and 13 · Bases, dimensions, and the four fundamental subspaces

A basis is linearly independent and spans the whole space. For an $m\times n$ matrix of rank $r$, the column and row spaces both have dimension $r$, while the nullspace and left nullspace have dimensions $n-r$ and $m-r$, respectively.

<div class="note-scan-grid">

[![Scan 07 · Lecture 9: independence, span, basis, and dimension](/attachments/mit-1806-lin/07.webp)](/attachments/mit-1806-lin/07.webp)

[![Scan 08 · Lecture 10: bases and dimensions of the four fundamental subspaces](/attachments/mit-1806-lin/08.webp)](/attachments/mit-1806-lin/08.webp)

[![Scan 09 · Lecture 11: bases of vector spaces and rank-one matrices](/attachments/mit-1806-lin/09.webp)](/attachments/mit-1806-lin/09.webp)

[![Scan 10 · Lecture 13: review of elimination, rank, and the nullspace](/attachments/mit-1806-lin/10.webp)](/attachments/mit-1806-lin/10.webp)

</div>

## Orthogonality, projections, and least squares

### Lectures 14–15 · Orthogonal complements and projections

The nullspace is the orthogonal complement of the row space, and the left nullspace is the orthogonal complement of the column space. When projecting $b$ onto $C(A)$, the residual $b-p$ is orthogonal to $C(A)$.

<div class="note-scan-grid">

[![Scan 11 · Lecture 14: orthogonal vectors, subspaces, and complements](/attachments/mit-1806-lin/11.webp)](/attachments/mit-1806-lin/11.webp)

[![Scan 12 · Lecture 15: projection onto a line and a column space](/attachments/mit-1806-lin/12.webp)](/attachments/mit-1806-lin/12.webp)

</div>

### Lectures 16–17 · Least squares and Gram–Schmidt

A least-squares solution satisfies the normal equations $A^{\mathsf T}A\hat{x}=A^{\mathsf T}b$. When $Q$ has orthonormal columns, the projector onto its column space simplifies to $QQ^{\mathsf T}$.

<div class="note-scan-grid">

[![Scan 13 · Lecture 16: least squares, normal equations, and line fitting](/attachments/mit-1806-lin/13.webp)](/attachments/mit-1806-lin/13.webp)

[![Scan 14 · Lecture 17: orthonormal bases and Gram–Schmidt orthogonalization](/attachments/mit-1806-lin/14.webp)](/attachments/mit-1806-lin/14.webp)

</div>

## Determinants · Annotated textbook pages

Swapping two rows negates the determinant, while adding a multiple of one row to another leaves it unchanged. After eliminating to triangular form, multiply the diagonal entries and account for the signs of row swaps. The scans below cover pages 247–252 of Gilbert Strang’s *Introduction to Linear Algebra*, fifth edition. [Table of contents](https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_TOC.pdf)

<div class="note-scan-grid">

[![Scan 15 · Page 247: determinant overview and invertibility](/attachments/mit-1806-lin/15.webp)](/attachments/mit-1806-lin/15.webp)

[![Scan 16 · Page 248: elimination pivots and row exchanges](/attachments/mit-1806-lin/16.webp)](/attachments/mit-1806-lin/16.webp)

[![Scan 17 · Page 249: three basic properties of determinants](/attachments/mit-1806-lin/17.webp)](/attachments/mit-1806-lin/17.webp)

[![Scan 18 · Page 250: equal rows, row addition, and zero rows](/attachments/mit-1806-lin/18.webp)](/attachments/mit-1806-lin/18.webp)

[![Scan 19 · Page 251: triangular and singular matrices, and the pivot product](/attachments/mit-1806-lin/19.webp)](/attachments/mit-1806-lin/19.webp)

[![Scan 20 · Page 252: the product rule and transposition](/attachments/mit-1806-lin/20.webp)](/attachments/mit-1806-lin/20.webp)

</div>

## Eigenvalues and diagonalization

### Lectures 21–22 · Eigenvectors and matrix powers

Solve $\det(A-\lambda I)=0$ for the eigenvalues, then find the corresponding nonzero eigenvectors. If the eigenvectors form a basis, $A=S\Lambda S^{-1}$ reduces powers of $A$ to powers of a diagonal matrix.

<div class="note-scan-grid">

[![Scan 21 · Lecture 21: eigenvalues, eigenvectors, and projection examples](/attachments/mit-1806-lin/21.webp)](/attachments/mit-1806-lin/21.webp)

[![Scan 22 · Lecture 22: diagonalization, matrix powers, and the Fibonacci sequence](/attachments/mit-1806-lin/22.webp)](/attachments/mit-1806-lin/22.webp)

</div>

### Lecture 23 · Differential equations and the matrix exponential

The constant-coefficient system $u'=Au$ has solution $u(t)=e^{At}u(0)$. When $A$ is diagonalizable, the solution splits into eigenvector components that evolve as $e^{\lambda t}$.

<div class="note-scan-grid">

[![Scan 23 · Lecture 23: matrix exponentials, linear differential equations, and stability](/attachments/mit-1806-lin/23.webp)](/attachments/mit-1806-lin/23.webp)

</div>

## Symmetric, positive definite, and similar matrices

### Lectures 25–26 · Symmetric matrices, complex numbers, and Fourier matrices

A real symmetric matrix can be orthogonally diagonalized. Complex inner products use conjugation, and the normalized Fourier matrix is unitary.

<div class="note-scan-grid">

[![Scan 24 · Lecture 25: real symmetric matrices and orthogonal diagonalization](/attachments/mit-1806-lin/24.webp)](/attachments/mit-1806-lin/24.webp)

[![Scan 25 · Lecture 26: complex inner products, unitary matrices, and the fast Fourier transform](/attachments/mit-1806-lin/25.webp)](/attachments/mit-1806-lin/25.webp)

</div>

### Lectures 27–28 · Positive definiteness and similarity

A real symmetric matrix is positive definite exactly when all its eigenvalues are positive, or equivalently when $x^{\mathsf T}Ax>0$ for every nonzero $x$. Similar matrices share eigenvalues. A repeated eigenvalue may yield too few independent eigenvectors for diagonalization.

<div class="note-scan-grid">

[![Scan 26 · Lecture 27: positive definite matrices, quadratic forms, and the pivot test](/attachments/mit-1806-lin/26.webp)](/attachments/mit-1806-lin/26.webp)

[![Scan 27 · Lecture 28: similarity, repeated eigenvalues, and Jordan form](/attachments/mit-1806-lin/27.webp)](/attachments/mit-1806-lin/27.webp)

</div>
