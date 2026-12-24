---
title: 'DCOUNTA｜データベースから条件を満たすレコード中で空白でないセルの個数'
slug: 'dcounta-excel'
permalink: '/msoffice/function-excel/dcounta-excel/'
pubDate: '2015-06-24T09:00:14+09:00'
updatedDate: '2021-10-17T20:26:01+09:00'
firstImage: '/images/uploads/excel/excel-dcounta-qes.jpg'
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
  title: 'DCOUNTA｜データベースから条件を満たすレコード中で空白でないセルの個数【EXCEL】'
  keywords: 'DCOUNTA,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 条件を満たすレコードの中の空白でないセルの個数を返します。

#### DCOUNTA(データベース, フィールド, 検索条件)

- データベース：リストまたはデータベースを構成するセル範囲を指定します。
- フィールド：関数の中で使用する列を指定します。
- 条件：指定した条件が設定されているセル範囲を指定します。

## 問題

![](/images/uploads/excel/excel-dcounta-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsQ0JldTR0N0hVM0k/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-BBVY8Z4o6nFSVdxsxx6vYQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

年齢が25歳以下、または、体重が60kg以下の人数を調べる

## 回答

![](/images/uploads/excel/excel-dcounta-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「データベース」、関数「DCOUNTA」を選択し「OK」。
4.  データベースには、ラベル（見出し）を含むセル範囲<kbd>B3:E8</kbd>と入力。
5.  フィールドには、調べる対象のラベル（見出し）であるセル<kbd>B3</kbd>と入力。
6.  条件には、検索条件を入力したセル範囲<kbd>G3:H5</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-dcounta-rlt.jpg)
