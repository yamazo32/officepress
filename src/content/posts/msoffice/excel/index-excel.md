---
title: "INDEX｜行・列番号を指定しデータを取り出す"
slug: "index-excel"
permalink: "/msoffice/function-excel/index-excel/"
pubDate: "2015-07-12T09:00:04+09:00"
updatedDate: "2021-10-17T20:06:08+09:00"
firstImage: "/images/uploads/excel/excel-index-qes.jpg"
parentCategory:
  name: "MicrosoftOffice"
  slug: "msoffice"
childCategory:
  name: "エクセル関数"
  slug: "function-excel"
tags:
  - name: "検索・行列｜excel"
    slug: "procession-excel"
seo:
  title: "INDEX｜行・列番号を指定しデータを取り出す【EXCEL】"
  keywords: "INDEX,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
recommend: true
---

## 構文

### 指定された行と列が交差する位置にある値またはセルの参照を返します。

#### INDEX(配列, 行番号, \[列番号\])

-   配列：セル範囲または配列定数を指定します。
-   行番号：配列の中にあり、値を返す行を数値で指定します
-   \[列番号\]：配列の中にあり、値を返す列を数値で指定します。

## 問題

![](/images/uploads/excel/excel-index-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsWnRlOHA4cFIyQ2s/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-EfslEefXETaW0c5ep6LmvA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

行・列を指定し、商品管理表からデータを取り出す。

## 回答

![](/images/uploads/excel/excel-index-wzd2.jpg)

1.  セル「D11」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索/行列」、関数「INDEX」を選択し「OK」。
4.  配列には、データが含まれるセル範囲<kbd>B3:D7</kbd>と入力。
5.  行番号には、行番号を指定しているセル<kbd>D9</kbd>と入力。
6.  列番号には、列番号を指定しているセル<kbd>D10</kbd>とし「OK」。

## 結果

![](/images/uploads/excel/excel-index-rlt.jpg)
