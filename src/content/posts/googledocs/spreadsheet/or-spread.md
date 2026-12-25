---
title: 'OR｜ORの論理演算子'
slug: 'or-spread'
permalink: '/googledocs/function-spread/or-spread/'
pubDate: '2014-12-25T09:00:08+09:00'
updatedDate: '2018-04-04T20:25:07+09:00'
firstImage: '/images/uploads/spreadsheet/spread-or-qes.jpg'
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
  title: 'OR｜ORの論理演算子【スプレッドシート,GoogleDocs】'
  keywords: 'OR,論理演算子,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### いずれかの引数が論理的に TRUE の場合は TRUE を返します。すべての引数が論理的に FALSE である場合は FALSE を返します。

#### OR(論理式1, \[論理式2, ...\])

- 論理式1：式、論理値 TRUE か FALSE を表す式を含むセルへの参照、または論理値に強制変換できる式です。
- \[論理式2, ...\]：追加の式、論理値 TRUE か FALSE を表す式を含むセルへの参照、または論理値に強制変換できる式です。

## 問題

![](/images/uploads/spreadsheet/spread-or-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1UyeuTKWUX1YnrMTOpmUJzbDpS_ZRXvpjLydpPig0klM/edit?usp=sharing)】</span>

ORによる値1と値2の判定結果を調べる。

## 回答

![](/images/uploads/spreadsheet/spread-or-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=or</kbd>と入力し「Enter」。
3.  論理式1には、<kbd>B3="山"</kbd>と入力。
4.  論理式2には、<kbd>C3="川"</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-or-rlt.jpg)

ご覧のとおり、どちらかに「"山"」または「"川"」があれば場合はTrueを返し、そうでなければFalseを返します。
