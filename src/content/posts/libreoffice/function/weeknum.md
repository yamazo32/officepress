---
title: 'WEEKNUM｜日付がその年の第何週目に当たるか'
slug: 'weeknum'
permalink: '/libreoffice/function/weeknum/'
pubDate: '2011-01-16T09:00:15+09:00'
updatedDate: '2021-10-17T17:56:58+09:00'
firstImage: '/images/uploads/calc/calc-weeknum-qes.jpg'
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
  title: 'WEEKNUM｜日付がその年の第何週目に当たるか【LibreOffice,OpenOffice】'
  keywords: 'WEEKNUM,日付がその年の第何週目,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 日付のシリアル値がその年の何週目にあたるかを数値で返します

#### WEEKNUM(数値; モード)

- 数値：日付のシリアル値。
- モード：週の開始曜日。1=日曜日、1以外=月曜日。

## 問題

![](/images/uploads/calc/calc-weeknum-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsRXotY01PbVlqSms/view?usp=sharing&resourcekey=0-TrKLspjE_NjRsUr48_iDfQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各日付が2014年の何週目になるのか？

## 回答

![](/images/uploads/calc/calc-weeknum-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「WEEKNUM」を選択。
4.  数値には、日付データであるセル<kbd>C3</kbd>と入力。
5.  モードには、週の始まりを日曜日である<kbd>1</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-weeknum-rlt.jpg)
