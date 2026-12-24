---
title: 'DGET｜データベースから指定した条件を満たす1つの値'
slug: 'dget-excel'
permalink: '/msoffice/function-excel/dget-excel/'
pubDate: '2015-06-27T09:00:42+09:00'
updatedDate: '2021-10-17T20:24:35+09:00'
firstImage: '/images/uploads/excel/excel-dget-qes.jpg'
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
  title: 'DGET｜データベースから指定した条件を満たす1つの値【EXCEL】'
  keywords: 'DGET,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### データベースの列から指定された条件を満たす 1 つのレコードを抽出します。

#### DGET(データベース, フィールド, 条件)

- データベース：リストまたはデータベースを構成するセル範囲を指定します。
- フィールド：関数の中で使用する列を指定します。
- 条件：指定した条件が設定されているセル範囲を指定します。

## 問題

![](/images/uploads/excel/excel-dget-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsLTJwNy16YjVZWnc/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-rENgE-cykRJb08IfDNdTNg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

データベースの中から「佐藤健介」の各科目の点数を取り出す。

## 回答

![](/images/uploads/excel/excel-dget-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「データベース」、関数「DGET」を選択し「OK」。
4.  データベースには、項目を含めたデータのセル範囲<kbd>$B$3:$I$8</kbd>と入力。
5.  フィールドには、国語のデータを取り出すのでセル<kbd>D3</kbd>と入力。
6.  条件には、検索条件であるセル範囲<kbd>$B$11:$B$12</kbd>と入力し「OK」。

※オートフィルを利用するため、データベースと条件部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/excel/excel-dget-rlt.jpg)
