---
title: 'TEXT｜数値を文字列に変換する'
slug: 'text'
permalink: '/libreoffice/function/text/'
pubDate: '2011-01-07T09:00:08+09:00'
updatedDate: '2021-10-17T18:02:16+09:00'
firstImage: '/images/uploads/calc/calc-text-qes.jpg'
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
  title: 'TEXT｜数値を文字列に変換する【LibreOffice,OpenOffice】'
  keywords: 'TEXT,数値を文字列に変換,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 指定した書式に従って、数値をテキストに変換します。

#### TEXT(数値, 書式)

- 数値：変換される数値。
- 書式：書式を表す文字列。

## 問題

![](/images/uploads/calc/calc-text-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsMlZ6WWw5bnBhUGM/view?usp=sharing&resourcekey=0-d-BUhZiPix_7OjbWEyrnBg)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各数値を、文字列に変換する

## 回答

![](/images/uploads/calc/calc-text-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「TEXT」を選択。
4.  数値には、数値データのあるセル<kbd>B3</kbd>と入力。
5.  書式には、時間表示を分表示にするため<kbd>"\[m\]"</kbd>と入力し「OK」

## 結果

![](/images/uploads/calc/calc-text-rlt.jpg)
