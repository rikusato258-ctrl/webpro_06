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

//Create
app.get("/ow/create", (req, res) => {
  res.redirect('/public/ow_new.html');
});

//Read
app.get("/ow/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number -1 ;
  const detail = ow_info[ number ];
  res.render('ow_detail', {id: number, data: detail} );
});

//Delete
app.get("/ow/delete/:number", (req, res) => {
  ow_info.splice( req.params.number-1, 1 );
  for( let i = 0; i < ow_info.length; i++ ) {
    ow_info[i].id = i + 1;
  }
  res.redirect('/ow' );
});

//Create
app.post("/ow", (req, res) => {
  const id = ow_info.length + 1;
  const role = req.body.role;
  const name = req.body.name;
  const tier = req.body.tier;
  const usability = req.body.usability;
  const detail_info = req.body.detail_info;
  const combination = req.body.combination;
  const anti = req.body.anti;
  ow_info.push( { id: id, role: role, name: name, tier: tier, usability: usability, detail_info: detail_info, combination: combination, filename: "/noimage.png", anti: anti } );
  console.log( ow_info );
  res.render('ow', {data: ow_info} );
});

// Edit
app.get("/ow/edit/:number", (req, res) => {
  const number = req.params.number -1;
  const detail = ow_info[ number ];
  res.render('ow_edit', {id: number, data: detail} );
});

// Update
app.post("/ow/update/:number", (req, res) => {
  const number = req.params.number -1;
  ow_info[number].name = req.body.name;
  ow_info[number].role = req.body.role;
  ow_info[number].tier = req.body.tier;
  ow_info[number].usability = req.body.usability;
  ow_info[number].detail_info = req.body.detail_info;
  ow_info[number].combination = req.body.combination;
  ow_info[number].anti = req.body.anti;
  res.redirect('/ow' );
});


app.listen(8080, () => console.log("Example app listening on port 8080!"));