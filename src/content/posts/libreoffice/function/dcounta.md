---
title: 'DCOUNTA｜データベースから条件を満たすレコード中で空白でないセルの個数'
slug: 'dcounta'
permalink: '/libreoffice/function/dcounta/'
pubDate: '2010-10-23T09:00:44+09:00'
updatedDate: '2021-10-17T18:42:36+09:00'
firstImage: '/images/uploads/calc/calc-dcounta-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: 'データベース｜calc'
    slug: 'db-calc'
seo:
  title: 'DCOUNTA｜データベースから条件を満たすレコード中で空白でないセルの個数【LibreOffice,OpenOffice】'
  keywords: 'DCOUNTA,データベース,空白でない,セルの個数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 検索条件を満たす内容のデータ範囲を対象に、空白でないすべてのセルの数を数えます

#### DCOUNTA(データベース; データベースフィールド; 検索条件)

- データベース：データのあるセル範囲。
- データベースフィールド：検索条件をあてはめるデータベースフィールド（列）。
- 検索条件は、検索条件含むセル範囲。

## 問題

![](/images/uploads/calc/calc-dcounta-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsUW91dEZHcmxVQU0/view?usp=sharing&resourcekey=0-rVclRdu4AorwsbAsmRpw0A)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

年齢が25歳以下、または、体重が60kg以下の人数を調べる。

## 回答

![](/images/uploads/calc/calc-dcounta-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「データベース」、関数「DOUNTA」を選択。
4.  データーベースには、ラベル（見出し）を含むセル範囲<kbd>B3:E8</kbd>と入力し。
5.  データーベースフォールドには、調べる対象のラベル（見出し）であるセル<kbd>B3</kbd>と入力。
6.  検索条件には、検索条件を入力したセル範囲<kbd>G3:H5</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-dcounta-rlt.jpg)</span>
