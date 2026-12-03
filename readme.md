## MINITASK

1. SEGITIGA

```mermaid

flowchart LR
s@{ shape: sm-circ, label: "start" }
initT@{ shape: rect, label: "t = ''" }
initX@{ shape: rect, label: "x = 5" }
condX@{ shape: diam, label: "x > 0 ?" }

    resetB@{ shape: rect, label: "b = t<br>y = 5" }
    condY@{ shape: diam, label: "y > 5 - x ?" }
    addSpace@{ shape: rect, label: "b += ' '<br>y--" }

    initZ@{ shape: rect, label: "z = 6" }
    condZ@{ shape: diam, label: "z > x ?" }
    addStar@{ shape: rect, label: "b += '* '<br>z--" }

    printB@{ shape: lean-r, label: "b" }
    decX@{ shape: rect, label: "x--" }
    e@{ shape: dbl-circ, label: "end" }

    s --> initT --> initX --> condX
    condX -- Tidak --> e
    condX -- Ya --> resetB --> condY

    condY -- Ya --> addSpace --> condY
    condY -- Tidak --> initZ --> condZ

    condZ -- Ya --> addStar --> condZ
    condZ -- Tidak --> printB --> decX --> condX

```

2.  PERSEGI

```mermaid
flowchart TD
    s@{ shape: sm-circ, label: "start" }
    initX@{ shape: rect, label: "x = 1" }
    condX@{ shape: diam, label: "x <= 5 ?" }

    resetB@{ shape: rect, label: "b = ''<br>y = 1" }
    condY@{ shape: diam, label: "y <= 5 ?" }
    condIf@{ shape: diam, label: "x == 1 || x == 5 ||<br>y == 1 || y == 5 ?" }

    addStar@{ shape: rect, label: "b += '* '" }
    addSpace@{ shape: rect, label: "b += '  '" }
    incY@{ shape: rect, label: "y++" }

    printB@{ shape: lean-r, label: "b" }
    incX@{ shape: rect, label: "x++" }
    e@{ shape: dbl-circ, label: "end" }

    s --> initX --> condX
    condX -- Tidak --> e
    condX -- Ya --> resetB --> condY

    condY -- Ya --> condIf
    condIf -- Ya --> addStar --> incY
    condIf -- Tidak --> addSpace --> incY
    incY --> condY

    condY -- Tidak --> printB --> incX --> condX

```

3.  CHECKBOX

```mermaid
    flowchart TD
    s@{ shape: sm-circ, label: "start" }
    initX@{ shape: rect, label: "x = 1" }
    condX@{ shape: diam, label: "x <= 5 ?" }

        initBY@{ shape: rect, label: "b = ''<br>y = 1" }
        condY@{ shape: diam, label: "y <= 5 ?" }
        condIf@{ shape: diam, label: "x==1 || x==5 ||<br>y==1 || y==5 ||<br>x==y || y==6-x ?" }

        addStar@{ shape: rect, label: "b += '* '" }
        addSpace@{ shape: rect, label: "b += '  '" }
        incY@{ shape: rect, label: "y++" }

        printB@{ shape: lean-r, label: "Cetak b" }
        incX@{ shape: rect, label: "x++" }
        e@{ shape: dbl-circ, label: "end" }

        s --> initX --> condX
        condX -- Tidak --> e
        condX -- Ya --> initBY --> condY

        condY -- Ya --> condIf
        condIf -- Ya --> addStar --> incY
        condIf -- Tidak --> addSpace --> incY
        incY --> condY

        condY -- Tidak --> printB --> incX --> condX
```

4.  SEGITIGA TERBALIK

```mermaid
flowchart TD
    s@{ shape: sm-circ, label: "start" }
    initX@{ shape: rect, label: "x = 5" }
    condX@{ shape: diam, label: "x >= 1 ?" }
    printStar@{ shape: lean-r, label: "'* '.repeat(x)" }
    decX@{ shape: rect, label: "x--" }
    e@{ shape: dbl-circ, label: "end" }

    s --> initX --> condX
    condX -- Tidak --> e
    condX -- Ya --> printStar --> decX --> condX
```
