---
title: 'OR｜ORの論理演算子'
slug: 'or-excel'
permalink: '/msoffice/function-excel/or-excel/'
pubDate: '2015-08-11T09:00:45+09:00'
updatedDate: '2021-10-17T19:48:37+09:00'
firstImage: '/images/uploads/excel/excel-or-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '論理｜excel'
    slug: 'logic-excel'
seo:
  title: 'OR｜ORの論理演算子【Excel】'
  keywords: 'OR,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### いずれかの引数が TRUE のとき、TRUE を返します。引数がすべて FALSE である場合は、FALSE を返します。

#### OR(論理式1, \[論理式2\], ...)

- 論理式1：TRUE か FALSE かをテストする論理値を指定します。引数は 1 ～ 255 個まで指定できます。
- \[論理式2\]：TRUE か FALSE かをテストする論理値を指定します。引数は 1 ～ 255 個まで指定できます。

## 問題

![](/images/uploads/excel/excel-or-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsU2lVZW1PRXJ6QlE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-NbcsadfxXhZVciqGUkJyCw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

ORによる値1と値2の判定結果を調べる。

## 回答

![](/images/uploads/excel/excel-or-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「論理」、関数「OR」を選択し「OK」。
4.  論理式1には、<kbd>B3="山"</kbd>と入力。
5.  論理式2には、<kbd>C3="川"</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-or-rlt.jpg)

ご覧のとおり、どちらかに「"山"」または「"川"」があれば場合はTrueを返し、そうでなければFalseを返します。
