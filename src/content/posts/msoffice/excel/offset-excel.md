---
title: 'OFFSET｜基準セルから指定された行・列数だけシフトしたセルを参照'
slug: 'offset-excel'
permalink: '/msoffice/function-excel/offset-excel/'
pubDate: '2015-08-10T09:00:36+09:00'
updatedDate: '2021-10-17T19:48:59+09:00'
firstImage: '/images/uploads/excel/excel-offset-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '検索・行列｜excel'
    slug: 'procession-excel'
seo:
  title: 'OFFSET｜基準セルから指定された行・列数だけシフトしたセルを参照【Excel】'
  keywords: 'OFFSET,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### セルまたはセル範囲から指定された行数と列数だけシフトした位置にあるセル範囲の参照を返します。

#### OFFSET(基準, 行数, 列数, \[高さ\], \[幅\])

- 基準：オフセットの基準となる参照を指定します。
- 行数：基準の左上隅のセルを上方向または下方向へシフトする距離を行数単位で指定します。
- 列数：結果の左上隅のセルを左方向または右方向へシフトする距離を列数単位で指定します。
- \[高さ\]：オフセット参照の行数を指定します。
- \[幅\]：オフセット参照の列数を指定します。

## 問題

![](/images/uploads/excel/excel-offset-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlseUV0YnJ1d3hwa2M/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-jwkyq-fZxm9evZ4YgdynxA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

指定されたセル参照から特定の行数と列数だけシフトした位置にあるセルの値を求める。

## 回答

![](/images/uploads/excel/excel-offset-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索/行列」、関数「OFFSET」を選択し「OK」。
4.  基準には、セル<kbd>B2</kbd>と入力。
5.  行数には、シフトさせたい行数<kbd>3</kbd>と入力。
6.  列数には、シフトさせたい列数<kbd>2</kbd>と入力。
7.  高さ・幅は、単独セルを参照したいので省略し「OK」。

## 結果

![](/images/uploads/excel/excel-offset-rlt.jpg)
