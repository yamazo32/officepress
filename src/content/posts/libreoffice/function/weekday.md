---
title: 'WEEKDAY｜指定した日付に対応する曜日'
slug: 'weekday'
permalink: '/libreoffice/function/weekday/'
pubDate: '2011-01-15T09:00:20+09:00'
updatedDate: '2021-10-17T17:58:06+09:00'
firstImage: '/images/uploads/calc/calc-weekday-qes.jpg'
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
  title: 'WEEKDAY｜指定した日付に対応する曜日【LibreOffice,OpenOffice】'
  keywords: 'WEEKDAY,日付から曜日,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 日付のシリアル値が何曜日にあたるかを数値（1～7）で返します。

#### WEEKDAY(数値;タイプ)

- 数値：日付のシリアル値。
- タイプ：曜日の初めを決め算出方法を定めます。
  1.  タイプ = 1 の場合、曜日は日曜から数えられます。
  2.  タイプ = 2 の場合、曜日は月曜 = 1 から数えられます。
  3.  タイプ = 3 の場合、曜日は月曜 = 0 から数えられます。

## 問題

![](/images/uploads/calc/calc-weekday-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsS0xlTVV3NmVDd28/view?usp=sharing&resourcekey=0-MTHvBaoxNn2WC6z9_7jNIA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

日付から曜日に対応する数値を表示する。

## 回答

![](/images/uploads/calc/calc-weekday-wzd.jpg)

1.  セル「C4」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「WEEKDAY」を選択。
4.  数値には、日付データのあるセル<kbd>B4</kbd>と入力。
5.  タイプには、日曜日から数えるタイプである<kbd>1</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-weekday-rlt.jpg)
