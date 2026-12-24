---
title: 'DGET｜データベースから指定した条件を満たす1つの値'
slug: 'dget'
permalink: '/libreoffice/function/dget/'
pubDate: '2010-10-25T09:00:25+09:00'
updatedDate: '2021-10-17T18:39:01+09:00'
firstImage: '/images/uploads/calc/calc-dget-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: 'データベース｜calc'
    slug: 'db-calc'
seo:
  title: 'DGET｜データベースから指定した条件を満たす1つの値【LibreOffice,OpenOffice】'
  keywords: 'DGET,データベース,条件を満たす値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データ範囲内で、検索条件にあったセルの内容を返します

DGET は、検索条件に一致する、データベース内の 1 つのセルの内容を返します。セルが見つからない場合は #VALUE! を、2 つ以上のセルが見つかると エラー: 502 を返します。

#### DGET(データベース; データベースフィールド; 検索条件)

- データベース：データのあるセル範囲。
- データベースフィールド：検索条件をあてはめるデータベースフィールド（列）。
- 検索条件は、検索条件含むセル範囲。

## 問題

![](/images/uploads/calc/calc-dget-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsU0ZBN0k5VHVGQUU/view?usp=sharing&resourcekey=0-dWk6qWRKDoe1QYRJioKwtQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

データベースの中から「佐藤健介」の各科目の点数を取り出す。

## 回答

![](/images/uploads/calc/calc-dget-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「データベース」、関数「DGET」を選択。
4.  データーベースには、項目を含めたデータのセル範囲<kbd>$B$3:$I$8</kbd>と入力。
5.  データーベースフォールドには、国語のデータを取り出すのでセル<kbd>D3</kbd>と入力。
6.  検索条件には、検索条件であるセル範囲<kbd>$B$11:$B$12</kbd>と入力し「OK」。

※オートフィルを利用するため、データベースと検索条件の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/calc/calc-dget-rlt.jpg)</span>
