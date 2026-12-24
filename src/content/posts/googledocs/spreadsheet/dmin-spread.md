---
title: 'DMIN｜データベースから指定した条件を満たす最小値'
slug: 'dmin-spread'
permalink: '/googledocs/function-spread/dmin-spread/'
pubDate: '2014-11-13T09:00:16+09:00'
updatedDate: '2018-04-03T11:07:51+09:00'
firstImage: '/images/uploads/spreadsheet/spread-dmin-qes.jpg'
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
  title: 'DMIN｜データベースから指定した条件を満たす最小値【スプレッドシート,GoogleDocs】'
  keywords: 'DMIN,最小値,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### SQL に似たクエリを使用して、データベースの表形式の配列または範囲から選択した値の最小値を返します。

#### DMIN(データベース, フィールド, 条件)

- データベース - 検証するデータを含む配列または範囲で、1 行目に各列の値に対するラベルを含む形式とします。
- フィールド - 抽出して処理する値を含むデータベース内の列を指定します。
  - フィールドには、データベースの 1 行目の列見出しと対応するテキスト ラベルか、検証対象の列を示す番号（1 列目の値は 1）を指定します。
- 条件 - 処理前にデータベースの値をフィルタするためのゼロ以上の条件を含む配列または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-dmin-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1s7k-NqFH2fOVwnJoVRh9J9pQnuh_cex3b8e4kifwqlo/edit?usp=sharing)】</span>

2組の各教科の最低点（最小値）を求める。

## 回答

![](/images/uploads/spreadsheet/spread-dmin-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  <kbd>\=dmin</kbd>と入力し「Enter」。
3.  データベースには、データの含まれるセル範囲<kbd>$B$3:$I$8</kbd>と入力。
4.  フィールドには、国語の最低点を求めるので、セル<kbd>D3</kbd>と入力。
5.  条件には、検索条件を入力したセル<kbd>$B$11:$B$12</kbd>と入力し「Enter」。

※オートフィルを利用するため、データベースと条件部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/spreadsheet/spread-dmin-rlt.jpg)
