const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

app.use(express.urlencoded({ extended: true }));

//OW_INFORMATION
const ow_info = require("./ow_data");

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