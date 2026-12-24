---
title: 'INDIRECT｜文字列で指定したセル参照'
slug: 'indirect'
permalink: '/libreoffice/function/indirect/'
pubDate: '2010-11-10T09:00:17+09:00'
updatedDate: '2021-10-17T18:31:45+09:00'
firstImage: '/images/uploads/calc/calc-indirect-qes.jpg'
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
  title: 'INDIRECT｜他のセルの参照文字列を介し間接的にセルを指定【LibreOffice,OpenOffice】'
  keywords: 'INDIRECT,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 文字列で参照として入力されるセルの内容を返します

#### INDIRECT(参照; A1)

- 参照：セル参照が文字列で入力されている文字を”A1″の形式で指定。
- A1：参照スタイルが0またはFALSEの場合、R1C1スタイル。 他の値または省略の場合、A1スタイル。

## 問題

![](/images/uploads/calc/calc-indirect-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsMUpWTEF1b1JMVDA/view?usp=sharing&resourcekey=0-wSKlId3Yrt5u5HkyvCTSmw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

セルC9からC11にある文字列を参照し、そのセルのデータを引き出す。

## 回答

![](/images/uploads/calc/calc-indirect-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「INDIRECT」を選択。
4.  参照には、参照文字列のあるセル<kbd>C9</kbd>と入力。
5.  A1は省略し「OK」。

## 結果

![](/images/uploads/calc/calc-indirect-rlt.jpg)
