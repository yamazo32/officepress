---
title: 'AND｜ANDの論理演算子'
slug: 'and'
permalink: '/libreoffice/function/and/'
pubDate: '2010-10-03T08:10:16+09:00'
updatedDate: '2021-10-17T18:56:41+09:00'
firstImage: '/images/uploads/calc/calc-and-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '論理｜Calc'
    slug: 'logic-calc'
seo:
  title: 'AND｜ANDの論理演算子【LibreOffice,OpenOffice】'
  keywords: 'AND,複数条件判定,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### すべての引数がTRUEの場合、TRUEを返します

#### AND(論理値1; 論理値2 …論理値30)

- 論理値1; 論理値2 …論理値30：TRUEかFALSEかを評価する1から30個までの理論値。

## 問題

![](/images/uploads/calc/calc-and-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsbUh4NUZhYmVGNTg/view?usp=sharing&resourcekey=0-ZY0DmSHxpCdXxjV0c494oA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

ANDによる値1と値2の判定結果を調べる。

## 回答

![](/images/uploads/calc/calc-and-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「論理」、関数「AND」を選択。
4.  論理値1には<kbd>B3="山"</kbd>と入力。
5.  論理値2には<kbd>C3="川"</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-and-rlt.jpg)

ご覧のとおり、値1が"山"であり、かつ値2が"川"である場合はTrueを返し、そうでなければFalseを返します。
