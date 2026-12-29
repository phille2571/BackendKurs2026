url=http://localhost:${PORT:-3000}/api

echo '--- GET /missions'
curl -s -i "$url/missions"
echo

echo '--- GET /missions/1'
curl -s -i "$url/missions/1"
echo

echo '--- POST /missions'
curl -s -i -X POST -H 'Content-Type: application/json' \
    -d '{"codename":"Chalet","location":"Geneve","danger":3,"briefing":"Investigate the mogul","agent_id":1}' "$url/missions"
echo

echo '--- PUT /missions/5'
curl -s -i -X PUT -H 'Content-Type: application/json' \
    -d '{"codename":"Chalet","location":"Geneve","danger":4,"briefing":"Investigate the mogul","agent_id":1}' "$url/missions/5"
echo

echo '--- DELETE /missions/5'
curl -s -i -X DELETE "$url/missions/5"
echo 

echo '--- GET a mission that does not exist: 404'
curl -s -i "$url/missions/999"
echo 

echo '--- GET an id that is not a number: 400'
curl -s -i "$url/missions/abcd"
echo

echo '--- POST without a codename: 400'
curl -s -i -X POST -H 'Content-Type: application/json' \
    -d '{"location":"Chalet","danger":3,"agent_id":1}' "$url/missions"
echo