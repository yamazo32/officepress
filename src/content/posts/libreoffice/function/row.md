---
title: 'ROW｜指定したセルの行番号を取り出す'
slug: 'row'
permalink: '/libreoffice/function/row/'
pubDate: '2010-12-25T09:00:25+09:00'
updatedDate: '2021-10-17T18:08:51+09:00'
firstImage: '/images/uploads/calc/calc-row-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '表｜calc'
    slug: 'table-calc'
seo:
  title: 'ROW｜指定したセルの行番号を取り出す 【LibreOffice,OpenOffice】'
  keywords: 'ROW,行番号を取り出す,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 指定したセルまたはセル範囲の行番号を返します

参照が単一のセルの場合、そのセルの行番号を返します。参照がセル範囲の場合、各セルの行番号からなる 1 列の行列を返します。この場合、数式を行列式として入力する必要があります。参照がセル範囲であるが、数式を行列式として入力しない場合、ROW 関数はセル範囲にある最初のセルの行番号だけを返します。

#### ROW(参照)

- 参照：行番号を調べるセルまたはセル範囲。（デフォルトは数式を入力したセル）

## 問題

![](/images/uploads/calc/calc-row-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsSEc0eWUxSU42MWs/view?usp=sharing&resourcekey=0-4aZF2DP4c0EwRymilq04TA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各セルの行番号を調べる。

## 回答

![](/images/uploads/calc/calc-row-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「ROW」を選択。
4.  参照には、行番号を調べるセル<kbd>B3</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-row-rlt.jpg)
