---
title: 'LEFT｜文字列の左端から指定した文字数だけ取り出す'
slug: 'left'
permalink: '/libreoffice/function/left/'
pubDate: '2010-11-20T09:00:51+09:00'
updatedDate: '2021-10-17T18:27:12+09:00'
firstImage: '/images/uploads/calc/calc-left-qes.jpg'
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
  title: 'LEFT｜文字列の左端から指定した文字数だけ取り出す【LibreOffice,OpenOffice】'
  keywords: 'LEFT,左端,文字数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### テキストの先頭の文字 (複数の文字も可) を返します。

#### LEFT(“テキスト“; 数値)

- テキスト：取り出す文字を含む文字列
- 数値：文字列の左（先頭）から取り出す文字数。このパラメータが指定されていない場合、テキストの一番左 (先頭) の文字だけを返します。

## 問題

![](/images/uploads/calc/calc-left-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsMXQ3Vy16amZ0a2M/view?usp=sharing&resourcekey=0-pM_aT_SvOUTyNgT1mJA4Xg)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

文字列の左端から、3文字を取り出す。

## 回答

![](/images/uploads/calc/calc-left-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「LEFT」を選択し「次へ」。
4.  テキストには、住所データのあるセル<kbd>B3</kbd>を入力。
5.  数値には、左から3文字取り出すので<kbd>3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-left-rlt.jpg)
