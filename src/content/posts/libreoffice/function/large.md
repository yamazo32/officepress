---
title: 'LARGE｜指定されたデータの中でN番目に大きい要素'
slug: 'large'
permalink: '/libreoffice/function/large/'
pubDate: '2010-11-19T09:00:35+09:00'
updatedDate: '2021-10-17T18:27:35+09:00'
firstImage: '/images/uploads/calc/calc-large-qes.jpg'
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
  title: 'LARGE｜データの中でk番目に大きなデータ【LibreOffice,OpenOffice】'
  keywords: 'LARGE,番目,大きなデータ,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データ範囲内で、大きい方から N 番目のデータを返します

#### LARGE(データ, n)

- データ：データが入力されているセル範囲。
- n：大きい方から数えたときの順位。

## 問題

![](/images/uploads/calc/calc-large-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsaFdJb19TZHdibzA/view?usp=sharing&resourcekey=0-OoWA9LSMzio9T3q-EhovMg)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

テスト結果から各教科の（大きい方から）2番目の点数を抜き出す。

## 回答

![](/images/uploads/calc/calc-large-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「LARGE」を選択。
4.  データには、国語のデータ範囲であるセル<kbd>D4:D8</kbd>と入力。
5.  Kには、点数の高い方から2番目なので<kbd>2</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-large-rlt.jpg)
