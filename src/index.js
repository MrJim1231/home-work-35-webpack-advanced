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

const post = new Post("Webpack Post Title!", logo);

// console.log("Post to string:", post.toString());
$("pre").addClass("code").html(post.toString());
console.log(jsonData);
console.log(xmlData);
console.log(csvData);

async function start() {
  return await new Promise((r) => setTimeout(() => r("Async done."), 2000));
}

start().then((res) => console.log(res));

class Util {
  static id = Date.now();
}
console.log("Util Id:", Util.id);
