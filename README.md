# Stover Park sketcher

Open `index.html` by double-clicking it, or serve this folder with any static host. There is nothing to build.

## Put it on GitHub Pages
1. Push the contents of this folder to a repository.
2. In the repository, open Settings, then Pages, and publish from the main branch, root folder.
3. To publish your own drawing, press Save plan and commit the file here as `plan.json`. Visitors without a saved drawing start from it.

A Pages site is public by default, even from most private repositories. This one shows the street address, parcel lines and any floor plan in `plan.json`. The owner's name is not in any file.

## Where the data comes from
- Parcel lines: Bucks County GIS. Roof outlines: Esri / Bucks County.
- Rooms (`rooms.js`): ranch outer walls from the county assessor card, with the rooms inside estimated from photos and the owner's description. Barn main floor from the owner's measurements and printed layout.
- Photos: PEMA 2021-23 (6 inch pixels) and DVRPC / Nearmap 2025 (1 foot pixels), served by PASDA.
- Tree, building, shed and ground heights: USGS lidar, 2015. Checked against the 2024 USGS survey, which is nearly the same. The owner has leveled the drive stretch from the road to the back of the barn, and neither survey shows it.
- Flood zone near the creek: FEMA National Flood Hazard Layer.
- New path and shed locations: the owner's marked-up photo.
- Roads, trails, parking: © OpenStreetMap contributors (ODbL).

The barn's upper floor is a draft: the room list and the stairs are known, but room positions, sizes and windows are guesses.

## Room detail
`furniture.js` holds one model per piece of furniture. The plan draws it from above and the 3D view draws the same parts with WebGL, a depth buffer and one shadow map. The front of every piece is its local -y side. In 3D, walls between you and the room are cut low; the Full walls button turns that off. Without WebGL 2 the older, simpler 3D view is used.

## Café menu
The menu, prices and ingredient costs in `cafe.js` are draft guesses that visitors can change in their own browser. Nothing is for sale, and the café has no approvals yet.

## How sun hours were worked out
Rays were traced every 15 minutes from 4 ft above the ground, through lidar heights on a 2 ft grid out to 330 ft. Sun below 5 degrees is ignored. A bare tree crown is assumed to pass about 55% of direct sun from fall to early spring, 20% in May and 15% in June. Clear skies are assumed.

A second calculation from the raw lidar points came out 0.4 to 0.9 hours a day higher at the greenhouse. Nothing has been measured on site.

## How solar output was estimated
NREL PVWatts gives about 1,319 kWh a year per kW for an unshaded south-facing 30° mount here. That is cut by the share of sun the 2015 trees and buildings block, for about 6 kW of panels.

This is a planning sketch, not a survey.
