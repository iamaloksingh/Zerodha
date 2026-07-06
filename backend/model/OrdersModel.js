import { model } from "mongoose"
import { OrdersSchema } from "../schemas/OrdersSchemas.js";

const OrdersModel=  new model("order",OrdersSchema)

export {OrdersModel};