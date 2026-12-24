---
title: 'EOMONTH｜起算日の前または後の月の最終日'
slug: 'eomonth-excel'
permalink: '/msoffice/function-excel/eomonth-excel/'
pubDate: '2015-07-02T09:00:21+09:00'
updatedDate: '2021-10-17T20:22:21+09:00'
firstImage: '/images/uploads/excel/excel-eomonth-qes.jpg'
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
  title: 'EOMONTH｜起算日の前または後の月の最終日【EXCEL】'
  keywords: 'EOMONTH,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 開始日から起算して、指定した月だけ前あるいは後の月の最終日に対応するシリアル値を計算します。

#### EOMONTH(開始日, 月)

- 開始日：起算日を表す日付を指定します。日付は、DATE 関数を使って入力するか、他の数式または他の関数の結果を指定します。
- 月：開始日から起算した月数を指定します。正の数を指定すると起算日より後の日付を返し、負の数を指定すると起算日より前の日付を返します。

## 問題

![](/images/uploads/excel/excel-eomonth-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsV1NtNm5vTEVWRE0/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-dzmZTLfNGbdpfvsMGx_1Fw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

請求日から2ヵ月後の月末の日付を求める。

## 回答

![](/images/uploads/excel/excel-eomonth-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「EOMONTH」を選択し「OK」。
4.  開始日には、起点となる日付のあるセル<kbd>B3</kbd>と入力。
5.  月には、開始日から2ヵ月後なので<kbd>2</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-eomonth-rlt.jpg)
<span class="text-danger">※「セル書式設定」-「表示形式」にて設定変更が必要な場合があります。</span>
