const { addonBuilder } = require("stremio-addon-sdk");
const express = require("express");
const axios = require("axios");

// TMDB API key from Replit Secrets
const TMDB_API_KEY = process.env.TMDB_API_KEY;

if (!TMDB_API_KEY) {
    console.error("TMDB_API_KEY not set! Add it in Replit Secrets.");
    process.exit(1);
}

const manifest = {
    id: "org.example.disney",
    version: "1.0.0",
    name: "Disney+ Catalog",
    description: "Disney+ catalog for Stremio",
    resources: ["catalog"],
    types: ["movie", "series"],
    idPrefixes: ["disney:"]
};

const builder = new addonBuilder(manifest);

async function fetchDisneyContent(type) {
    try {
        const url = `https://api.themoviedb.org/3/discover/${type}?api_key=${TMDB_API_KEY}&with_watch_providers=337&watch_region=US&sort_by=popularity.desc`;
        const res = await axios.get(url);
        return (res.data.results || []).map(item => ({
            id: `disney:${type}:${item.id}`,
            name: item.title || item.name,
            type,
            poster: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_pat
