---
title: 'COLUMN｜指定したセルの列番号を取り出す'
slug: 'column'
permalink: '/libreoffice/function/column/'
pubDate: '2010-10-11T08:00:04+09:00'
updatedDate: '2021-10-17T18:53:07+09:00'
firstImage: '/images/uploads/calc/calc-column-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '表｜calc'
    slug: 'table-calc'
seo:
  title: 'COLUMN｜指定したセルの列番号を取り出す【LibreOffice,OpenOffice】'
  keywords: 'COLUMN,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 指定した範囲の列番号を返します

参照が単一のセルである場合、そのセルの列番号を返します。参照がセル範囲である場合、各セルの列番号からなる 1 行の行列を返します。この場合、数式は行列式として入力されている必要があります。参照がセル範囲であるが、数式が行列式として入力されていない場合、COLUMN 関数はセル範囲にある最初のセルの列番号だけを返します。

#### COLUMN(参照)

- 参照：列番号を調べるセルまたはセル範囲。 １つのセルを指定することもできます。 参照を指定しない場合は、数式が入力されているセルの列番号が返ります。

## 問題

![](/images/uploads/calc/calc-column-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsVXpRR0N2eWZvSkU/view?usp=sharing&resourcekey=0-5TlgdVXdlLXPD2hzA91N7Q)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

セルの列番号を調べる。

## 回答

![](/images/uploads/calc/calc-column-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「COLUMN」を選択。
4.  範囲には、列番号を調べるセル<kbd>C2</kbd>を選択し「OK」。

## 結果

![](/images/uploads/calc/calc-column-rlt.jpg)</span>
