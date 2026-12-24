---
title: 'ISERROR｜セルがエラーかどうか検査'
slug: 'iserror'
permalink: '/libreoffice/function/iserror/'
pubDate: '2010-11-13T09:00:18+09:00'
updatedDate: '2021-10-17T18:30:35+09:00'
firstImage: '/images/uploads/calc/calc-iserror-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '情報｜calc'
    slug: 'information-calc'
seo:
  title: 'ISERROR｜セルがエラーかどうか検査【LibreOffice,OpenOffice】'
  keywords: 'ISERROR,エラー,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 値がエラー値の場合は、TRUEを返します

エラー状態をテストし、TRUE または FALSE を返します。エラーが発生すると、関数から論理値または数値が返されます。

#### ISERROR(値)

- 値：検査の対象となる値。

## 問題

![](/images/uploads/calc/calc-iserror-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsT0hVbmNWa3VhVXM/view?usp=sharing&resourcekey=0-UkY2bMW_88xezBaTj_1K7g)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各セルの値が、エラーかどうかを調べる。

## 回答

![](/images/uploads/calc/calc-iserror-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「情報」、関数「ISERROR」を選択。
4.  値には、調べる対象となるセル<kbd>D3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-iserror-rlt.jpg)
<span class="text-danger">※通常、IF 関数と組み合わせて条件文で使用されます。</span>
