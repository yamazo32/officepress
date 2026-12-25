---
title: 'DCOUNT｜データベースから条件を満たすレコード中でセル内が数値の個数'
slug: 'dcount-spread'
permalink: '/googledocs/function-spread/dcount-spread/'
pubDate: '2014-11-09T09:00:12+09:00'
updatedDate: '2018-04-02T18:13:23+09:00'
firstImage: '/images/uploads/spreadsheet/spread-dcount-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: 'データベース｜spread'
    slug: 'db-spread'
seo:
  title: 'DCOUNT｜データベースから条件を満たすレコード中でセル内が数値の個数【スプレッドシート,GoogleDocs】'
  keywords: 'DCOUNT,カウント,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### SQL に似たクエリを使用して、データベースの表形式の配列または範囲から選択した数値の個数をカウントします。

#### DCOUNT(データベース, フィールド, 条件)

- データベース：検証するデータを含む配列または範囲で、1 行目に各列の値に対するラベルを含む形式とします。
- フィールド：抽出して処理する値を含むデータベース内の列を指定します。
  - フィールドには、データベースの 1 行目の列見出しと対応するテキスト ラベルか、検証対象の列を示す番号（1 列目の値は 1）を指定します。
- 条件：処理前にデータベースの値をフィルタするためのゼロ以上の条件を含む配列または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-dcount-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1ngQCGTmi9NuKpN4qV1vtxhRqsJ8ddXO9eCAMEt00Ays/edit?usp=sharing)】</span>

身長が170cm以上の人数を調べる

## 回答

![](/images/uploads/spreadsheet/spread-dcount-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  <kbd>\=dcount</kbd>と入力し「Enter」。
3.  データベースには、ラベル（見出し）を含むセル範囲<kbd>B3:E8</kbd>と入力。
4.  フィールドには、調べる対象のラベル（見出し）であるセル<kbd>D3</kbd>と入力。
5.  条件には、検索条件を入力したセル範囲<kbd>G3:G4</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-dcount-rlt.jpg)
