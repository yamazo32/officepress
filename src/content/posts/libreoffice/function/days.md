---
title: 'DAYS｜経過日数を求める'
slug: 'days'
permalink: '/libreoffice/function/days/'
pubDate: '2010-10-21T09:00:23+09:00'
updatedDate: '2021-10-17T18:43:36+09:00'
firstImage: '/images/uploads/calc/calc-days-qes.jpg'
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
  title: 'DAYS｜経過日数を求める【LibreOffice,OpenOffice】'
  keywords: 'DAYS,経過日数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 2 つの日付の間の日数を返します

#### DAYS(日付2; 日付1)

- 日付2：日数計算のための後の数値。
- 日付1：日数計算のためのはじめの数値。

## 問題

![](/images/uploads/calc/calc-days-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsRlFwTVFpbVBDelU/view?usp=sharing&resourcekey=0-EXMhYRbSY-Kbm7Nr8R_2uQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

二つの年月日から経過日数を求める。

## 回答

![](/images/uploads/calc/calc-days-wzd.jpg)

1.  セル「F4」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「DAYS」を選択。
4.  日付2には、終了年月日データのあるセル<kbd>C3</kbd>と入力。
5.  日付1には、開始年月日データのあるセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-days-rlt.jpg)
<span class="text-danger">※「セル書式設定」-「表示形式」にて設定変更が必要な場合があります。</span>
