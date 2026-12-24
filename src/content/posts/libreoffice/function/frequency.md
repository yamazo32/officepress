---
title: 'FREQUENCY｜配列の度数分布'
slug: 'frequency'
permalink: '/libreoffice/function/frequency/'
pubDate: '2010-11-05T09:00:27+09:00'
updatedDate: '2021-10-17T18:33:47+09:00'
firstImage: '/images/uploads/calc/calc-frequency-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '行列｜calc'
    slug: 'procession-calc'
seo:
  title: 'FREQUENCY｜度数分布【LibreOffice,OpenOffice】'
  keywords: 'FREQUENCY,度数分布,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データの頻度分布を1列の行列で返えします

#### FREQUENCY(データ; 区間)

- データ：検査の対象となる範囲。
- 区間：データを区切る期間。

## 問題

![](/images/uploads/calc/calc-frequency-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsZlViVDVKM2lIeFk/view?usp=sharing&resourcekey=0-3Va1507shMj6f47g8BPuBQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

仕入金額の度数分布を求める。

## 回答

![](/images/uploads/calc/calc-frequency-wzd.jpg)

1.  セル「F3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「行列」、関数「FREQUENCY」を選択。
4.  データには、データ範囲であるセル<kbd>C3:C32</kbd>と入力。
5.  区間には、データを区切る範囲であるセル<kbd>E3:E9</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-frequency-rlt.jpg)
<span class="text-danger">※編集や削除をするときは、結果が表示されているセルすべてを選択し行う。</span>
