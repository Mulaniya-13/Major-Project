const key = mapToken;

const map = new maplibregl.Map({
    container: "map",
    style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${key}`,
    center: coordinates,
    zoom: 9
});

new maplibregl.Marker({ color: "red" })
    .setLngLat(coordinates)
    .setPopup(
        new maplibregl.Popup({ offset: 25 }).setHTML(
            `<h4>${title}</h4>
             <p>${locationName}</p>
             <p>Exact location provided after booking</p>`
        )
    )
    .addTo(map);