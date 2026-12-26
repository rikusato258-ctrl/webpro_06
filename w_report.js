"use strict";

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
//OW_INFORMATION

//=======================================================

//chiba_INFORMATION

const spot_info = require("./spot_data");

//一覧
app.get("/spot", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('spot', {data: spot_info} );
});

//Create
app.get("/spot/create", (req, res) => {
  res.redirect('/public/spot_new.html');
});

//Read
app.get("/spot/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number -1 ;
  const detail = spot_info[ number ];
  res.render('spot_detail', {id: number, data: detail} );
});

//Delete
app.get("/spot/delete/:number", (req, res) => {
  spot_info.splice( req.params.number-1, 1 );
  for( let i = 0; i < spot_info.length; i++ ) {
    spot_info[i].id = i + 1;
  }
  res.redirect('/spot' );
});

//Create
app.post("/spot", (req, res) => {
  const id = spot_info.length + 1;
  const name = req.body.name;
  const detail_locate = req.body.detail_locate;
  const genre = req.body.genre;
  const station = req.body.station;
  const year = req.body.year;
  const detail_info2 = req.body.detail_info2;
  const cost = req.body.cost;
  spot_info.push( { id: id, name: name, detail_locate: detail_locate, genre: genre, station: station, year: year, detail_info2: detail_info2, cost: cost, filename: "/noimage.png" } );
  console.log( spot_info );
  res.render('spot', {data: spot_info} );
});

// Edit
app.get("/spot/edit/:number", (req, res) => {
  const number = req.params.number -1;
  const detail = spot_info[ number ];
  res.render('spot_edit', {id: number, data: detail} );
});

// Update
app.post("/spot/update/:number", (req, res) => {
  const number = req.params.number -1;
  spot_info[number].name = req.body.name;
  spot_info[number].detail_locate = req.body.detail_locate;
  spot_info[number].genre = req.body.genre;
  spot_info[number].station = req.body.station;
  spot_info[number].year = req.body.year;
  spot_info[number].detail_info2 = req.body.detail_info2;
  spot_info[number].cost = req.body.cost;
  res.redirect('/spot' );
});

//spot_INFORMATION

//==========================================================================

//camp_INFORMATION

const camp_info = require("./camp_data");

//一覧
app.get("/camp", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('camp', {data: camp_info} );
});

//Create
app.get("/camp/create", (req, res) => {
  res.redirect('/public/camp_new.html');
});

//Read
app.get("/camp/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number -1 ;
  const detail = camp_info[ number ];
  res.render('camp_detail', {id: number, data: detail} );
});

//Delete
app.get("/camp/delete/:number", (req, res) => {
  camp_info.splice( req.params.number-1, 1 );
  for( let i = 0; i < camp_info.length; i++ ) {
    camp_info[i].id = i + 1;
  }
  res.redirect('/camp' );
});

//Create
app.post("/camp", (req, res) => {
  const id = camp_info.length + 1;
  const name = req.body.name;
  const detail_locate2 = req.body.detail_locate2;
  const environment = req.body.environment;
  const checkin = req.body.checkin;
  const checkout = req.body.checkout;
  const site_ground = req.body.site_ground;
  let facility = "";
  if (req.body.shower) { facility = facility + "シャワー，"; }
  if (req.body.bathroom) { facility = facility + "お風呂，"; }
  if (req.body.toilet) { facility = facility + "トイレ，"; }
  if (req.body.kitchen) { facility = facility + "炊事棟，"; }
  if (req.body.hotwater) { facility = facility + "給湯，"; }
  if (req.body.shop) { facility = facility + "売店，"; }
  if (req.body.trash) { facility = facility + "ゴミ捨て場，"; }
  if (req.body.charcoal) { facility = facility + "炭捨て場，"; }
  if (req.body.electric) { facility = facility + "AC電源，"; }
  if (req.body.wifi) { facility = facility + "WiFi，"; }
  if (req.body.auto) { facility = facility + "自動販売機，"; }
  if (req.body.cabin) { facility = facility + "キャビン，"; }
  if (req.body.cottage) { facility = facility + "コテージ，"; }
  if (req.body.other_info) { facility = facility + req.body.other_info + "，"; }
  const detail_info3 = req.body.detail_info3;
  camp_info.push( { id: id, name: name, detail_locate2: detail_locate2, environment: environment, checkin: checkin, checkout: checkout, site_ground: site_ground, facility: facility, detail_info3: detail_info3, filename: "/noimage.png" } );
  console.log( camp_info );
  res.render('camp', {data: camp_info} );
});

// Edit
app.get("/camp/edit/:number", (req, res) => {
  const number = req.params.number -1;
  const detail = camp_info[ number ];
  res.render('camp_edit', {id: number, data: detail} );
});

// Update
app.post("/camp/update/:number", (req, res) => {
  const number = req.params.number - 1;
  camp_info[number].name = req.body.name;
  camp_info[number].detail_locate2 = req.body.detail_locate2;
  camp_info[number].environment = req.body.environment;
  camp_info[number].checkin = req.body.checkin;
  camp_info[number].checkout = req.body.checkout;
  camp_info[number].site_ground = req.body.site_ground;
  let facility = "";
  if (req.body.shower) { facility = facility + "シャワー，"; }
  if (req.body.bathroom) { facility = facility + "お風呂，"; } 
  if (req.body.toilet) { facility = facility + "トイレ，"; }
  if (req.body.kitchen) { facility = facility + "炊事棟，"; }
  if (req.body.hotwater) { facility = facility + "給湯，"; }  
  if (req.body.shop) { facility = facility + "売店，"; }
  if (req.body.trash) { facility = facility + "ゴミ捨て場，"; }
  if (req.body.charcoal) { facility = facility + "炭捨て場，"; }
  if (req.body.electric) { facility = facility + "AC電源，"; }
  if (req.body.wifi) { facility = facility + "WiFi，"; }
  if (req.body.auto) { facility = facility + "自動販売機，"; } 
  if (req.body.cabin) { facility = facility + "キャビン，"; }
  if (req.body.cottage) { facility = facility + "コテージ，"; } 
  if( req.body.other_info ) { facility = facility + req.body.other_info + "，"; }
  camp_info[number].facility = facility;
  camp_info[number].detail_info3 = req.body.detail_info3;
  res.redirect('/camp');
});
//camp_INFORMATION

app.listen(8080, () => console.log("Example app listening on port 8080!"));