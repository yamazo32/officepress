---
title: 'DCOUNT｜データベースから条件を満たすレコード中でセル内が数値の個数'
slug: 'dcount-excel'
permalink: '/msoffice/function-excel/dcount-excel/'
pubDate: '2015-06-25T09:00:13+09:00'
updatedDate: '2021-10-17T20:25:36+09:00'
firstImage: '/images/uploads/excel/excel-dcount-qes.jpg'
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
  title: 'DCOUNT｜データベースから条件を満たすレコード中でセル内が数値の個数【EXCEL】'
  keywords: 'DCOUNT,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### データベースの指定された列を検索し、条件を満たすレコードの中で数値が入力されているセルの個数を返します。

#### DCOUNT(データベース, フィールド, 検索条件)

- データベース：リストまたはデータベースを構成するセル範囲を指定します。
- フィールド：関数の中で使用する列を指定します。
- 条件：指定した条件が設定されているセル範囲を指定します。

## 問題

![](/images/uploads/excel/excel-dcount-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsYlZhaERwNTY2YU0/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-8bbQ0XxvIhNYfxYPmwEQzg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

身長が170cm以上の人数を調べる

## 回答

![](/images/uploads/excel/excel-dcount-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「データベース」、関数「DCOUNT」を選択し「OK」。
4.  データベースには、ラベル（見出し）を含むセル範囲<kbd>B3:E8</kbd>と入力。
5.  フィールドには、調べる対象のラベル（見出し）であるセル<kbd>D3</kbd>と入力。
6.  条件には、検索条件を入力したセル範囲<kbd>G3:G4</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-dcount-rlt.jpg)
