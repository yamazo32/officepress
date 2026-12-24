---
title: 'RANK.EQ｜データの中の順位'
slug: 'rank-eq-excel'
permalink: '/msoffice/function-excel/rank-eq-excel/'
pubDate: '2015-08-20T09:00:01+09:00'
updatedDate: '2021-10-17T19:44:05+09:00'
firstImage: '/images/uploads/excel/excel-rankeq-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '統計｜excel'
    slug: 'statistics-excel'
seo:
  title: 'RANK.EQ｜データの中の順位【Excel】'
  keywords: 'RANK.EQ,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### データ範囲内で、特定の値の順位を返します。 複数の値が同じ順位にあるときは、<span class="text-danger">それらの値の最上位の順位が返されます。</span>

#### RANK.EQ(数値, 範囲, \[順序\])

- 数値：順位を特定する値です。
- 範囲：データが入力されているセル範囲。 範囲に含まれる数値以外の値は無視されます。
- \[順序\]：0を指定するか省略すると降順。0以外の値を指定すると昇順。省略可。

![](/images/uploads/excel/excel-rankeq-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsSzRpNk45ZGNLOEk/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-AZwVjtH0sU1BiBaJ70WuCA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

鈴木一郎さんの全科目の順位を求める。

## 回答

![](/images/uploads/excel/excel-rankeq-wzd.jpg)

1.  セル「D11」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「RANK.AVG」を選択し「OK」。
4.  数値には、鈴木さんの国語の点数データがあるセル<kbd>D4</kbd>と入力。
5.  範囲には、全体の国語の点数テータがあるセル範囲<kbd>D4:D8</kbd>と入力。
6.  順序には、上からの順位を求めたいので<kbd>0</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-rankeq-rlt.jpg)
