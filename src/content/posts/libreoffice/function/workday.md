---
title: 'WORKDAY｜開始日からの就業日数'
slug: 'workday'
permalink: '/libreoffice/function/workday/'
pubDate: '2011-01-18T09:00:26+09:00'
updatedDate: '2021-10-17T17:56:11+09:00'
firstImage: '/images/uploads/calc/calc-workday-qes.jpg'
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
  title: 'WORKDAY｜開始日からの就業日数【LibreOffice,OpenOffice】'
  keywords: 'WORKDAY,指定した稼働日数後の日付,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 開始日から起算して指定された週日の数だけ前または後ろの日付を表すシリアル値を返します

#### WORKDAY(開始日; 週日; 祭日)

- 開始日：起算日の日付。
- 週日：営業日数です。 開始日のあとの結果は正の値、開始日の前の結果は負の値です。
- 祭日：休日データのあるセルの範囲。

## 問題

![](/images/uploads/calc/calc-workday-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsXzZTLVJhTlY3QkU/view?usp=sharing&resourcekey=0-_yuTmbsUWFzdIL135-WaCQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

2014年7月1日から、5営業日後の日付を求める。

## 回答

![](/images/uploads/calc/calc-workday-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「WORKDAY」を選択。
4.  開始日には、開始日のあるセル<kbd>B3</kbd>と入力。
5.  週日には、営業日データのあるセル<kbd>C3</kbd>と入力。
6.  祭日には、祭日リストのあるセル範囲<kbd>$G$3:$G$17</kbd>と入力し「OK」。

※オートフィルを利用するため、データベースと検索条件の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/calc/calc-workday-rlt.jpg)
