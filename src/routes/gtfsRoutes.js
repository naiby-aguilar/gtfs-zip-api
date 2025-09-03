import { Router } from "express";
import { fetchAgency, fetchCalendar, fetchFeedInfo, fetchRoutes, fetchSopTimes, fetchShapes, fetchStops, fetchTrips } from "../handlers/gtfsHandler.js";

const router = Router();

router.get('/agency/', fetchAgency); // 00:02.36 (primera vuelta)
router.get('/calendar/', fetchCalendar); // 00:01.25
router.get('/feed_info/', fetchFeedInfo); // 00:02.36 (primera vuelta)
router.get('/routes/', fetchRoutes); //00:00.56
router.get('/stoptimes/:tripId', fetchSopTimes); // 00:00.53
router.get('/shapes/:shapeId', fetchShapes); // 00:02.42 (primera vuelta)
router.get('/stops/', fetchStops);//00:00.78 // 00:02.41 (primera vuelta)

export default router;
