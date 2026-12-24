---
title: 'FLOOR｜数値を最も近い整数の倍数に切り捨てます'
slug: 'floor'
permalink: '/libreoffice/function/floor/'
pubDate: '2010-11-04T09:00:29+09:00'
updatedDate: '2021-10-17T18:34:10+09:00'
firstImage: '/images/uploads/calc/calc-floor-qes.jpg'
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
  title: 'FLOOR｜数値を最も近い整数の倍数に切り捨てます【LibreOffice,OpenOffice】'
  keywords: 'FLOOR,倍数で切下げ,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 数値を挟む基準値の倍数のうち、小さい方の値を返します。

#### FLOOR(数値; 基準値; モード)

- 数値：計算の対象となる数値。
- 基準値：倍数の基準となる数値。
- モード：対象が負の数の時、ここに0以外の数値を指定すると、数値を挟む基準値の倍数のうち、大きい方の値を返します。

## 問題

![](/images/uploads/calc/calc-floor-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsR043aXQ2Yi1ZZUU/view?usp=sharing&resourcekey=0-8RivKmO8PLvFujHb63Gp9w)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

勤務の実働終了時間を求める。

## 回答

![](/images/uploads/calc/calc-floor-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「FLOOR」を選択。
4.  数値には、実際の終了時間であるセル<kbd>C3</kbd>と入力。
5.  基準値には、切り捨てる基準値のあるセル<kbd>D3</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-floor-rlt.jpg)
