---
title: 'INDEX｜行・列番号を指定しデータを取り出す'
slug: 'index8'
permalink: '/libreoffice/function/index8/'
pubDate: '2010-11-09T09:00:50+09:00'
updatedDate: '2021-10-17T18:32:05+09:00'
firstImage: '/images/uploads/calc/calc-index-qes.jpg'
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
  title: 'INDEX｜行・列番号を指定しデータを取り出す【LibreOffice,OpenOffice】'
  keywords: 'INDEX,行・列番号,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 指定範囲内で指定したひとつのセルの値を返します

#### INDEX(参照; 行; 列; 範囲)

- 参照：ひとつまたは複数のセル範囲。参照が複数の範囲で構成される場合は、参照または範囲名を引用符で囲みます。
- 行：範囲内での行番号。
- 列：範囲内での列番号。
- 範囲：複数の範囲で指定した場合、その中のひとつを数値を指定。

## 問題

![](/images/uploads/calc/calc-index-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsWko1RERzLXRFLVU/view?usp=sharing&resourcekey=0-61Y3j2x2AKAOoMSV8fnGQw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

行・列を指定し、商品管理表からデータを取り出す。

## 回答

![](/images/uploads/calc/calc-index-wzd.jpg)

1.  セル「D11」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「INDEX」を選択。
4.  参照には、データが含まれるセル範囲<kbd>B3:D7</kbd>と入力。
5.  行番号には、検索したい行番号があるセル<kbd>D9</kbd>と入力。
6.  列番号には、検索したい列番号があるセル<kbd>D10</kbd>と入力。
7.  範囲は、省略し「OK」。

## 結果

![](/images/uploads/calc/calc-index-rlt.jpg)
