import { Router } from "express";
import authenticationRoutes from "@/routes/authentication/routes";
import usersRoutes from "@/routes/users/routes";
import ticketsRoutes from "@/routes/tickets/routes";
import ordersRoutes from "@/routes/orders/routes";
import exampleRoutes from "@/routes/example/routes";

const router = Router();

router.use("/auth", authenticationRoutes);
router.use("/users", usersRoutes);
router.use("/tickets", ticketsRoutes);
router.use("/orders", ordersRoutes);
router.use("/example", exampleRoutes);

export default router;
