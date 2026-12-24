---
title: 'NETWORKDAYS｜指定された2つの日付から営業日数を求める'
slug: 'networkdays'
permalink: '/libreoffice/function/networkdays/'
pubDate: '2010-12-06T09:00:49+09:00'
updatedDate: '2021-10-17T18:19:59+09:00'
firstImage: '/images/uploads/calc/calc-networkdays-qes.jpg'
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
  title: 'NETWORKDAYS｜指定された2つの日付から営業日数を求める【LibreOffice,OpenOffice】'
  keywords: 'NETWORKDAYS,営業日数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 開始日から終了日までの期間に含まれる稼働日の日数を返します

#### NETWORKDAYS(開始日; 終了日; 祭日)

- 開始日：対象期間の初日を表す日付。
- 終了日：対象期間の最終日を表す日付。
- 祭日：国民の祝日や有給休暇など、稼働日数の計算から除外する日付のリスト。

## 問題

![](/images/uploads/calc/calc-networkdays-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlscjIzWG9KOU0teGM/view?usp=sharing&resourcekey=0-yypGIk1VtaFMdDJVSTmiXA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

2014年7月の営業日数を求める

## 回答

![](/images/uploads/calc/calc-networkdays-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「NETWORKDAYS」を選択。
4.  開始日には、開始日のセル<kbd>B3</kbd>と入力。
5.  終了日には、終了日のセル<kbd>C3</kbd>と入力。
6.  祭日には、祝日リストであるセル範囲<kbd>B6:B8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-networkdays-rlt.jpg)

7/5が土曜日、7/10と7/21が平日となるので、営業日数が減るのは2日分（7/10,7/21）となる。
