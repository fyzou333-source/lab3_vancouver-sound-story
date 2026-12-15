Lab 3

An interactive story map exploring Vancouver through sound recordings, photographs, and historical context.

(https://fyzou333-source.github.io/lab3_vancouver-sound-story/)

<img width="1557" height="913" alt="open" src="https://github.com/user-attachments/assets/d98fed65-0513-4ebf-ae14-dc7a7a203614" />


Project Workflow

The overall idea was inspired by another course that I’m currently taking GEOG 250, there was this activity of listening to sound clips then identify the actual location in Vancouver that I found interested, so I decided to apply that idea into a story map for this project. Then I adapted the FoldingSpace class story map template to create six chapters about the Downtown Eastside, Chinatown, Pacific Spirit Regional Park, Rogers Arena, Stanley Park, and Vancouver transit. The template provided the basic webpage structure, MapLibre map, and scrolling behaviour. I customized `config.js` and added HTML panels, photographs, and map styles to develop the chapters.

I used Maputnik to prepare the map styles and GeoJSON sources before uploading the exported JSON files to GitHub. The main style contains six representative sound locations. Additional chapter styles introduce four places in Chinatown and the two arenas associated with the Vancouver Canucks. Chapter settings control the map’s centre and zoom, while additional JavaScript displays the relevant information panels.

<img width="1554" height="915" alt="chapt1" src="https://github.com/user-attachments/assets/53fdc3ad-a433-495f-88b1-d699edac4136" />


Each chapter connects listening with a different way of exploring a place. The Downtown Eastside chapter includes photograph sliders comparing the Carnegie building and Hastings Street across different years. Chinatown has four clickable points with photographs, information, and visiting tips. Pacific Spirit Regional Park includes a scrolling panel about Musqueam perspectives on the park’s creation, alongside a CBC archival report.

<img width="1554" height="918" alt="chapt4" src="https://github.com/user-attachments/assets/6f7c3d00-f0b5-44c2-85e5-0236c9b8219c" />

For Rogers Arena, I created a slider that moves between Pacific Coliseum and General Motors Place, now Rogers Arena. It changes the map view, photograph, and information to explain the Canucks’ move between venues in 1995. Stanley Park has a historical information panel and an archival photograph, while the transit chapter displays a photograph of Waterfront Station.

Use of AI

I used ChatGPT throughout the project to help develop ideas, fix code, organise information, and troubleshoot problems. My goal was to create interactions that would have been difficult for me to build independently while keeping the map readable and connected to the course’s methods.

I made the decisions about the locations, recordings, photographs, and historical topics. I’ve also done tiny research in terms of Downtown Eastside’s history/images, places to go in Chinatown, news regarding the Pacific Spirit Park, timeline of the Canucks, and Stanley Park. I supplied coordinates from the location helper and links to the material I wanted to present. ChatGPT helped translate these choices into HTML, CSS, and JavaScript, including the photograph of the sliders and arena controls. It also helped draft descriptions and ensure the citations are correct and working

Particularly, I found that building an image slide that shows pictures from two different eras was hard and I did not know where to start with although I had the images and sources ready. Then I reached out to ChatGPT for the full design, after looking over the codes it returned I realized that the general workflow is to create a separate html that contains the entire panel with features that I wanted, then using the embed call to put it nicely onto the specific chapter in the story.
<img width="1557" height="913" alt="Screenshot 2026-12-14 230803" src="https://github.com/user-attachments/assets/2604e77d-11c1-4410-8d48-45bfd4245b53" />

