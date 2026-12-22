# Module 2 Group Assignment

CSCI 5117, Fall 2026, [assignment description](https://canvas.umn.edu/courses/579310/pages/project-2)

## App Info:

* Team Name: Peter Parkers
* App Name: GopherGo
* App Link: ([https://developing-the-interactive-web-proj.vercel.app/](https://developing-the-interactive-web-proj.vercel.app/))

### Students

* Jeonghyo Kim, kim02607
* Kelvin Pang, pang0161
* Salman Hussein, husse347
* Xuan Gu, ehrma055
* Donald Huynh, huynh338


## Key Features

**Describe the most challenging features you implemented
(one sentence per bullet, maximum 4 bullets):**

Gopher way route planning - we built a connectivity table of each building and usedd Dijkstra's algorithm to find the shortest path through the gopher way.
Building search feature - we integrate campus building and GeoJson data into the SevlteKit and an interactive map where user can search for building and the map will highlight the result.
Route management and CRUD - we built a management system where user can save newly created route, view, edit the start and the end, and delete their saved routes.
Route show and highlight - we match the hallway ID along with calculated routes, then we show the connection hallway highlighted with foggy blue using IDs.

Which (if any) device integration(s) does your app support?

Get the current location of the user using Leaflet's locate API, which call the Geolocation API from browser.

Which (if any) progressive web app feature(s) does your app support?

None.



## Mockup images

**[Add images/photos that show your mockup](https://stackoverflow.com/questions/10189356/how-to-add-screenshot-to-readmes-in-github-repository) along with a very brief caption:**
Figma URL: https://www.figma.com/design/dGDN741uqPiwR2stjfaqAN/Project-2?node-id=0-1&p=f&t=Fnax9JvoRUuQDpRU-0

Here's the landing page for the site. You'll have to log in or sign up to see inside...
![](./static/images/Splash%20Page.png)  
On logging in, the focus should be on the map, this is just a place holder, but by default paths should be visible.  
![](./static/images/Homepage.png)  
Simple search and routing should be available, the difficulty is in figuring when leaving the tunnels are available.  
![](./static/images/search%20page.png)
![](./static/images/Routing%20Page.png)  
A closer look at some buildings should really allow the user to really see the gopher way. Selecting a building should give us more options, allowing us to filter by floor to specifically which section of the gopher way is available to which floor.  
![](./static/images/Map%20overview.png)  
![](./static/images/Map%20overview%20-%20Selected%20Building.png)  
![](./static/images/Map%20overview%20-%20Selected%20Building%20Floors.png)  
![](./static/images/Map%20overview%20-%20Selected%20Building%20Floor%204.png)  
Dropped pins should be savable for users. This seems to be a pretty simple feature, and to expand on this we could allow for creating different lists, associating times to pins for class and maybe having push notifications towards that purpose.  
![](./static/images/Dropped%20Pin.png)
![](./static/images/Dropped%20Pin%20-%20Bookmarked.png)
![](./static/images/Dropped%20Pin%20-%20Saved.png)
![](./static/images/Dropped%20Pin%20-%20Saved%20Listed.png)

## Testing Notes

**Is there anything special we need to know in order to effectively test your app? (optional):**

* In order to effectively test our app, please follow our tutorial built within the app.  



## Screenshots of Site (complete)

**[Add a screenshot of each key page](https://stackoverflow.com/questions/10189356/how-to-add-screenshot-to-readmes-in-github-repository)
along with a very brief caption:**

![](https://media.giphy.com/media/o0vwzuFwCGAFO/giphy.gif)

<img width="1794" height="889" alt="image" src="https://github.com/user-attachments/assets/461ceb49-356e-4445-89cf-0166ecb4b0c7" />

Main page, with route management, search and successfully showed the current location. 

<img width="1794" height="889" alt="image" src="https://github.com/user-attachments/assets/f1c810a6-d517-4add-909d-adae55545302" />

Create new route, with search feature on and all buttons are clear.

<img width="1794" height="889" alt="image" src="https://github.com/user-attachments/assets/4e2dbad6-cf74-409d-8d16-e7759e1cb91d" />

Click one building, the edge of the polygon will be highlighted.

<img width="1794" height="889" alt="image" src="https://github.com/user-attachments/assets/5360c669-cd2d-42c9-8fc1-c21a59114515" />

Searched for one building, using word match, and the edge of the selected building's polygon will be highlighted.

<img width="1794" height="889" alt="image" src="https://github.com/user-attachments/assets/562b9325-5fc4-46b2-b9bf-b39ef526f588" />

Once we saved that route, we can go down to the management section and click our saved route, and the connection gopherway will be highlighted.

<img width="1794" height="889" alt="image" src="https://github.com/user-attachments/assets/d710ed51-3911-4860-ae1c-5d1d3ac01a4d" />

At the very bottom of the page, once we clicked "view all routes", we will be redirected to the detailed management page and we can delete the route using the "X" button.

<img width="1913" height="950" alt="image" src="https://github.com/user-attachments/assets/f56346f9-deaa-4fe9-91cf-d2c176fb99ad" />

Once we clicked the little pencil icon in the "view all routes", we can edit the route by reselect our start and end. Then the original one will be modified. 




## External Dependencies

**Document integrations with 3rd Party code or services here.
Please do not document required libraries (e.g., VUE, Firebase, vuefire).**

* Library or service name: description of use
* ...
* [driver.js](https://github.com/nilbuild/driver.js) walk users through your app step by step
* [Leaflet](https://leafletjs.com/) - Used to display the interactive campus map, building polygons, and highlighted routes.
* [Turf.js](https://turfjs.org/) - Used during development to identify intersections between building polygons and Gopherway paths.
* [OpenStreetMap](https://www.openstreetmap.org/) - Provides the base map tiles.
* [Better Auth](https://www.better-auth.com/) - Authentication and session management.
* [Google OAuth](https://developers.google.com/identity) - Allows users to sign in with their Google accounts.
* [GeoJSON Path Finder](https://github.com/perliedman/geojson-path-finder) - Test coordinate routing through the Gopherway network.
* [Dijkstra](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm) - Find the shortest route between two points.

**If there's anything else you would like to disclose about how your project
relied on external code, expertise, or anything else, please disclose that
here:**

...
