---
title: 'COMBIN｜組合せの数を求める'
slug: 'combin-excel'
permalink: '/msoffice/function-excel/combin-excel/'
pubDate: '2015-06-14T09:00:07+09:00'
updatedDate: '2021-10-17T20:32:03+09:00'
firstImage: '/images/uploads/excel/excel-combin-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '数学・三角｜excel'
    slug: 'math-excel'
seo:
  title: 'COMBIN｜組合せの数を求める【EXCEL】'
  keywords: 'COMBIN,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### すべての項目から指定された個数を選択するときの組み合わせの数を返します。

#### COMBIN(総数, \[抜き取り数\])

- 総数：抜き取る対象の全体の数を指定します。
- \[抜き取り数\]：抜き取る組み合わせ 1 組に含まれる項目の数を指定します。

## 問題

![](/images/uploads/excel/excel-combin-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsck1RSm5nZnpxemc/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-K89DoCUNn-f2wxlGKQUfZg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各総数から抜取数分とるときの組合せの数を求める。

## 回答

![](/images/uploads/excel/excel-combin-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学・三角」、関数「COMBIN」を選択し「OK」。
4.  総数には、選択元の標本数であるセル<kbd>B3</kbd>と入力。
5.  抜き取り数には、選択元から抜き取る数があるセル<kbd>C3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-combin-rlt.jpg)

※COMBIN 関数は、通常 nCk と記述して「n 個から k 個選ぶ」と読みます。
