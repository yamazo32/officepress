---
title: 'NOT｜指定した論理値の逆を返します'
slug: 'not-spread'
permalink: '/googledocs/function-spread/not-spread/'
pubDate: '2014-12-22T09:00:00+09:00'
updatedDate: '2018-04-02T20:23:31+09:00'
firstImage: '/images/uploads/spreadsheet/spread-not-qes.jpg'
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
  title: 'NOT｜指定した論理値の逆を返します【スプレッドシート,GoogleDocs】'
  keywords: 'NOT,論理値の逆,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 論理値の逆を返します。TRUE のとき NOT は FALSE を、FALSE のとき NOT は TRUE を返します。

#### NOT(論理式)

- 論理式：式、または論理値 TRUE か FALSE を表す式を含むセルへの参照です。

## 問題

![](/images/uploads/spreadsheet/spread-not-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1yzJZV7I1UyHcuK3JI-boZhaP_StXhL7t68qjc6hTIVU/edit?usp=sharing)】</span>

NOTによる値1の判定結果を調べる。

## 回答

![](/images/uploads/spreadsheet/spread-not-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=not</kbd>と入力し「Enter」。
3.  論理式には、<kbd>B3="山"</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-not-rlt.jpg)

ご覧のとおり、値1が"山"でなければTrueを返し、そうでなければFalseを返します。
