---
title: 'SMALL｜指定されたデータの中でN番目に小さい要素'
slug: 'small'
permalink: '/libreoffice/function/small/'
pubDate: '2010-12-30T09:00:02+09:00'
updatedDate: '2021-10-17T18:06:24+09:00'
firstImage: '/images/uploads/calc/calc-small-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '統計｜calc'
    slug: 'statistics-calc'
seo:
  title: 'SMALL｜指定されたデータの中でK番目に小さい要素【LibreOffice,OpenOffice】'
  keywords: 'SMALL,データの中でn番目に小さなデータ,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データ範囲内で、小さい方から N 番目のデータを返します

#### SMALL(データ, ｎ)

- データ：データが入力されているセル範囲。
- ｎ：小さい方から数えたときの順位。

## 問題

![](/images/uploads/calc/calc-small-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsSkVjNzEySHNGaTA/view?usp=sharing&resourcekey=0-73dwziDM_tX2uogQF3fGTA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

テスト結果から各教科の（小さい方から）2番目の点数を抜き出す。

## 回答

![](/images/uploads/calc/calc-small-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「SMALL」を選択。
4.  データには、国語のデータ範囲であるセル<kbd>D4:D8</kbd>と入力。
5.  Kには点数の低い方から2番目なので<kbd>2</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-small-rlt.jpg)
