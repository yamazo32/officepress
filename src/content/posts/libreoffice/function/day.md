---
title: 'DAY｜指定された日付に対応する「日」'
slug: 'day'
permalink: '/libreoffice/function/day/'
pubDate: '2010-10-20T09:00:52+09:00'
updatedDate: '2021-10-17T18:44:03+09:00'
firstImage: '/images/uploads/calc/calc-day-qes.jpg'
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
  title: 'DAY｜指定された日付に対応する「日」【LibreOffice,OpenOffice】'
  keywords: 'DAY,シリアル値,日,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 日付のシリアル値がその月の何日にあたるかを数値（1～31）で返します

#### DAY(数値)

- 数値：日付のシリアル値。

## 問題

![](/images/uploads/calc/calc-day-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsc3FtOHY5c0FhTFU/view?usp=sharing&resourcekey=0-joqkEJNqYg1LEYjf0BbqGw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

生年月日から日（day）を抽出する。

## 回答

![](/images/uploads/calc/calc-day-wzd.jpg)

1.  セル「F3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「DAY」を選択。
4.  数値には、日の抽出元となるセル<kbd>C3</kbd>を選択し「OK」。

## 結果

![](/images/uploads/calc/calc-day-rlt.jpg)
<span class="text-danger">※「セル書式設定」-「表示形式」にて設定変更が必要な場合があります。</span>
