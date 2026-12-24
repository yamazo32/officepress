---
title: 'AND｜ANDの論理演算子'
slug: 'and-spread'
permalink: '/googledocs/function-spread/and-spread/'
pubDate: '2014-10-22T09:00:40+09:00'
updatedDate: '2018-04-04T14:49:26+09:00'
firstImage: '/images/uploads/spreadsheet/spread-and-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '論理｜spread'
    slug: 'logic-spread'
seo:
  title: 'AND｜ANDの論理演算子【スプレッドシート,GoogleDocs】'
  keywords: 'AND,論理演算子,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### すべての引数が論理的に TRUE の場合は TRUE を返します。いずれかの引数が論理的に FALSE である場合は FALSE を返します。

#### AND(論理式1, \[論理式2, ...\])

- 論理式1 - 式、論理値 TRUE か FALSE を表す式を含むセルへの参照、または論理値に強制変換できる式です。
- \[論理式2, ...\] - 追加の式、論理値 TRUE か FALSE を表す式を含むセルへの参照、または論理値に強制変換できる式です。

※数字の 0 は論理的に FALSE であり、その他のすべての数字（負の数を含む）は論理的に TRUE となります。

## 問題

![](/images/uploads/spreadsheet/spread-and-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1JSdz5ggEfRbUHf5jNh9GcNAGmirovbiSAf1VV0zVB9Y/edit?usp=sharing)】</span>

ANDによる値1と値2の判定結果を調べる。

## 回答

![](/images/uploads/spreadsheet/spread-and-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=and</kbd>と入力し「Enter」。
3.  論理式1には、<kbd>B3="山"</kbd>と入力。
4.  論理式2には、<kbd>C3="川"</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-and-rlt.jpg)

ご覧のとおり、値1が"山"であり、かつ値2が"川"である場合はTrueを返し、そうでなければFalseを返します。
