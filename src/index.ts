import * as chai from "chai";

import chaiAsPromised from "chai-as-promised";

import "./types/index.js";
import { chaiZkit } from "./chai-zkit.js";

chai.use(chaiAsPromised);
chai.use(chaiZkit);

export default chaiZkit;
