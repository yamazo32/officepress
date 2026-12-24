---
title: 'COMBIN｜組合せの数を求める'
slug: 'combin'
permalink: '/libreoffice/function/combin/'
pubDate: '2010-10-12T08:00:00+09:00'
updatedDate: '2021-10-17T18:52:38+09:00'
firstImage: '/images/uploads/calc/calc-combin-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '数学｜calc'
    slug: 'math-calc'
seo:
  title: 'COMBIN｜組合せの数を求める【LibreOffice,OpenOffice】'
  keywords: 'COMBIN,組合せ,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### n 個のものから r 個取る組み合わせの総数を返します

#### COMBIN(総数n; 抜き取り数r)

- 総数：要素の総数。
- 抜き取り数：一組の組み合わせに含まれる要素の数。

## 問題

  ![](/images/uploads/calc/calc-combin-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlscUZRWXVkX25RWjA/view?usp=sharing&resourcekey=0-roYN3sV0SNxDO60P8tS6mw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各総数から抜取数分とるときの組合せの数を求める。

## 回答

![](/images/uploads/calc/calc-combin-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「COMBIN」を選択。
4.  nには、要素の総数セル<kbd>B3</kbd>を入力。
5.  rには、要素から抜き取る数があるセル<kbd>C3</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-combin-rlt.jpg)
<span>※COMBIN 関数は、通常 nCk と記述して「n 個から k 個選ぶ」と読みます。</span>
