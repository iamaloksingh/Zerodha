import { model } from "mongoose"
import { HoldingSchema } from "../schemas/HoldingsSchemas.js";

const HoldingsModel=  new model("holding",HoldingSchema)

export {HoldingsModel};