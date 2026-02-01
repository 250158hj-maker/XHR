const req: XMLHttpRequest = new XMLHttpRequest();
const REQ_URL: string = "https://swapi.dev/api/people/1";
const SUCCESS_MSG: string = "success!!";
const ERROR_MSG: string = "Error!!";

req.onload = function () {
  console.log(SUCCESS_MSG);
  const data: any = JSON.parse(this.responseText);
  console.log(data.name, data.height);
};

req.onerror = function () {
  console.log(ERROR_MSG);
  console.log(this);
};

req.open("GET", REQ_URL);
req.send();
