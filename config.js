var config = {
    // The basemap style. OpenFreeMap's styles need no account and no key.
    style: "./sound-style.json",

    // A marker at the centre of each chapter's view
    showMarkers: false,
    markerColor: "#3FB1CE",

    // A small overview map in one corner
    inset: false,
    insetStyle: "https://tiles.openfreemap.org/styles/positron",
    insetPosition: "bottom-right", // "top-left", "top-right", "bottom-left" or "bottom-right"
    insetZoom: 3,
    insetOptions: {
        markerColor: "orange"
    },

    // The colour of the story panels: "light" or "dark"
    theme: "light",

    // 3D terrain (off here)
    use3dTerrain: false,

    // Move through the chapters by itself (off here)
    auto: false,

    title: "A City Through Sound: Vancouver",
    subtitle: "Exploring places through sound, photographs, and history.",
    byline: "By Fengyu Zou",
    footer: "Data: <a href='https://github.com/UBCGeodata/ubc-geospatial-opendata' target='_blank'>UBC Geodata</a>. Imagery: EOxCloudless <a href='https://cloudless.eox.at' target='_blank'>https://cloudless.eox.at</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024). Elevation (chapter four): Terrain Tiles, accessed on 29 October 2026 from <a href='https://registry.opendata.aws/terrain-tiles' target='_blank'>https://registry.opendata.aws/terrain-tiles</a>. Videos: Musqueam Indian Band (chapter five) and Metro Vancouver (chapter six), on Vimeo. Basemap: <a href='https://openfreemap.org/' target='_blank'>OpenFreeMap</a>, <a href='https://openmaptiles.org/' target='_blank'>OpenMapTiles</a>, © <a href='https://www.openstreetmap.org/copyright' target='_blank'>OpenStreetMap contributors</a>. Created using the <a href='https://github.com/opengeos/maplibre-gl-storymaps' target='_blank'>MapLibre Storytelling</a> template, inspired by <a href='https://github.com/mapbox/storytelling' target='_blank'>Mapbox Storytelling</a>.",

    // The layers your story can show. Each layer starts invisible.
    // A chapter shows a layer when the layer's id is in the chapter's show list.
    layers: [],

    // The chapters, in the order a reader scrolls through them
    chapters: [
        {
            alignment: "left",
            title: "Listen to Vancouver",
            description: "Six recordings offer different ways of experiencing Vancouver. Scroll to explore their settings, listen to each recording, and consider how place and occasion shape what we hear. Orange points show representative locations, not confirmed recording positions.",
            location: {
                center: [-123.155, 49.275],
                zoom: 11.5,
                pitch: 0.00,
                bearing: 0.00
            },
            showMarker: false,
            showInset: false
        },

        
        {
            alignment: "left",
            id: "downtown-eastside",
            title: "Listening to the Downtown Eastside",
            description: "Begin by listening. Which sounds stand out, and which remain in the background? This recording is identified as the Downtown Eastside in the GEOG 250 Tapestry activity. The map shows the general area, not the exact recording location.",
            location: {
                center: [-123.08974, 49.28301],
                zoom: 16.65,
                pitch: 0.00,
                bearing: 0.00
            },
            showMarker: false,
            exploreAllowed: true,
            // A video from YouTube, shown in the panel
            embed: "https://www.youtube.com/embed/V1DfrjCaLB8",
            embedHeight: 250,
            descriptionAfter: "Press Play to listen. You can drag and zoom the map to explore the surrounding area. Source: Siobhán, GEOG250_Week4B – SpatialAudio 1, on YouTube. Consider how this short recording shapes your impression of the neighbourhood and what it leaves unheard."
        },
        {
            alignment: "right",
            title: "Chinatown: Listening to Lunar New Year",
            style: "./sound-style-chinatown.json",
            description: "This recording is identified as Lunar New Year in Chinatown in the GEOG 250 Tapestry activity. Listen for sounds of gathering and celebration. How might a recording made during a special event shape your impression of a neighbourhood?",
            location: {
                center: [-123.10214, 49.28019],
                zoom: 16.39,
                pitch: 0.00,
                bearing: 0.00
            },
            showMarker: false,
            exploreAllowed: true,
            // A video from YouTube, shown in the panel
            embed: "https://www.youtube.com/embed/3mMFN4uYSp8?start=1",
            embedHeight: 250,
            descriptionAfter: "Press Play to listen. Compare this recording with the Downtown Eastside chapter. Which differences might relate to the occasion rather than the location? The orange point represents the area, not the exact recording location. Recording supplied through the GEOG 250 Tapestry activity."
        },
        {
            alignment: "left",
            id: "pacific-spirit",
            title: "Listening to Pacific Spirit Park",
            description: "The GEOG 250 Tapestry activity identifies this recording as Pacific Spirit Park. Listen before deciding how to describe this soundscape. Which sounds seem nearby, and which seem distant? Does your attention shift as the recording continues?",
            location: {
                center: [-123.21612, 49.25091],
                zoom: 14.32,
                pitch: 0.00,
                bearing: 0.00
            },
            showMarker: false,
            exploreAllowed: true,
            // A video from YouTube, shown in the panel
            embed: "https://www.youtube.com/embed/V7DxF0PuJSA",
            embedHeight: 250,
            descriptionAfter: "Press Play to listen. Compare this recording with Chinatown: how do the sounds change your sense of activity and space? You can drag and zoom the map to explore the park's surroundings. The orange point represents the area, not the exact recording location. Recording supplied through the GEOG 250 Tapestry activity."
        },
        {
            alignment: "right",
            id: "rogers-arena",
            style: "./sound-style-arenas.json",
            title: "Listening to Rogers Arena",
            description: "The GEOG 250 Tapestry activity identifies this recording as Rogers Arena. Listen for changes in rhythm, intensity, and the relationship between individual and collective sounds. How does the recording suggest the size or character of the space?",
            location: {
                center: [-123.10908, 49.27777],
                zoom: 17.25,
                pitch: 0.00,
                bearing: 0.00
            },
            showMarker: false,
            exploreAllowed: true,
            // A video from YouTube, shown in the panel
            embed: "https://www.youtube.com/embed/e-lVO6ONmC8",
            embedHeight: 250,
            descriptionAfter: "Press Play to listen. Compare this recording with Chinatown's Lunar New Year recording. How might the occasion influence what you hear in each place? You can drag and zoom the map to explore the arena's surroundings. The orange point represents the venue, not the exact recording location. Recording supplied through the GEOG 250 Tapestry activity."
        },
        {
            alignment: "left",
            id: "stanley-park",
            title: "Listening to Stanley Park",
            description: "The GEOG 250 Tapestry activity identifies this recording as Stanley Park. Listen for sounds that draw your attention and those that blend into the background. How does listening shape your impression of this place?",
            location: {
                center: [-123.14612, 49.30196],
                zoom: 13.96,
                pitch: 0.00,
                bearing: 0.00
            },
            showMarker: false,
            exploreAllowed: true,
            // A video from YouTube, shown in the panel
            embed: "https://www.youtube.com/embed/t1Nn7TdbA3Y",
            embedHeight: 250,
            descriptionAfter: "Press Play to listen. Compare this recording with Pacific Spirit Park. Do the two park recordings suggest similar experiences, or different ones? Consider how recording time and microphone position could influence the comparison. The orange point represents the area, not the exact recording location. Recording supplied through the GEOG 250 Tapestry activity."
        },
        {
            alignment: "right",
            title: "Listening to Vancouver Transit",
            description: "The GEOG 250 Tapestry activity identifies this recording as Vancouver Transit. Listen for sounds that suggest movement, waiting, or communication. How might these sounds help someone understand and navigate a transit journey?",
            location: {
                center: [-123.10915, 49.28563],
                zoom: 15.89,
                pitch: 0.00,
                bearing: 0.00
            },
            showMarker: false,
            exploreAllowed: true,
            // A video from YouTube, shown in the panel
            embed: "https://www.youtube.com/embed/7RwS_r1zvlU",
            embedHeight: 250,
            descriptionAfter: "Press Play to listen. Waterfront is shown as a representative transit location; the recording has not been confirmed as originating here. Compare this recording with the other chapters. What can sound tell you about a place, and what requires additional context? Recording supplied through the GEOG 250 Tapestry activity.
                "<img src='./waterfront-exterior.jpg' " +
                "alt='Waterfront Station exterior illuminated at night' " +
                "style='width:100%; height:auto; display:block;'>" +
                "<p>Waterfront Station exterior at night. Image source: " +
                "<a href='https://www.tourbytransit.com/vancouver/things-to-do/waterfront_station' " +
                "target='_blank' rel='noopener'>TourbyTransit</a>. " +
                "Photographer and photograph date unverified.</p>" +
                "<p>Waterfront is a representative transit location in this map; " +
                "the recording's exact location is unknown.</p>""
        }
    ]
};

// Your own functions go below this line (see "Run your own code at a chapter" in README.md).

// Show the photograph comparison beside the Downtown Eastside chapter.
document.addEventListener('DOMContentLoaded', function () {

    const downtownChapter = document.getElementById('downtown-eastside');

    // Create a separate panel on the right of the map.
    const photoPanel = document.createElement('div');
    photoPanel.id = 'photo-panel';
    photoPanel.hidden = true;

    photoPanel.style.position = 'fixed';
    photoPanel.style.top = '100px';
    photoPanel.style.right = '20px';
    photoPanel.style.width = '34vw';
    photoPanel.style.maxWidth = '440px';
    photoPanel.style.height = '72vh';
    photoPanel.style.maxHeight = '680px';
    photoPanel.style.background = '#ffffff';
    photoPanel.style.borderRadius = '7px';
    photoPanel.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.18)';
    photoPanel.style.overflow = 'hidden';
    photoPanel.style.zIndex = '5';

    // Load the photograph slider we created.
    const photoFrame = document.createElement('iframe');
    photoFrame.src = './photo-comparison-eastside.html';
    photoFrame.title = 'Downtown Eastside historical photograph comparison';
    photoFrame.style.width = '100%';
    photoFrame.style.height = '100%';
    photoFrame.style.border = '0';

    photoPanel.appendChild(photoFrame);
    document.body.appendChild(photoPanel);

    // The course template marks the current chapter with the class active.
    function updatePhotoPanel() {
        photoPanel.hidden =
            !downtownChapter.classList.contains('active');
    }

    // Watch for the template activating or leaving this chapter.
    const chapterObserver = new MutationObserver(updatePhotoPanel);

    chapterObserver.observe(downtownChapter, {
        attributes: true,
        attributeFilter: ['class']
    });

    updatePhotoPanel();
});

// Click a Chinatown visitor location to show its photograph and information.
document.addEventListener('DOMContentLoaded', function () {

    const map = window.map;
    const maplibregl = window.maplibregl;

    const placePopup = new maplibregl.Popup({
        maxWidth: '300px',
        anchor: 'right',
        offset: 14,
        closeOnMove: true
    });

    // Find a blue marker under the mouse.
    // This layer exists only in the Chinatown style.
    function getChinatownPlaces(e) {
        if (!map.getLayer('chinatown-points')) {
            return [];
        }

        return map.queryRenderedFeatures(e.point, {
            layers: ['chinatown-points']
        });
    }

    map.on('mousemove', function (e) {
        if (!map.getLayer('chinatown-points')) {
            return;
        }

        const places = getChinatownPlaces(e);

        map.getCanvas().style.cursor =
            places.length > 0 ? 'pointer' : '';
    });

    map.on('click', function (e) {
        const places = getChinatownPlaces(e);

        if (places.length === 0) {
            return;
        }

        const place = places[0];
        const properties = place.properties;

        // Build the popup using the fields saved in Maputnik.
        const content = document.createElement('div');
        content.style.fontFamily = 'Arial, sans-serif';
        content.style.fontSize = '13px';
        content.style.lineHeight = '1.5';
        content.style.maxHeight = '55vh';
        content.style.overflowY = 'auto';

        const title = document.createElement('p');
        title.textContent = properties.name;
        title.style.fontSize = '16px';
        title.style.fontWeight = 'bold';
        title.style.margin = '8px 0';
        content.appendChild(title);

        const address = document.createElement('p');
        address.textContent = properties.address;
        content.appendChild(address);

        const photograph = document.createElement('img');
        photograph.src = properties.image;
        photograph.alt = properties.image_alt;
        photograph.style.width = '100%';
        photograph.style.maxHeight = '180px';
        photograph.style.objectFit = 'contain';
        photograph.style.display = 'block';
        content.appendChild(photograph);

        const description = document.createElement('p');
        description.textContent = properties.description;
        content.appendChild(description);

        const tip = document.createElement('p');
        tip.textContent = 'Visitor tip: ' + properties.tip;
        content.appendChild(tip);

        const photoCredit = document.createElement('p');
        photoCredit.textContent = 'Photo source: ' + properties.photo_source;
        photoCredit.style.fontSize = '11px';
        photoCredit.style.color = '#666666';
        content.appendChild(photoCredit);

        const websiteParagraph = document.createElement('p');
        const websiteLink = document.createElement('a');
        websiteLink.href = properties.website;
        websiteLink.textContent = 'Place information / supplied photo source';
        websiteLink.target = '_blank';
        websiteLink.rel = 'noopener';
        websiteParagraph.appendChild(websiteLink);
        content.appendChild(websiteParagraph);

        const sourceParagraph = document.createElement('p');
        const sourceLink = document.createElement('a');
        sourceLink.href = properties.tip_source;
        sourceLink.textContent = "Tips adapted from Vancouver's Best Places";
        sourceLink.target = '_blank';
        sourceLink.rel = 'noopener';
        sourceParagraph.appendChild(sourceLink);
        content.appendChild(sourceParagraph);

        placePopup
            .setLngLat(place.geometry.coordinates)
            .setDOMContent(content)
            .addTo(map);
    });

    // Remove the popup when a chapter changes the map style.
    map.on('style.load', function () {
        placePopup.remove();
        map.getCanvas().style.cursor = '';
    });
});

    // Show the historical account during the Pacific Spirit Park chapter.
document.addEventListener('DOMContentLoaded', function () {

    const pacificChapter = document.getElementById('pacific-spirit');

    // Place the history panel on the right of the map.
    const historyPanel = document.createElement('div');
    historyPanel.id = 'pacific-history-panel';
    historyPanel.hidden = true;

    historyPanel.style.position = 'fixed';
    historyPanel.style.top = '100px';
    historyPanel.style.right = '20px';
    historyPanel.style.width = '34vw';
    historyPanel.style.maxWidth = '440px';
    historyPanel.style.height = '72vh';
    historyPanel.style.maxHeight = '680px';
    historyPanel.style.background = '#ffffff';
    historyPanel.style.borderRadius = '7px';
    historyPanel.style.boxShadow =
        '0 2px 8px rgba(0, 0, 0, 0.18)';
    historyPanel.style.overflow = 'hidden';
    historyPanel.style.zIndex = '5';

    // The embedded page scrolls vertically inside the panel.
    const historyFrame = document.createElement('iframe');
    historyFrame.src = 'about:blank';
    historyFrame.allowFullscreen = true;
    historyFrame.title =
        'Musqueam perspectives on Pacific Spirit Park';
    historyFrame.style.width = '100%';
    historyFrame.style.height = '100%';
    historyFrame.style.border = '0';

    historyPanel.appendChild(historyFrame);
    document.body.appendChild(historyPanel);

    // Follow the active chapter set by the course template.
        function updateHistoryPanel() {
        const active = pacificChapter.classList.contains('active');

        historyPanel.hidden = !active;

        if (active) {
            // Load the history page when entering Pacific Spirit.
            if (historyFrame.getAttribute('src') !== './pacific-history.html') {
                historyFrame.src = './pacific-history.html';
            }
        } else {
            // Unload the page to stop its video when leaving.
            if (historyFrame.getAttribute('src') !== 'about:blank') {
                historyFrame.src = 'about:blank';
            }
        }
    }

    const historyObserver = new MutationObserver(updateHistoryPanel);

    historyObserver.observe(pacificChapter, {
        attributes: true,
        attributeFilter: ['class']
    });

    updateHistoryPanel();

});

    // Explore the Canucks' two home arenas using a period slider.
document.addEventListener('DOMContentLoaded', function () {

    const map = window.map;
    const arenaChapter = document.getElementById('rogers-arena');

    // Create the history controls on the left of the map.
    const arenaPanel = document.createElement('div');
    arenaPanel.id = 'arena-history-panel';
    arenaPanel.hidden = true;

    arenaPanel.style.position = 'fixed';
    arenaPanel.style.top = '100px';
    arenaPanel.style.left = '20px';
    arenaPanel.style.width = '30vw';
    arenaPanel.style.maxWidth = '360px';
    arenaPanel.style.maxHeight = '72vh';
    arenaPanel.style.overflowY = 'auto';
    arenaPanel.style.padding = '16px';
    arenaPanel.style.boxSizing = 'border-box';
    arenaPanel.style.background = '#ffffff';
    arenaPanel.style.borderRadius = '7px';
    arenaPanel.style.boxShadow =
        '0 2px 8px rgba(0, 0, 0, 0.18)';
    arenaPanel.style.fontFamily = 'Arial, sans-serif';
    arenaPanel.style.fontSize = '13px';
    arenaPanel.style.lineHeight = '1.5';
    arenaPanel.style.zIndex = '5';

    // These controls stay together while their content changes.
    arenaPanel.innerHTML = `
        <h2 style="font-size: 19px; margin: 0 0 10px;">
            Two Arenas, One Team
        </h2>

        <p>
            Move the slider to explore the Canucks'
            former and later NHL home venues.
        </p>

        <label for="arenaSlider">Choose a home-venue period</label>

        <input
            id="arenaSlider"
            type="range"
            min="0"
            max="1"
            step="1"
            value="1"
            style="display: block; width: 100%; margin: 12px 0;"
        />

        <div style="display: flex; justify-content: space-between;">
            <span>1970–1995</span>
            <span>1995 onward</span>
        </div>

        <h3 id="arenaName" style="font-size: 16px;"></h3>
        <p id="arenaPeriod"></p>

        <img
            id="arenaPhoto"
            alt=""
            style="display: block; width: 100%;
                   max-height: 220px; object-fit: contain;"
        />

        <p id="arenaCaption"
           style="font-size: 11px; color: #666666;"></p>

        <p id="arenaDescription"></p>

        <p>
            <a id="arenaSource" target="_blank" rel="noopener">
                Read the source ↗
            </a>
        </p>

        <button id="showBothArenas"
                style="padding: 8px 12px; cursor: pointer;">
            Show both venues
        </button>

        <p style="font-size: 11px; color: #666666;">
            The slider selects venue periods, not photograph dates.
            The recording on the right is identified as Rogers Arena;
            it does not represent Pacific Coliseum's historical sounds.
        </p>
    `;

    document.body.appendChild(arenaPanel);

    const slider = document.getElementById('arenaSlider');
    const arenaName = document.getElementById('arenaName');
    const arenaPeriod = document.getElementById('arenaPeriod');
    const arenaPhoto = document.getElementById('arenaPhoto');
    const arenaCaption = document.getElementById('arenaCaption');
    const arenaDescription = document.getElementById('arenaDescription');
    const arenaSource = document.getElementById('arenaSource');

    // Read the two venue records saved in the Maputnik style.
    function getArenaFeatures() {
        if (!map.getLayer('canucks-venue-points')) {
            return [];
        }

        return map.getStyle().sources['canucks-venues'].data.features;
    }

    function updateArena() {
        const venues = getArenaFeatures();

        if (venues.length === 0) {
            return;
        }

        const venue = venues[Number(slider.value)];
        const properties = venue.properties;

        arenaName.textContent = properties.name;
        arenaPeriod.textContent = 'Canucks home venue: ' + properties.era;
        arenaPhoto.src = properties.image;
        arenaPhoto.alt = properties.image_caption;
        arenaCaption.textContent = properties.image_caption;
        arenaDescription.textContent = properties.description;
        arenaSource.href = properties.source;

        slider.setAttribute(
            'aria-valuetext',
            properties.name + ', ' + properties.era
        );

        // Move to the view selected earlier using the course helper.
        map.flyTo({
            center: venue.geometry.coordinates,
            zoom: Number(properties.view_zoom),
            pitch: 0,
            bearing: 0,
            duration: 1600
        });
    }

    slider.addEventListener('input', updateArena);

    // Reveal the geographic relationship between the two arenas.
    document.getElementById('showBothArenas')
        .addEventListener('click', function () {

            const venues = getArenaFeatures();

            if (venues.length === 0) {
                return;
            }

            const bounds = new window.maplibregl.LngLatBounds();

            venues.forEach(function (venue) {
                bounds.extend(venue.geometry.coordinates);
            });

            map.fitBounds(bounds, {
                padding: 80,
                maxZoom: 12,
                duration: 1600
            });
        });

    // Display this panel only during the Rogers Arena chapter.
    function updateArenaPanel() {
        const active = arenaChapter.classList.contains('active');

        arenaPanel.hidden = !active;

        if (active) {
            updateArena();
        }
    }

    const arenaObserver = new MutationObserver(updateArenaPanel);

    arenaObserver.observe(arenaChapter, {
        attributes: true,
        attributeFilter: ['class']
    });

    // Chapter styles load asynchronously, so also update once ready.
    map.on('style.load', function () {
        if (arenaChapter.classList.contains('active')) {
            updateArena();
        }
    });

    updateArenaPanel();
});

// Show historical information beside the Stanley Park recording.
document.addEventListener('DOMContentLoaded', function () {

    const stanleyChapter = document.getElementById('stanley-park');

    // Create a scrollable information page on the right.
    const stanleyPanel = document.createElement('div');
    stanleyPanel.id = 'stanley-history-panel';
    stanleyPanel.hidden = true;

    stanleyPanel.style.position = 'fixed';
    stanleyPanel.style.top = '100px';
    stanleyPanel.style.right = '20px';
    stanleyPanel.style.width = '34vw';
    stanleyPanel.style.maxWidth = '440px';
    stanleyPanel.style.height = '72vh';
    stanleyPanel.style.maxHeight = '680px';
    stanleyPanel.style.background = '#ffffff';
    stanleyPanel.style.borderRadius = '7px';
    stanleyPanel.style.boxShadow =
        '0 2px 8px rgba(0, 0, 0, 0.18)';
    stanleyPanel.style.overflow = 'hidden';
    stanleyPanel.style.zIndex = '5';

    const stanleyFrame = document.createElement('iframe');
    stanleyFrame.src = './stanley-history.html';
    stanleyFrame.title = 'Stanley Park historical information';
    stanleyFrame.style.width = '100%';
    stanleyFrame.style.height = '100%';
    stanleyFrame.style.border = '0';

    stanleyPanel.appendChild(stanleyFrame);
    document.body.appendChild(stanleyPanel);

    // Follow the chapter's active status in the course template.
    function updateStanleyPanel() {
        stanleyPanel.hidden =
            !stanleyChapter.classList.contains('active');
    }

    const stanleyObserver = new MutationObserver(updateStanleyPanel);

    stanleyObserver.observe(stanleyChapter, {
        attributes: true,
        attributeFilter: ['class']
    });

    updateStanleyPanel();
});
