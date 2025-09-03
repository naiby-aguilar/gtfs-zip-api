import { getAgency, getCalendar, getFeedInfo, getRoutes, getStopsTimesByTripId, getShapesById, getStops, getTrips } from "../models/gtfsModel.js";

export async function fetchAgency(req, res) {
    try {
        const agency = await getAgency();
        if(agency.length === 0){
            return res.status(404).json({ error: 'Cannot get agency'});
        }
        res.json(agency);
        
    } catch (error) {
        console.log(error);
        return res.status(404).json({ error: 'Error get agency'});
    }
}

export async function fetchCalendar(req, res) {
    try {
        const calendar = await getCalendar();
        if(calendar.length === 0){
            return res.status(404).json({ error: 'Cannot get calendar'});
        }
        res.json(calendar);
        
    } catch (error) {
        console.log(error);
        return res.status(404).json({ error: 'Error get calendar'});
    }
}

export async function fetchFeedInfo(req, res) {
    try {
        const feed_info = await getFeedInfo();
        if(feed_info.length === 0){
            return res.status(404).json({ error: 'Cannot get feed_info'});
        }
        res.json(feed_info);
        
    } catch (error) {
        console.log(error);
        return res.status(404).json({ error: 'Error get feed_info'});
    }
}

export async function fetchRoutes(req, res) {
    try {
        const routes = await getRoutes();
        if(routes.length === 0){
            return res.status(404).json({ error: 'Cannot get routes'});
        }
        res.json(routes);
        
    } catch (error) {
        console.log(error);
        return res.status(404).json({ error: 'Error get routes'});
    }
}

export async function fetchShapes(req, res) {
    try {
        const { shapeId } = req.params;
        const shapes = await getShapesById(shapeId);

        if(shapes.length === 0){
            return res.status(404).json({ error: `Cannot get shapes for shapeId ${shapeId}`});
        }

        res.json(shapes);

    } catch (error) {
        console.log(error);
        return res.status(404).json({ error: 'Error get shapes'});
    }
}

export async function fetchSopTimes(req, res) {
    try {
        const { tripId} = req.params;
        const stopTimes = await getStopsTimesByTripId(tripId);

        if(stopTimes.length === 0){
            return res.status(404).json({ error: `Cannot get stop times for tripIs ${tripId}`});
        }

        res.json(stopTimes);
        
    } catch (error) {
        console.log(error);
        return res.status(404).json({ error: 'Error get stop times'});
    }
}

export async function fetchStops(req, res) {
    try {
        const stopTimes = await getStops();
        if(stopTimes.length === 0){
            return res.status(404).json({ error: 'Cannot get stops'});
        }
        res.json(stopTimes);
        
    } catch (error) {
        console.log(error);
        return res.status(404).json({ error: 'Error get stops'});
    }
}

export async function fetchTrips(req, res) {
    try {
        const trips = await getTrips();
        if(trips.length === 0){
            return res.status(404).json({ error: 'Cannot get trips'});
        }
        res.json(trips);
        
    } catch (error) {
        console.log(error);
        return res.status(404).json({ error: 'Error get trips'});
    }
}