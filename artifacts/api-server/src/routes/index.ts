import { Router, type IRouter } from "express";
import healthRouter from "./health";
import sppgRouter from "./sppg";
import kdmpRouter from "./kdmp";
import kegiatanRouter from "./kegiatan";
import statistikRouter from "./statistik";

const router: IRouter = Router();

router.use(healthRouter);
router.use(sppgRouter);
router.use(kdmpRouter);
router.use(kegiatanRouter);
router.use(statistikRouter);

export default router;
