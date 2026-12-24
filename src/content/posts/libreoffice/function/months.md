---
title: 'MONTHS｜経過月数を求める'
slug: 'months'
permalink: '/libreoffice/function/months/'
pubDate: '2010-12-04T09:00:47+09:00'
updatedDate: '2021-10-17T18:20:25+09:00'
firstImage: '/images/uploads/calc/calc-months-qes.jpg'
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
  title: 'MONTHS｜経過月数を求める【LibreOffice,OpenOffice】'
  keywords: 'MONTHS,経過月数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 2つの日付の間の月数を返します

#### MONTHS(開始日; 終了日; 単位)

- 開始日は、期間の開始日。
- 終了日は、期間の終了日。
- 単位：戻り値の単位種類。単位=0は期間内の年数。単位=1はカレンダーの年。

## 問題

![](/images/uploads/calc/calc-months-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsOG9wLTR2aUp1Vk0/view?usp=sharing&resourcekey=0-huDzzlQc3bdSGS7yNEVmDw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

二つの年月日から経過月数を求める。

## 回答

![](/images/uploads/calc/calc-months-wzd.jpg)

1.  セル「F3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「MONTHS」を選択。
4.  開始日には、開始年月日データのあるセル<kbd>B3</kbd>と入力。
5.  終了日には、終了年月日データのあるセル<kbd>C3</kbd>と入力。
6.  単位には、経過月数（満月数）を求めるので<kbd>0</kbd>と入力し「OK」

## 結果

![](/images/uploads/calc/calc-months-rlt.jpg)
