---
title: 'YEARS｜経過年数を求める'
slug: 'years'
permalink: '/libreoffice/function/years/'
pubDate: '2011-01-20T09:00:48+09:00'
updatedDate: '2021-10-17T17:54:02+09:00'
firstImage: '/images/uploads/calc/calc-years-qes.jpg'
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
  title: 'YEARS｜経過年数を求める【LibreOffice,OpenOffice】'
  keywords: 'YEARS,経過年数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 2つの日付の間の年数を返します

#### YEARS(開始日; 終了日; 単位)

- 開始日：期間の開始日。
- 終了日：期間の終了日。
- 単位：戻り値の単位種類。単位=0は期間内の年数。単位=1はカレンダーの年。

## 問題

![](/images/uploads/calc/calc-years-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlseGtucnFINVpUbWM/view?usp=sharing&resourcekey=0-0CKKcQmk9KOI1Nj-2rgxzA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

二つの年月日から経過年数を求める。

## 回答

![](/images/uploads/calc/calc-years-wzd.jpg)

1.  セル「F2」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「YEARS」を選択」
4.  開始日には、開始年月日データのあるセル<kbd>B3</kbd>と入力。
5.  終了日には、終了年月日データのあるセル<kbd>C3</kbd>と入力。
6.  単位には、経過年数（満年数）を求めるので<kbd>0</kbd>と入力し「OK」

## 結果

![](/images/uploads/calc/calc-years-rlt.jpg)
