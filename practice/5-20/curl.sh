#!/usr/bin/env bash
# Requests to the film API, one per route and two that fail. Start the server first: npm run film-api
# Run with: bash practice/5-20/curl.sh

url=http://localhost:${PORT:-3000}/api

echo '--- POST /login'
TOKEN=$(curl -s -X POST -H 'Content-Type: application/json' \
  -d '{"username":"anna","password":"anna-password"}' "$url/login" | sed -E 's/.*"token":"([^"]+)".*/\1/')
echo "$TOKEN"
auth="Authorization: Bearer $TOKEN"

echo '--- GET /films'
curl -s "$url/films"
echo

echo '--- GET /films/1'
curl -s "$url/films/1"
echo

echo '--- POST /films'
curl -s -X POST -H "$auth" -H 'Content-Type: application/json' \
  -d '{"title":"Persona","year":1966,"rating":8.1,"director_id":3}' "$url/films"
echo

echo '--- PUT /films/7'
curl -s -X PUT -H "$auth" -H 'Content-Type: application/json' \
  -d '{"title":"Persona","year":1966,"rating":8.2,"director_id":3}' "$url/films/7"
echo

echo '--- DELETE /films/7'
curl -s -i -X DELETE -H "$auth" "$url/films/7"
echo

echo '--- GET a film that does not exist'
curl -s -i "$url/films/1000"
echo 

echo '--- POST without a title' 
curl -s -i -X POST -H "$auth" -H 'Content-Type: application/json' \
  -d '{"year":1966, "rating":8.1,"director_id":3}' "$url/films"
echo

echo '--- DELETE /films/1 without a token: 401'
curl -s -i -X DELETE "$url/films/1"
echo

echo '--- GET /reviews: only the reviews of anna'
curl -s -H "$auth" "$url/reviews"
echo

echo '--- POST /reviews'
curl -s -X POST -H "$auth" -H 'Content-Type: application/json' -d '{"film_id":6,"stars":4}' "$url/reviews"
echo

echo '--- GET /reviews/3, a review of ben: 404'
curl -s -i -H "$auth" "$url/reviews/3"
echo
