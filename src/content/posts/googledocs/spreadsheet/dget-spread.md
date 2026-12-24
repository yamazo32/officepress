---
title: 'DGET｜データベースから指定した条件を満たす1つの値'
slug: 'dget-spread'
permalink: '/googledocs/function-spread/dget-spread/'
pubDate: '2014-11-11T09:00:32+09:00'
updatedDate: '2018-04-03T11:05:43+09:00'
firstImage: '/images/uploads/spreadsheet/spread-dget-qes.jpg'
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
  title: 'DGET｜データベースから指定した条件を満たす1つの値【スプレッドシート,GoogleDocs】'
  keywords: 'DGET,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### SQL に似たクエリを使用して、データベースの表形式の配列または範囲から単一の値を返します。

#### DGET(データベース, フィールド, 条件)

- データベース：検証するデータを含む配列または範囲で、1 行目に各列の値に対するラベルを含む形式とします。
- フィールド：抽出して処理する値を含むデータベース内の列を指定します。
- 条件：処理前にデータベースの値をフィルタするためのゼロ以上の条件を含む配列または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-dget-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/15AnjBAso12QGoX15BtabVNXavx98U6k9JnwLtsggNJ8/edit?usp=sharing)】</span>

データベースの中から「佐藤健介」の各科目の点数を取り出す。

## 回答

![](/images/uploads/spreadsheet/spread-dget-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  <kbd>\=dget</kbd>と入力し「Enter」。
3.  データベースには、項目を含めたデータのセル範囲<kbd>$B$3:$I$8</kbd>と入力。
4.  フィールドには、国語のデータを取り出すのでセル<kbd>D3</kbd>と入力。
5.  条件には、検索条件であるセル範囲<kbd>$B$11:$B$12</kbd>と入力し「Enter」。

※オートフィルを利用するため、データベースと条件部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/spreadsheet/spread-dget-rlt.jpg)
