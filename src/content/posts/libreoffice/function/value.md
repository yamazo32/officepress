---
title: 'VALUE｜文字列を数値に変換する'
slug: 'value'
permalink: '/libreoffice/function/value/'
pubDate: '2011-01-13T09:00:33+09:00'
updatedDate: '2021-10-17T17:59:00+09:00'
firstImage: '/images/uploads/calc/calc-value-qes.jpg'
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
  title: 'VALUE｜文字列を数値に変換する【LibreOffice,OpenOffice】'
  keywords: 'VALUE,文字列を数値に変換,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 数値を表す文字列を数値に変換します

#### VALUE(“テキスト“)

- テキスト：数値に変換する文字列。

## 問題

![](/images/uploads/calc/calc-value-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsTmF4Nm9UZ3duYk0/view?usp=sharing&resourcekey=0-Bn1yB8R66dqm98ltLEqC-w)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各文字列を、数値に変換する。

## 回答

![](/images/uploads/calc/calc-value-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「VALUE」を選択。
4.  テキストには、文字列データのあるせセル<kbd>B3</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-value-rlt.jpg)
<span class="text-danger">※指定した引数を日付と解釈した場合でも純粋な数値を返します。</span>
