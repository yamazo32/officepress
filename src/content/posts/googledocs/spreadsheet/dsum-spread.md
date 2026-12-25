---
title: 'DSUM｜複数の条件を満たすセルの合計'
slug: 'dsum-spread'
permalink: '/googledocs/function-spread/dsum-spread/'
pubDate: '2014-11-14T09:00:30+09:00'
updatedDate: '2018-04-03T09:22:32+09:00'
firstImage: '/images/uploads/spreadsheet/spread-dsum-qes.jpg'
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
  title: 'DSUM｜表形式の範囲に含まれる値の合計【スプレッドシート,GoogleDocs】'
  keywords: 'DSUM,合計,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### SQL に似たクエリを使用して、データベースの表形式の配列または範囲から選択した値の合計を返します。

#### DSUM(データベース, フィールド, 条件)

- データベース：検証するデータを含む配列または範囲で、1 行目に各列の値に対するラベルを含む形式とします。
- フィールド：抽出して処理する値を含むデータベース内の列を指定します。
  - フィールドには、データベースの 1 行目の列見出しと対応するテキスト ラベルか、検証対象の列を示す番号（1 列目の値は 1）を指定します。
- 条件：処理前にデータベースの値をフィルタするためのゼロ以上の条件を含む配列または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-dsum-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1Du84mVbve7KTw8JgzBCS7NJg3xIsJCtDvOk4stN2R88/edit?usp=sharing)】</span>

データの中から「ジーンズ」と「ステテコ」の合計金額を求める。

## 回答

![](/images/uploads/spreadsheet/spread-dsum-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  <kbd>\=dsum</kbd>と入力し「Enter」。
3.  データベースには、データの含まれるセル範囲<kbd>B2:D9</kbd>と入力。
4.  フィールドには、金額を求めるので、見出しとなるセル<kbd>D2</kbd>と入力。<br/>
    ※データ表が3列目なので<kbd>3</kbd>と入力しても良い。
5.  条件には、検索条件が含まれるセル範囲<kbd>F2:F4</kbd>を入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-dsum-rlt.jpg)
