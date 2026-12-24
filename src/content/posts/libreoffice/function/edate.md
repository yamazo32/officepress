---
title: 'EDATE｜起算日から数ヶ月前または後ろの日付'
slug: 'edate'
permalink: '/libreoffice/function/edate/'
pubDate: '2010-10-30T09:00:54+09:00'
updatedDate: '2021-10-17T18:36:34+09:00'
firstImage: '/images/uploads/calc/calc-edate-qes.jpg'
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
  title: 'EDATE｜起算日から数ヶ月前または後ろの日付【LibreOffice,OpenOffice】'
  keywords: 'EDATE,日付,月数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 開始日から起算して指定された月数だけ前または後の日付に対するシリアル値を返します

#### EDATE(開始日; 月)

- 開始日：起算日を表す日付。
- 月：開始日から起算した前または後の月数。

## 問題

![](/images/uploads/calc/calc-edate-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlseHBPMFlGUWxFTTQ/view?usp=sharing&resourcekey=0-MXSL4SyxUpAkr4vabfF1Yg)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

請求日から2ヵ月後の支払日を求める。

## 回答

![](/images/uploads/calc/calc-edate-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「日付と時刻」、関数「EDATE」を選択。
4.  開始日には、起点となる日付のあるセル<kbd>B3</kbd>と入力。
5.  月には、開始日から2ヵ月後なので<kbd>2</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-edate-rlt.jpg)
<span class="text-danger">※「セル書式設定」-「表示形式」にて設定変更が必要な場合があります。</span>
