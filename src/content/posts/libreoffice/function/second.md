---
title: 'SECOND｜指定された時刻に対する「秒」'
slug: 'second'
permalink: '/libreoffice/function/second/'
pubDate: '2010-12-27T09:00:05+09:00'
updatedDate: '2021-10-17T18:07:45+09:00'
firstImage: '/images/uploads/calc/calc-second-qes.jpg'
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
  title: 'SECOND｜指定された時刻に対する「秒」 【LibreOffice,OpenOffice】'
  keywords: 'SECOND,シリアル値に対する秒,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 時刻（シリアル値）から秒を取り出す。数値（0～59）で返します。

#### SECOND(数値)

- 数値：時間のシリアル値。

## 問題

![](/images/uploads/calc/calc-second-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsWWpPRTBlM2ZOb1U/view?usp=sharing&resourcekey=0-sXeseJUSMF1OA32w88CVCA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

時間から秒（second）を抽出する。

## 回答

![](/images/uploads/calc/calc-second-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「SECOND」を選択。
4.  数値には、時間データのあセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-second-rlt.jpg)
<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
