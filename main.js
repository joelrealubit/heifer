import { moo } from "./moo.js";
import { say } from "cowsay";

let NAME = "Joel";
console.log(say({ text: moo(NAME) }));
