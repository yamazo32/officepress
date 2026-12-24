---
title: 'DATE｜年月日に対応するシリアル値'
slug: 'date'
permalink: '/libreoffice/function/date/'
pubDate: '2010-10-19T09:00:04+09:00'
updatedDate: '2021-10-17T18:44:34+09:00'
firstImage: '/images/uploads/calc/calc-date-qes.jpg'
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
  title: 'DATE｜年月日に対応するシリアル値【LibreOffice,OpenOffice】'
  keywords: 'DATE,年月日,シリアル値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 年、月、日で指定された日付を計算し、それをセルの書式設定に従って表示します

#### DATE(年; 月; 日)

- 年：1583～9957、あるいは0～99（オプションで設定された19××または20××）までの整数です。
- 月：1~12までの月の数値。
- 日：1~31までの月の数値。

## 問題

![](/images/uploads/calc/calc-date-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsV0J6cVBoQTNYWlE/view?usp=sharing&resourcekey=0-1DEZQ6qkiA0L28DTF5TR7Q)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

年・月・日データから年月日（date）を表示する。

## 回答

![](/images/uploads/calc/calc-date-wzd.jpg)

1.  セル「F3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「DATE」を選択。
4.  年には、データ（年）のあるセル<kbd>C3</kbd>と入力。
5.  月には、データ（月）のあるセル<kbd>D3</kbd>と入力。
6.  日には、データ（日）のあるセル<kbd>E3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-date-rlt.jpg)
<span>※結果の表記が違う場合、「セルの書式設定」で変更。</span>
