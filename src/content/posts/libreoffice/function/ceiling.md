---
title: 'CEILING｜数値を最も近い基準値の倍数に切り上げ'
slug: 'ceiling'
permalink: '/libreoffice/function/ceiling/'
pubDate: '2010-10-07T08:00:01+09:00'
updatedDate: '2021-10-17T18:55:02+09:00'
firstImage: '/images/uploads/calc/calc-ceiling-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '数学｜calc'
    slug: 'math-calc'
seo:
  title: 'CEILING｜数値を最も近い基準値の倍数に切り上げ【LibreOffice,OpenOffice】'
  keywords: 'CEILING,切上げ,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 数値を挟む基準値の倍数のうち、大きい方の値を返します

#### CEILING(数値; 基準値; モード)

- 数値：計算の対象となる数値。
- 基準値：倍数の基準となる数値。
- モード：対象が負の数の場合、ここに0以外の数値を入力すると、数値を挟む基準値の倍数のうち、小さい方の値を返します。

## 問題

![](/images/uploads/calc/calc-ceiling-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsODhQVndqbnpOYkU/view?usp=sharing&resourcekey=0-Qj3ihUVsUwnaF6xzRMBghw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

勤務の実働開始時間を求める。

## 回答

![](/images/uploads/calc/calc-ceiling-wzd.jpg)

1.  セル「E4」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「CEILING」を選択。
4.  数値には、実際の出社時間であるセル<kbd>C4</kbd>を入力。
5.  基準値には、切り上げる基準値のあるセル<kbd>D4</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-ceiling-rlt.jpg)
<span>※結果が時間表示でない場合は、「セルの書式設定」にて変更が必要。</span>
