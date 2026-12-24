---
title: 'REPLACE｜指定された文字数の文字を置換する'
slug: 'replace'
permalink: '/libreoffice/function/replace/'
pubDate: '2010-12-19T09:00:32+09:00'
updatedDate: '2021-10-17T18:13:02+09:00'
firstImage: '/images/uploads/calc/calc-replace-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '文字列｜calc'
    slug: 'string-calc'
seo:
  title: 'REPLACE｜指定された文字数の文字を置換する【LibreOffice,OpenOffice】'
  keywords: 'REPLACE,文字を置換,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 文字列の一部を、別の文字列に置き換えます

#### REPLACE(“文字列“; 開始位置; 文字数; “置換文字列“)

- 文字列：その一部を置き換える文字列。
- 開始位置：置換文字列を置き換える先頭文字の位置（文字番号）。
- 文字数：置換文字列と置き換える文字列の中の文字数。
- 置換文字列：文字列の一部と置き換える文字列。

## 問題

![](/images/uploads/calc/calc-replace-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsX3p6REpMYnA3YUU/view?usp=sharing&resourcekey=0-kVi3BYCe2Dd5WGLQ3bPsWQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各文字列を、文字の位置と文字数を指定して置換する。

## 回答

![](/images/uploads/calc/calc-replace-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「REPLACE」を選択。
4.  文字列には、置換したい文字列のあるセル<kbd>B3</kbd>と入力。
5.  開始位置には、置換したい文字列の開始位置である<kbd>3</kbd>と入力。
6.  文字数には、置換する文字の数である<kbd>2</kbd>と入力。
7.  置換文字列には、置換後の文字列である<kbd>10</kbd>を入力し「OK」。

もう一つは、「addevent」を「addEvent」にしたいので、<kbd>\=replace(B4,4,1,E)</kbd>と入力し「OK」

## 結果

![](/images/uploads/calc/calc-replace-rlt.jpg)
