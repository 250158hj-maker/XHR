"use strict";
const req = new XMLHttpRequest();
const REQ_URL = "https://swapi.dev/api/people/1";
const SUCCESS_MSG = "success!!";
const ERROR_MSG = "Error!!";
req.onload = function () {
    console.log(SUCCESS_MSG);
    const data = JSON.parse(this.responseText);
    console.log(data.name, data.height);
};
req.onerror = function () {
    console.log(ERROR_MSG);
    console.log(this);
};
req.open("GET", REQ_URL);
req.send();
