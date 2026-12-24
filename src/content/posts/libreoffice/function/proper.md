---
title: 'PROPER｜アルファベットの先頭文字を大文字に'
slug: 'proper'
permalink: '/libreoffice/function/proper/'
pubDate: '2010-12-15T09:00:13+09:00'
updatedDate: '2021-10-17T18:14:46+09:00'
firstImage: '/images/uploads/calc/calc-proper-qes.jpg'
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
  title: 'PROPER｜アルファベットの先頭文字を大文字に【LibreOffice,OpenOffice】'
  keywords: 'PROPER,アルファベットの先頭文字,大文字,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 文字列内にあるすべての単語の最初の文字を大文字にします

#### PROPER(“テキスト“)

- テキスト：英単語の先頭文字大文字に変換する文字列。

## 問題

![](/images/uploads/calc/calc-proper-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsUEYxVElUMjNvdms/view?usp=sharing&resourcekey=0-jM6XK-6JpicN_eoNF4dk1w)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各アルファベットの先頭文字をすべて大文字表示にする。

## 回答

![](/images/uploads/calc/calc-proper-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「PROPER」を選択。
4.  テキストには、変換する文字列のあるセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-proper-rlt.jpg)
<span>※人名や土地の名前などの固有名詞で使用するのに便利です。</span>
