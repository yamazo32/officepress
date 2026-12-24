---
title: 'SUBSTITUTE｜文字を検索し置換する'
slug: 'substitute-excel'
permalink: '/msoffice/function-excel/substitute-excel/'
pubDate: '2015-09-03T09:00:49+09:00'
updatedDate: '2021-10-17T19:35:41+09:00'
firstImage: '/images/uploads/excel/excel-substitute-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '文字列操作｜excel'
    slug: 'string-excel'
seo:
  title: 'SUBSTITUTE｜文字を検索し置換する【Excel】'
  keywords: 'SUBSTITUTE,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 文字列中の特定の文字を他の文字に置き換えます

#### SUBSTITUTE(文字列, 検索文字列, 置換文字列, \[置換対象\])

- 文字列：置換される文字を含む文字列。
- 検索文字列：置換される文字列。
- 置換文字列：検索文字列と置換文字列。
- \[置換対象\]：検索文字列に含まれるどの文字列を置換文字列と置き換えるかを指定します。省略可。

## 問題

![](/images/uploads/excel/excel-substitute-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsbXZwWXJtemh5X2s/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-HZrLUgYfAQpWWglaV7pBEw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

旧市町村表示を、新市町村表示に変更する。

## 回答

![](/images/uploads/excel/excel-substitute-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「SUBSTITUTE」を選択し「OK」。
4.  文字列には、置換する文字列のあるセル<kbd>B3</kbd>と入力。
5.  検索文字列には、置換する文字列<kbd>"浦和市"</kbd>と入力。
6.  置換文字列には、置換後の文字列<kbd>"さいたま市"</kbd>と入力し「OK」。

もう一つは、セル「C4」に<kbd>\=substitute(B4,"水沢市","奥州市水沢区")</kbd>と入力。

## 結果

![](/images/uploads/excel/excel-substitute-rlt.jpg)
