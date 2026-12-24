---
title: 'WEEKNUM｜日付がその年の第何週目に当たるか'
slug: 'weeknum-excel'
permalink: '/msoffice/function-excel/weeknum-excel/'
pubDate: '2015-09-18T09:00:37+09:00'
updatedDate: '2021-10-17T19:27:02+09:00'
firstImage: '/images/uploads/excel/excel-weeknum-qes.jpg'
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
  title: 'WEEKNUM｜日付がその年の第何週目に当たるか【Excel】'
  keywords: 'WEEKNUM,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 特定の日付が第何週目に当たるかを返します。 たとえば、1 月 1 日を含む週がその年の最初の週で、第 1 週になります。

#### WEEKNUM(シリアル値,\[週の基準\])

- シリアル値：日付を指定します。 日付は、DATE 関数を使って入力するか、他の数式または他の関数の結果として指定します。
- \[週の基準\]：週の始まりを何曜日とするかを数値で指定します。 （デフォルトは 1 ）

## 問題

![](/images/uploads/excel/excel-weeknum-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsd1NTVGNfa3lYTlE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-_RzWYpy_kIl9jlWjJ7yzsA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各日付が2014年の何週目になるのか？

## 回答

![](/images/uploads/excel/excel-weeknum-wzd.jpg)

1.  セル「D4」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「WEEKNUM」を選択し「OK」。
4.  日付には、日付データのあるセル<kbd>C3</kbd>と入力。
5.  種類には、週の始まりを日曜日である<kbd>1</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-weeknum-rlt.jpg)
