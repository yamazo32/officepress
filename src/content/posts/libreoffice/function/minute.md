---
title: 'MINUTE｜指定された時刻に対する「分」'
slug: 'minute'
permalink: '/libreoffice/function/minute/'
pubDate: '2010-12-01T09:00:48+09:00'
updatedDate: '2021-10-17T18:22:22+09:00'
firstImage: '/images/uploads/calc/calc-minute-qes.jpg'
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
  title: 'MINUTE｜シリアル値に対する分【LibreOffice,OpenOffice】'
  keywords: 'MINUTE,シリアル値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 時刻（シリアル値）から分を取り出す。 戻り値は 0 (分) ～ 59 (分) の範囲の整数となります。

#### MINUTE(数値)

- 数値：時間のシリアル値。

## 問題

![](/images/uploads/calc/calc-minute-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsc2MtVXkzbnA2T3M/view?usp=sharing&resourcekey=0-UlXRKiyGQN3G7vgBXyrlYw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

時間から分（minute）を抽出する。

## 回答

![](/images/uploads/calc/calc-minute-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「MINUTE」を選択。
4.  数値には、時間データのあセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-minute-rlt.jpg)
<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
