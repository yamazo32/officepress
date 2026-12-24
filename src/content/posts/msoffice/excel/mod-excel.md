---
title: 'MOD｜数値を除数で割った余り（剰余演算子）'
slug: 'mod-excel'
permalink: '/msoffice/function-excel/mod-excel/'
pubDate: '2015-08-05T09:00:34+09:00'
updatedDate: '2021-10-17T19:53:22+09:00'
firstImage: '/images/uploads/excel/excel-mod-qes.jpg'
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
  title: 'MOD｜数値を除数で割った余り（剰余演算子）【Excel】'
  keywords: 'MOD,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 数値を除数で割ったときの剰余を返します。 戻り値は除数と同じ符号になります。

#### MOD(数値, 除数)

- 数値 - 除算の分子となる数値を指定します。
- 除数 - 除算の分母となる数値を指定します。

## 問題

![](/images/uploads/excel/excel-mod-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsb3F1RmtnTmpCVmc/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-I-d-HnSSiI5GRAbARdgfzA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

1,500円のビール券で1本336円のビールを購入可能本数購入したときのおつりは？

## 回答

![](/images/uploads/excel/excel-mod-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学/三角」、関数「MOD」を選択し「OK」。
4.  数値には、割られる数（除数ではない）のセル<kbd>C3</kbd>と入力。
5.  除数には、割る数（除数）のセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-mod-rlt.jpg)
