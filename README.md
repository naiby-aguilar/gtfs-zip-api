# gtfs-zip-api
API in Node.js for reading GTFS files (stop_times and shapes) from:
- ZIP files
- Individual CSV/TXT files

## Data structure

- `agency.txt`
- `calendar.txt`
- `feed_info.txt`
- `routes.txt`
- `shapes.txt`
- `stop_times.txt`
- `stops.txt`
- `trips.txt`

## Installation

```bash
git clone https://github.com/tu-usuario/gtfs-zip-api.git
cd gtfs-zip-api
npm install
```
## GTFS files
Place your GTFS files in the /data folder:
```bash
/data/gtfs/
    stop_times.txt
    shapes.txt
```
And the ZIP:
```bash
/data/gtfs.zip
```
Then update the paths in src/models/gtfsModel.js:
```js
const DATEPATH = ‘./data/gtfs/’;
const ZIPPATH = ‘./data/gtfs.zip’;
```
## Endpoints

| Endpoint              | Method | Description                                                                     |
| --------------------- | ------ | ------------------------------------------------------------------------------- |
| `/stop_times/:tripId` | GET    | Returns the stops for a specific trip by `trip_id`.                             |
| `/shapes/:shapeId`    | GET    | Returns the shape of a route by `shape_id`,                                     |
| `/stops`              | GET    | Returns all stops.                                                              |
| `/routes`             | GET    | Returns all routes.                                                             |
| `/trips`              | GET    | Returns all trips.                                                              |
| `/agency`             | GET    | Returns information about all agencies.                                         |
| `/calendar`           | GET    | Returns the service schedules.                                                  |
| `/feed_info`          | GET    | Returns general information about the GTFS feed.                                |
