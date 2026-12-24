---
title: 'MONTH｜指定された日付に対応する「月」'
slug: 'month'
permalink: '/libreoffice/function/month/'
pubDate: '2010-12-03T09:00:01+09:00'
updatedDate: '2021-10-17T18:21:27+09:00'
firstImage: '/images/uploads/calc/calc-month-qes.jpg'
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
  title: 'MONTH｜シリアル値に対する月【LibreOffice,OpenOffice】'
  keywords: 'MONTH,シリアル値に対する月,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 日付のシリアル値がその年の何月にあたるかを数値（1～12）で返します

#### MONTH(数値)

- 数値：日付のシリアル値。

## 問題

![](/images/uploads/calc/calc-month-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsUjR6VGYwaUdyU28/view?usp=sharing&resourcekey=0-HJjdt7QA9sghAuG_q1zHcA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

生年月日から月（month）を抽出する。

## 回答

![](/images/uploads/calc/calc-month-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「MONTH」を選択。
4.  数値には、月の抽出元となるセル<kbd>C3</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-month-rlt.jpg)
<span class="text-danger">※「セル書式設定」-「表示形式」にて設定変更が必要な場合があります。</span>
