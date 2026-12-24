---
title: 'SUBSTITUTE｜文字を検索し置換する'
slug: 'substitute'
permalink: '/libreoffice/function/substitute/'
pubDate: '2011-01-01T09:00:58+09:00'
updatedDate: '2021-10-17T18:05:28+09:00'
firstImage: '/images/uploads/calc/calc-substitute-qes.jpg'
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
  title: 'SUBSTITUTE｜文字を検索し置換する【LibreOffice,OpenOffice】'
  keywords: 'SUBSTITUTE,文字,置換,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 文字列中の特定の文字を他の文字に置き換えます

#### SUBSTITUTE(“テキスト“; “検索文字列“; “置換文字列“; 置換対象)

- テキスト：置換される文字を含む文字列。
- 検索文字列：置換される文字列。
- 置換文字列：検索文字列と置換文字列。
- 置換対象：何番目の該当文字列を置換文字列に置き換えるかを指定します。このパラメータがない場合は、検索テキストが最初から最後まで置換されます。

## 問題

![](/images/uploads/calc/calc-substitute-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsdFFXZjYxbDl5aXM/view?usp=sharing&resourcekey=0-7EkWni5STfG0LWP9Afhg1g)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

旧市町村表示を、新市町村表示に変更する。

## 回答

![](/images/uploads/calc/calc-substitute-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「SUBSTITUTE」を選択。
4.  テキストには、置換する文字列を含むセル<kbd>B3</kbd>を選択。
5.  検索文字列には、置換する文字列<kbd>"浦和市"</kbd>と入力。
6.  置換文字列には、置換後の文字列<kbd>"さいたま市"</kbd>と入力。
7.  置換対象は省略し「OK」

もう一つは、セル「C4」に<kbd>\=substitute(B4,"水沢市","奥州市水沢区")</kbd>と入力。

## 結果

![](/images/uploads/calc/calc-substitute-rlt.jpg)
