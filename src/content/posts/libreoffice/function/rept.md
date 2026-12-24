---
title: 'REPT｜指定した回数だけテキストを繰り返します'
slug: 'rept'
permalink: '/libreoffice/function/rept/'
pubDate: '2010-12-20T09:00:05+09:00'
updatedDate: '2021-10-17T18:12:30+09:00'
firstImage: '/images/uploads/calc/calc-rept-qes.jpg'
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
  title: 'REPT｜文字列を指定数だけ繰り返す【LibreOffice,OpenOffice】'
  keywords: 'REPT,繰り返す,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 文字列を指定回数繰り返します

#### REPT(“テキスト“; 数値)

- テキスト：繰り数値文字列。
- 数値：文字列を繰り返す回数。

## 問題

![](/images/uploads/calc/calc-rept-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsSUR1VzhiQzVYOFk/view?usp=sharing&resourcekey=0-fmxwnjE3yCrcglTE82eLlQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

洋菓子の評価を★で表す。

## 回答

![](/images/uploads/calc/calc-rept-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「REPT」を選択。
4.  テキストには、繰り返し表示させたい文字列である<kbd>"★"</kbd>と入力。
5.  数値には、繰り返したい回数である数値データのあるセル<kbd>C3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-rept-rlt.jpg)
