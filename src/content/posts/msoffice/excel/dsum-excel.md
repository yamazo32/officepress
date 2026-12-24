---
title: 'DSUM｜複数の条件を満たすセルの合計'
slug: 'dsum-excel'
permalink: '/msoffice/function-excel/dsum-excel/'
pubDate: '2015-06-30T09:00:08+09:00'
updatedDate: '2021-10-17T20:23:06+09:00'
firstImage: '/images/uploads/excel/excel-dsum-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: 'データベース｜excel'
    slug: 'db-excel'
seo:
  title: 'DSUM｜複数の条件を満たすセルの合計【EXCEL】'
  keywords: 'DSUM,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### データベースの指定された列を検索し、条件を満たすレコードの合計を返します。

#### DSUM(データベース, フィールド, 条件)

- データベース：リストまたはデータベースを構成するセル範囲を指定します。
- フィールド：関数の中で使用する列を指定します。
- 条件：指定した条件が設定されているセル範囲を指定します。

## 問題

![](/images/uploads/excel/excel-dsum-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsT1hFOUx1WUI3VzA/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-yVFRwD5i0FYLQ73U0LO2Sg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

データの中から「ジーンズ」と「ステテコ」の合計金額を求める。

## 回答

![](/images/uploads/excel/excel-dsum-wzd.jpg)

1.  セル「D13」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「データベース」、関数「DSUM」を選択し「OK」。
4.  データベースには、データの含まれるセル範囲<kbd>B3:D10</kbd>と入力。
5.  フィールドには、金額を求めるので、見出しとなるセル<kbd>D3</kbd>と入力。 ※データ表の3列目なので、<kbd>3</kbd>と入力しても良い。
6.  条件には、検索条件が含まれるセル範囲<kbd>F3:F5</kbd>を入力し「OK」。

## 結果

![](/images/uploads/excel/excel-dsum-rlt.jpg)
