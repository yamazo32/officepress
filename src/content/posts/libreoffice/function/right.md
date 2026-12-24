---
title: 'RIGHT｜文字列の右端から指定した文字数だけ取り出す'
slug: 'right'
permalink: '/libreoffice/function/right/'
pubDate: '2010-12-21T09:00:16+09:00'
updatedDate: '2021-10-17T18:12:06+09:00'
firstImage: '/images/uploads/calc/calc-right-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '文字列｜calc'
    slug: 'string-calc'
seo:
  title: 'RIGHT｜文字列の右端から指定した文字数だけ取り出す【LibreOffice,OpenOffice】'
  keywords: 'RIGHT,右端,取り出す,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### テキストの最後の文字 (複数の文字も可) を返します

#### RIGHT(“テキスト“; 数値)

- テキスト：取り出す文字を含む文字列。
- 数値：取り出す文字数（右からの文字数）。

## 問題

![](/images/uploads/calc/calc-right-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsVGdmN2s4b3ZKdTQ/view?usp=sharing&resourcekey=0-xOD713en4i2Ou3DSO3c1DQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

文字列の右端から、4文字を取り出す。

## 回答

![](/images/uploads/calc/calc-right-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「RIGHT」を選択。
4.  テキストには、取り出すデータのあるセル<kbd>B3</kbd>と入力。
5.  数値には、4文字取り出したいので<kbd>4</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-right-rlt.jpg)
