const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

app.use(express.urlencoded({ extended: true }));

//OW_INFORMATION
let ow_info = [
  { id:1, role:"タンク", name:"ウィンストン", tier:"A", usability:"S", detail_info:"機動力を活かして敵の後衛から倒していくキャラ", combination:"トレーサー，アナ", filename:"/winston.png"},
  { id:2, role:"タンク", name:"シグマ", tier:"S", usability:"C", detail_info:"中距離から持ち前の体力の多さを活かしつつ，安定してダメージを出すキャラ", combination:"キャスディ，キリコ", filename:"/sigma.png"},
  { id:3, role:"DPS", name:"トレーサー", tier:"S", usability:"S", detail_info:"機動力を活かして敵の後ろに入り込み，後衛を優先的に倒していくキャラ", combination:"ウィンストン，キリコ", filename:"/tracer.png"},
  { id:4, role:"DPS", name:"キャスディ", tier:"B", usability:"C", detail_info:"中距離からハンドガンでダメージを出していくキャラ．", combination:"シグマ，アナ", filename:"/cassidy.png"},
  { id:5, role:"サポート", name:"キリコ", tier:"S", usability:"B", detail_info:"機動力を活かしながら味方と共に前に出て回復・支援するキャラ", combination:"トレーサー，シグマ", filename:"/kiriko.png"},
  { id:6, role:"サポート", name:"アナ", tier:"A", usability:"S", detail_info:"スナイパーライフルを介して，遠距離から味方を回復・支援するキャラ", combination:"ウィンストン，キャスディ", filename:"/ana.png"},
];

//一覧
app.get("/ow", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('ow', {data: ow_info} );
});

//Read
app.get("/ow/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = ow_info[ number ];
  res.render('ow_detail', {id: number, data: detail} );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));