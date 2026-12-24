---
title: 'DCOUNTA｜データベースから条件を満たすレコード中で空白でないセルの個数'
slug: 'dcounta-spread'
permalink: '/googledocs/function-spread/dcounta-spread/'
pubDate: '2014-11-08T09:00:05+09:00'
updatedDate: '2018-04-04T17:09:50+09:00'
firstImage: '/images/uploads/spreadsheet/spread-dcounta-qes.jpg'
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
  title: 'DCOUNTA｜データベースから条件を満たすレコード中で空白でないセルの個数【スプレッドシート,GoogleDocs】'
  keywords: 'DCOUNTA,カウント,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### SQL に似たクエリを使用して、データベースの表形式の配列または範囲から選択した値（テキストを含む）の個数をカウントします。

#### DCOUNTA(データベース, フィールド, 条件)

- データベース - 検証するデータを含む配列または範囲で、1 行目に各列の値に対するラベルを含む形式とします。
- フィールド - 抽出して処理する値を含むデータベース内の列を指定します。
  - フィールドには、データベースの 1 行目の列見出しと対応するテキスト ラベルか、検証対象の列を示す番号（1 列目の値は 1）を指定します。
- 条件 - 処理前にデータベースの値をフィルタするためのゼロ以上の条件を含む配列または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-dcounta-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1vrm9VPiG76p94yV6L4dRI4FOm0rIDPF-tOnBSLC_uN8/edit?usp=sharing)】</span>

年齢が25歳以下、または、体重が60kg以下の人数を調べる

## 回答

![](/images/uploads/spreadsheet/spread-dcounta-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  <kbd>\=dcounta</kbd>と入力し「Enter」。
3.  データベースには、ラベル（見出し）を含むセル範囲<kbd>B3:E8</kbd>と入力。
4.  フィールドには、調べる対象のラベル（見出し）であるセル<kbd>B3</kbd>と入力。
5.  条件には、検索条件を入力したセル範囲<kbd>G3:H5</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-dcounta-rlt.jpg)
