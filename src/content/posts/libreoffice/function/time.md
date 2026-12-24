---
title: 'TIME｜時・分・秒を時刻に変換する'
slug: 'time'
permalink: '/libreoffice/function/time/'
pubDate: '2011-01-06T09:00:08+09:00'
updatedDate: '2021-10-17T18:02:56+09:00'
firstImage: '/images/uploads/calc/calc-time-qes.jpg'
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
  title: 'TIME｜時・分・秒を時刻に変換する【LibreOffice,OpenOffice】'
  keywords: 'TIME,時刻,シリアル値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 指定した時、分、秒を時刻（シリアル値）に変換します。

#### TIME(時, 分, 秒)

- 時：0～23の数値。
- 分：0～59の数値。
- 秒：0～59の数値。

## 問題

![](/images/uploads/calc/calc-time-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsWFExYktuQWRtOWc/view?usp=sharing&resourcekey=0-xRbuV5n_bKGRvqalSkm30g)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

時・分・秒から時刻（time）を表示する。

## 回答

![](/images/uploads/calc/calc-time-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「TIME」を選択。
4.  時には、時データのあるセル<kbd>B3</kbd>と入力。
5.  分には、分データのあるセル<kbd>C3</kbd>と入力。
6.  秒には、秒データのあるセル<kbd>D3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-time-rlt.jpg)
