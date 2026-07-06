import { model } from "mongoose"
import { PositionsSchema } from "../schemas/PositionsSchemas.js";

const PositionsModel=  new model("position",PositionsSchema)

export {PositionsModel};