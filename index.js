// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


const isInvalid = (date) => {
  
  if(String(new Date(date)) != "Invalid Date") {
    return false;
  }else if (String(new Date(Number(date))) != "Invalid Date") {
    return false;
  }

  return true;

}

const getUtxAndUtx = (res,date) => {
  res.send({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
}

// your first API endpoint... 
app.get("/api/:date", function (req, res) {
  let date = req.params.date;

  if(!isInvalid(date)) {
    console.log(new Date(Number(date)));
    date = String(new Date(date)) != "Invalid Date" ? new Date(date) : new Date(Number(date));
    getUtxAndUtx(res,date)
  }else{
    res.send({error: "Invalid Date"})
  }
});

app.get('/api', (req, res) => {
  getUtxAndUtx(res, new Date());
});


// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
