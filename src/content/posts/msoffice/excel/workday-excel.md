---
title: 'WORKDAY｜開始日からの就業日数'
slug: 'workday-excel'
permalink: '/msoffice/function-excel/workday-excel/'
pubDate: '2015-09-19T09:00:00+09:00'
updatedDate: '2021-10-17T19:26:32+09:00'
firstImage: '/images/uploads/excel/excel-workday-qes.jpg'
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
  title: 'WORKDAY｜開始日からの就業日数【Excel】'
  keywords: 'WORKDAY,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 開始日から起算して、指定された稼動日数だけ前または後の日付に対応する値を返します。

#### WORKDAY(開始日, 日数, \[祝日\])

- 開始日：起算日を表す日付を指定します。
- 日数：開始日から起算して、週末や祭日を除く週日の日数を指定します。
- \[祝日\]：国民の祝日や夏期休暇など、稼働日数の計算から除外する日付のリストを指定します。

## 問題

![](/images/uploads/excel/excel-workday-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsa0lxOXptRWRxclE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-zUzE18jqNJu6hMF9GiT5AQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

2014年8月1日から、14営業日後の日付を求める。

## 回答

![](/images/uploads/excel/excel-workday-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「WORKDAY」を選択し「OK」。
4.  開始日には、開始日のあるセル<kbd>B3</kbd>と入力。
5.  日数には、営業日データのあるセル<kbd>C3</kbd>と入力。
6.  祝日には、祭日リストのあるセル範囲<kbd>$G$3:$G$17</kbd>と入力し「OK」。

※オートフィルを利用するため、祝日の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/excel/excel-workday-rlt.jpg)
