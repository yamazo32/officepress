---
title: 'NETWORKDAYS｜指定された2つの日付から営業日数を求める'
slug: 'networkdays-excel'
permalink: '/msoffice/function-excel/networkdays-excel/'
pubDate: '2015-08-07T09:00:41+09:00'
updatedDate: '2021-10-17T19:50:46+09:00'
firstImage: '/images/uploads/excel/excel-networkdays-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '日付・時刻｜excel'
    slug: 'date-excel'
seo:
  title: 'NETWORKDAYS｜指定された2つの日付から営業日数を求める【Excel】'
  keywords: 'NETWORKDAYS,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 開始日から終了日までの期間に含まれる稼動日の日数を返します。 稼働日とは、土曜、日曜、および指定された休日を除く日のことです。

#### NETWORKDAYS(開始日, 終了日, \[祭日\])

- 開始日：対象期間の最終日を表す日付を指定します。
- 終了日：対象期間の最終日を表す日付を指定します。
- \[祭日\]：国民の祝日や夏期休暇など、稼動日数の計算から除外する日付の任意の範囲を指定します。日付を含む一連のセルか、日付を示すシリアル値の配列定数を指定できます。

## 問題

![](/images/uploads/excel/excel-networkdays-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsbF9FU0VBY0ZpLUU/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-Y4iUr9hsqK2u_7Y8JLca1A&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

2014年7月の営業日数を求める

## 回答

![](/images/uploads/excel/excel-networkdays-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「NETWORKDAYS」を選択し「OK」。
4.  開始日には、開始日となるセル<kbd>B3</kbd>と入力。
5.  終了日には、終了日となるセル<kbd>C3</kbd>と入力。
6.  祭日には、祝日リストであるセル範囲<kbd>B6:B8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-networkdays-rlt.jpg)

7/5が土曜日、7/10と7/21が平日となるので、営業日数が減るのは2日分（7/10,7/21）となる。
