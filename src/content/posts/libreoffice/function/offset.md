---
title: 'OFFSET｜基準セルから指定された行・列数だけシフトしたセルを参照'
slug: 'offset'
permalink: '/libreoffice/function/offset/'
pubDate: '2010-12-09T09:00:03+09:00'
updatedDate: '2021-10-17T18:18:46+09:00'
firstImage: '/images/uploads/calc/calc-offset-qes.jpg'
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
  title: 'OFFSET｜基準セルから指定された行・列数だけシフトしたセルを参照【LibreOffice,OpenOffice】'
  keywords: 'OFFSET,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 基準セルから指定の行数と列数を移動した位置にあるセルの値を返します。

#### OFFSET(参照; 行数; 列数; 縦; 横)

- 参照：このセルまたはセル範囲から行列数を数えます。
- 行数：参照のセルから上下方向に数える行数。
- 列数：参照のセルから左右方向に数えるれる列数。
- 縦：求めるセル範囲の行数。
- 横：求めるセル範囲の列数。

引数行数と列数は、ゼロまたは負の開始行または列にならないようにします。 引数縦と幅は、ゼロまたは負の行または列数にならないようにします。

## 問題

![](/images/uploads/calc/calc-offset-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsUk5TVXZGZ1p4RUE/view?usp=sharing&resourcekey=0-318BSlqcODxlZeuCFM8A4w)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

指定されたセル参照から特定の行数と列数だけシフトした位置にあるセルの値を求める。

## 回答

![](/images/uploads/calc/calc-offset-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「OFFSET」を選択。
4.  参照には、セル<kbd>B2</kbd>を選択。
5.  行数には、シフトさせたい行数<kbd>3</kbd>を入力。
6.  列数には、シフトさせたい列数<kbd>2</kbd>を入力。
7.  縦・横は、単独セルを参照したいので省略し「OK」。

## 結果

![](/images/uploads/calc/calc-offset-rlt.jpg)
