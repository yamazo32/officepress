---
title: 'EOMONTH｜起算日の前または後の月の最終日'
slug: 'eomonth'
permalink: '/libreoffice/function/eomonth/'
pubDate: '2010-10-29T09:00:14+09:00'
updatedDate: '2021-10-17T18:36:55+09:00'
firstImage: '/images/uploads/calc/calc-eomonth-qes.jpg'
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
  title: 'EOMONTH｜起算日の前または後の月の最終日【LibreOffice,OpenOffice】'
  keywords: 'EOMONTH,数ヵ月後の月末の日付,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 開始日から起算して指定された月数だけ前または後の月の最終日に対応するシリアル値を返します

#### EOMONTH(開始日; 月)

- 開始日：起算日を表す日付。
- 月：開始日から起算した前または後の月数。

## 問題

![](/images/uploads/calc/calc-eomonth-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsNFo4OGZwX243WGM/view?usp=sharing&resourcekey=0-yuMiMn6MghrwDaF2D4xiUw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

請求日から2ヵ月後の月末日付を求める。

## 回答

![](/images/uploads/calc/calc-eomonth-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「EOMONTH」を選択。
4.  開始日には、起点となる日付のあるセル<kbd>B3</kbd>と入力。
5.  月には、開始日から2ヵ月後なので<kbd>2</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-eomonth-rlt.jpg)
<span class="text-danger">※「セル書式設定」-「表示形式」にて設定変更が必要な場合があります。</span>
