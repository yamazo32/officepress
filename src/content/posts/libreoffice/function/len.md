---
title: 'LEN｜文字列の長さを求める'
slug: 'len'
permalink: '/libreoffice/function/len/'
pubDate: '2010-11-21T09:00:12+09:00'
updatedDate: '2021-10-17T18:26:44+09:00'
firstImage: '/images/uploads/calc/calc-len-qes.jpg'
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
  title: 'LEN｜文字列の長さを求める【LibreOffice,OpenOffice】'
  keywords: 'LEN,文字列の長さ,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 文字列の文字数またはバイト数を返します

#### LEN(“テキスト“)

- テキスト：文字数またはバイト数を調べる文字列。

※空白文字や非印刷可能な文字も含めたすべての文字をカウントします。

## 問題

![](/images/uploads/calc/calc-len-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsdDF1Qk1WNUhhWGM/view?usp=sharing&resourcekey=0-ukn1ZZNM04aNPV4Is5MPxw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各文字列の文字数を求める。

## 回答

![](/images/uploads/calc/calc-len-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「LEN」を選択。
4.  テキストには、文字数を調べたいセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-len-rlt.jpg)
