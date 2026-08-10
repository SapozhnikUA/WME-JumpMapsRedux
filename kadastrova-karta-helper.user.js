// ==UserScript==
// @name         Kadastrova Karta - URL coordinates helper
// @namespace    kadastrova-karta-helper
// @version      1.0.0
// @description  Відкриває кадастрову карту на координатах lat/lon/zoom, переданих через URL
// @match        https://kadastrova-karta.com.ua/*
// @match        https://www.kadastrova-karta.com.ua/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const params = new URLSearchParams(window.location.search);

    const latParam = params.get('lat');
    const lonParam = params.get('lon');
    const zoomParam = params.get('zoom');

    const lat = latParam !== null
        ? Number.parseFloat(latParam)
        : 0;

    const lon = lonParam !== null
        ? Number.parseFloat(lonParam)
        : 0;

    const zoom = zoomParam !== null
        ? Number.parseInt(zoomParam, 10)
        : 0;

    // Перевірка значень
    const position = {
        lat: Number.isFinite(lat) && lat >= -90 && lat <= 90
            ? lat
            : 0,

        lng: Number.isFinite(lon) && lon >= -180 && lon <= 180
            ? lon
            : 0,

        zoom: Number.isFinite(zoom) && zoom >= 0 && zoom <= 25
            ? zoom
            : 0
    };

    if (position.lat === 0 && position.lng === 0 && position.zoom === 0) {
        console.debug(
            '[Kadastrova Karta Helper] No valid lat/lon/zoom parameters found in URL.'
        );
        return;
    }

    // Виконується ще на document-start, до завантаження body.
    localStorage.setItem(
        'map_last_position',
        JSON.stringify(position)
    );

    console.debug(
        '[Kadastrova Karta Helper] map_last_position:',
        position
    );
})();
