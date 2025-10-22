import { witness, proof, constraints } from "./core/index.js";

export function chaiZkit(chai: Chai.ChaiStatic, utils: Chai.ChaiUtils): void {
  witness(chai, utils);
  proof(chai, utils);
  constraints(chai, utils);
}
