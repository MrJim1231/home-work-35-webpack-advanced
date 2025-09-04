import "@css/style.css";
import "@less/style.less";
import "@sass/style.scss";
import "@sass/style.sass";
import $ from "jquery";
import Post from "@model/post.js";
import jsonData from "@assets/data.json";
import logo from "@assets/icon-square-big.png";
import xmlData from "@assets/data.xml";
import csvData from "@assets/data.csv";
import "@model/lodash";

import React from "react";
import * as ReactDOM from "react-dom/client";

const post = new Post("Webpack Post Title!", logo);

console.log(jsonData);
console.log(xmlData);
console.log(csvData);

async function start() {
  return await new Promise((resolve) => {
    setTimeout(() => {
      $("pre").addClass("code").html(post.toString());
      resolve("Async operation completed");
    }, 2000);
  });
}

start().then((data) => console.log(data));

class Util {
  static id = Date.now();
}
console.log("Util Id:", Util.id);

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);

const App = () => {
  return (
    <div className="container">
      <h1>Webpack training!!!</h1>
      <div className="logo" />
      <pre />

      <div className="less">
        <h2>Less</h2>
      </div>

      <div className="scss">
        <h2>SCSS</h2>
      </div>

      <div className="sass">
        <h2>SASS</h2>
      </div>
    </div>
  );
};

root.render(<App />);
