---
title: 'AND｜ANDの論理演算子'
slug: 'and-excel'
permalink: '/msoffice/function-excel/and-excel/'
pubDate: '2015-06-05T09:00:09+09:00'
updatedDate: '2021-10-17T20:36:22+09:00'
firstImage: '/images/uploads/excel/excel-and-qes.jpg'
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
  title: 'AND｜ANDの論理演算子【EXCEL】'
  keywords: 'AND,論理演算子,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### すべての引数が TRUE のとき、TRUEを返します。

#### AND(論理式1, \[論理式2\], ...)

- 論理式1：TRUE または FALSE になる論理式を指定できます。引数には論理値、配列、または参照を指定します。
- \[論理式2\], ...：TRUE または FALSE になる最大 225 個の論理式を指定できます。引数には論理値、配列、または参照を指定します。

## 問題

![](/images/uploads/excel/excel-and-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsWkk2c1FvWklHX1k/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-dqNjS4rIUiXVJgPGo0xdXQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

ANDによる値1と値2の判定結果を調べる。

## 回答

![](/images/uploads/excel/excel-and-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「論理」、関数「AND」を選択し「OK」。
4.  論理式1には、<kbd>B3="山"</kbd>と入力。
5.  論理式2には、<kbd>C3="川"</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-and-rlt.jpg)

ご覧のとおり、論理式1が"山"であり、かつ論理式2が"川"である場合はTrueを返し、そうでなければFalseを返します。
