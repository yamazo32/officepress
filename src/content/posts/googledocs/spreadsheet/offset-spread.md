---
title: 'OFFSET｜基準セルから指定された行・列数だけシフトしたセルを参照'
slug: 'offset-spread'
permalink: '/googledocs/function-spread/offset-spread/'
pubDate: '2014-12-24T09:00:00+09:00'
updatedDate: '2018-04-04T20:23:44+09:00'
firstImage: '/images/uploads/spreadsheet/spread-offset-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '参照｜spread'
    slug: 'reference-spread'
seo:
  title: 'OFFSET｜基準セルから指定された行・列数だけシフトしたセルを参照【スプレッドシート,GoogleDocs】'
  keywords: 'OFFSET,範囲参照のオフセット,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 開始セル参照から指定した行数と列数だけシフトした位置にあるセル範囲の参照を返します。

#### OFFSET(セル参照, オフセット行, オフセット列, \[高さ\], \[幅\])

- セル参照：オフセット行とオフセット列を数え始める位置です。
- オフセット行：シフトする行数です。
- オフセット列：シフトする列数です。
- \[高さ\]：オフセットの結果から開始する範囲の高さです。
- \[幅\]：オフセットの結果から開始する範囲の幅です。

※高さと幅は、配列数式で使用する場合以外は無視されます。

## 問題

![](/images/uploads/spreadsheet/spread-offset-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1u9e0qsAqZVQcM8_U0NHFQxLzFU_5dVMOjn1GeVaPskc/edit?usp=sharing)】</span>

指定されたセル参照から特定の行数と列数だけシフトした位置にあるセルの値を求める。

## 回答

![](/images/uploads/spreadsheet/spread-offset-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  <kbd>\=offset</kbd>と入力し「Enter」。
3.  セル参照には、セル<kbd>B2</kbd>と入力。
4.  オフセット行には、シフトさせたい行数<kbd>3</kbd>と入力。
5.  オフセット列には、シフトさせたい列数<kbd>2</kbd>と入力。
6.  高さ・幅は、単独セルを参照したいので省略し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-offset-rlt.jpg)
