---
title: 'RANK｜データの中の順位'
slug: 'rank-spread'
permalink: '/googledocs/function-spread/rank-spread/'
pubDate: '2015-01-02T09:00:24+09:00'
updatedDate: '2018-04-05T13:16:30+09:00'
firstImage: '/images/uploads/spreadsheet/spread-rank-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '統計｜spread'
    slug: 'statistics-spread'
seo:
  title: 'RANK｜データの中の順位【スプレッドシート,GoogleDocs】'
  keywords: 'RANK,順位,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### データ範囲内で、特定の値の順位を返します。

#### RANK(値, データ, \[降順\])

- 値：順位を特定する値です。
- データ：データが入力されているセル範囲。
- \[降順\]：データ内の値の並べ方を降順または昇順で指定します。省略可。（デフォルトは 0）
  - 0 を指定すると、データ内の最大値が 1 番目となり、1 を指定すると、データ内の最小値が 1 番目となります。

## 問題

![](/images/uploads/spreadsheet/spread-rank-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1fAX9cwG6oKl6MA7MW76s5j00Zz0KsJo2tVG5NEuAJ3o/edit?usp=sharing)】</span>

鈴木一郎さんの全科目の順位を求める。

## 回答

![](/images/uploads/spreadsheet/spread-rank-wzd.jpg)

1.  セル「D11」を選択状態にする。
2.  <kbd>\=rank</kbd>と入力し「Enter」。
3.  値には、鈴木さんの国語の点数データがあるセル<kbd>D4</kbd>と入力。
4.  データには、全体の国語の点数テータがあるセル範囲<kbd>D4:D8</kbd>と入力。
5.  降順には、上からの順位を求めたいので<kbd>0</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-rank-rlt.jpg)
