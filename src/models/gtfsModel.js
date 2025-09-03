/**
 * This module provides functions for loading GTFS data from:
 * 1. ZIP file (`loadGtfsByZip`)
 * 2. Individual CSV/TXT files (`loadGtfsByCsv`)
 * Before use, make sure to:
 * 1. Place your GTFS files in the `/data` folder
 *   - CSV example: /data/gtfs_2025-07-19_00-03-55/
 *   - ZIP example: /data/gtfs_2025-07-19_00-03-55.zip
 * 2. Change the DATEPATH and ZIPPATH constants to the correct path for your data.
 * 
*/
import NodeStreamZip from 'node-stream-zip';
import readCsv from 'gtfs-utils/read-csv.js';
import path from 'path';


const DATEPATH = '/Users/nadice/Projects/gtfs-zip-api/data/gtfs_2025-04-07_00-05-08/';
const ZIPPATH = '/Users/nadice/Projects/gtfs-zip-api/data/gtfs_2025-04-07_00-05-08.zip';

let gtfsData = null;

export async function loadGtfsByZip() {
    if (!gtfsData) {
        const zip = new NodeStreamZip.async({ file: ZIPPATH })
        const entries = await zip.entries();
        console.log(Object.keys(entries));
        const readFile = async (name) => {
            const stream = await zip.stream(name + '.txt');
            const rows = [];
            for await (const row of await readCsv(stream)) {
                rows.push(row);
            }
            return rows;
        };

        const [agency, calendar, feed_info, routes, shapes, stop_times, stops, trips] = await Promise.all([
            readFile('agency'),
            readFile('calendar'),
            readFile('feed_info'),
            readFile('routes'),
            readFile('shapes'),
            readFile('stop_times'),
            readFile('stops'),
            readFile('trips')
        ]);
        await zip.close();
        gtfsData = {
            agency,
            calendar,
            feed_info,
            routes,
            shapes,
            stop_times,
            stops,
            trips
        };
    }
    return gtfsData;
}

async function readGtfsFile(filename) {
    const filePath = path.join(DATEPATH, filename + '.txt');
    const rows = [];
    for await (const row of await readCsv(filePath)) {
        rows.push(row);
    }
    return rows;
}

export async function loadGtfsByCsv() {
    if (!gtfsData) {
        const [agency, calendar, feed_info, routes, shapes, stop_times, stops, trips] = await Promise.all([
            readGtfsFile('agency'),
            readGtfsFile('calendar'),
            readGtfsFile('feed_info'),
            readGtfsFile('routes'),
            readGtfsFile('shapes'),
            readGtfsFile('stop_times'),
            readGtfsFile('stops'),
            readGtfsFile('trips')
        ]);

        gtfsData = {
            agency,
            calendar,
            feed_info,
            routes,
            shapes,
            stop_times,
            stops,
            trips
        };
    }
    return gtfsData;
}

export async function getAgency() {
    const gtfs = await loadGtfsByZip();
    return gtfs.agency;
}

export async function getCalendar() {
    const gtfs = await loadGtfsByZip();
    return gtfs.calendar;
}

export async function getFeedInfo() {
    const gtfs = await loadGtfsByZip();
    return gtfs.feed_info;
}

export async function getRoutes() {
    const gtfs = await loadGtfsByZip();
    return gtfs.routes;
}

export async function getShapesById(shapeId) {
    const gtfs = await loadGtfsByZip();
    return (gtfs.shapes || [])
    .filter(sh => sh.shape_id === shapeId)
    .sort((a, b) => Number(a.shape_pt_sequence) - Number(b.shape_pt_sequence));
}

export async function getStopsTimesByTripId(tripId) {
    const gtfs = await loadGtfsByCsv();
    return (gtfs.stop_times || []).filter(st => st.trip_id === tripId);
}

export async function getStops() {
    const gtfs = await loadGtfsByZip();
    return gtfs.stops;
}

export async function getTrips() {
    const gtfs = await loadGtfsByZip();
    return gtfs.trips;
}

