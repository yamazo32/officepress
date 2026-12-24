---
title: 'HOUR｜指定された時刻に対する「時」'
slug: 'hour'
permalink: '/libreoffice/function/hour/'
pubDate: '2010-11-07T09:00:39+09:00'
updatedDate: '2021-10-17T18:33:05+09:00'
firstImage: '/images/uploads/calc/calc-hour-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '日付と時刻｜calc'
    slug: 'date-calc'
seo:
  title: 'HOUR｜指定された時刻に対する「時」【LibreOffice,OpenOffice】'
  keywords: 'HOUR,シリアル値,時,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 時刻（シリアル値）から時を取り出す。 戻り値は 0 (午前 0 時) ～ 23 (午後 11 時) の範囲の整数となります。

#### HOUR(数値)

- 数値：時間のシリアル値。

## 問題

![](/images/uploads/calc/calc-hour-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsV0JkLTJ2RUNZeXc/view?usp=sharing&resourcekey=0-4BMfiRBOK0NB6dGxF76P8Q)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

時間から時（hour）を抽出する。

## 回答

![](/images/uploads/calc/calc-hour-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「HOUR」を選択。
4.  数値には、時刻データのあるセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-hour-rlt.jpg)
<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
