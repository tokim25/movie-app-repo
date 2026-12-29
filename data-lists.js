// Curated lists: MOVIE_LISTS is a hand-picked, ordered set of catalog nums
// per list. Shelf shows them under "Browse by"; a list with a `season`
// ({from, to} as "MM-DD", may wrap the new year) is put first while in
// season, and every in-season list (up to 3, in this order) gets a card on Tonight.
// Lists describe what is in the films (a holiday, a sport, a decade), never
// which families they suit. Lists without a `season` (or `dates`) are never pushed on
// Tonight. Rules for adding entries: real catalog nums only, in the order a
// parent would want to see them; a list needs at least 5 titles that fit the
// selected kids before the app shows it at all. `copy` is the one line under
// the name on its passport card, and an optional `short` name (up to 22
// characters) goes on its coming-attraction ticket when the full name is long.
const MOVIE_LISTS = Object.freeze([
  {
    // Hanukkah moves every year, so it uses real date ranges (from three
    // days before the first candle to the last night) instead of a season.
    // Dates checked against hebcal.com on 2026-11-15; add a year each
    // December. It sits ahead of Christmas so its short window gets the
    // first Tonight card, and needs only 2 fitting titles (tokim25, 2026-11-15:
    // show it even when only two fit) because so few Hanukkah films exist.
    id: 'hanukkah',
    short: 'Hanukkah',
    name: 'Hanukkah movies',
    copy: 'Candles, latkes and a Rugrats special.',
    blurb: 'The story of the Hanukkah lights, a Rugrats special and two films with a Hanukkah at their heart.',
    dates: [['2026-12-01', '2026-12-12'], ['2027-12-21', '2028-01-01'], ['2028-12-09', '2028-12-20'], ['2029-11-28', '2029-12-09'], ['2030-12-17', '2030-12-28']],
    minFit: 2,
    pins: [1155, 1156, 617, 197]
  },
  {
    // Lunar New Year moves with the Chinese calendar. Dates run from a week
    // before the first day of the new year to the Lantern Festival (day 15).
    // New year days checked 2026-12-26: 2027-02-06, 2028-01-26, 2029-02-13,
    // 2030-02-03, 2031-01-23. Add a year each January. It sits ahead of
    // Ramadan so its shorter window gets the first Tonight card.
    id: 'lunar-new-year',
    short: 'Lunar New Year',
    name: 'Lunar New Year movies',
    copy: 'Dragons, dumplings and family.',
    blurb: 'A Peppa Pig film about the holiday itself, then dragons, pandas and family stories set in China or in Chinese families elsewhere.',
    dates: [['2027-01-30', '2027-02-20'], ['2028-01-19', '2028-02-09'], ['2029-02-06', '2029-02-27'], ['2030-01-27', '2030-02-17'], ['2031-01-16', '2031-02-06']],
    minFit: 2,
    pins: [1760, 15, 513, 286, 51, 50, 1913, 497, 528, 1060, 211, 2001]
  },
  {
    // Ramadan and Eid move through the Gregorian calendar. These calculated
    // North American dates come from the Fiqh Council of North America and
    // can vary by a day with local moon sighting; checked 2026-11-16.
    id: 'ramadan-eid',
    short: 'Ramadan & Eid',
    name: 'Ramadan nights and Eid mornings',
    copy: 'Faith, family and a joyful Eid morning.',
    blurb: 'Muslim children and families at the center, from Ramadan reflection to the joy of Eid.',
    dates: [['2027-02-08', '2027-03-10'], ['2028-01-28', '2028-02-27'], ['2029-01-16', '2029-02-15'], ['2030-01-05', '2030-02-05'], ['2030-12-26', '2031-01-25']],
    minFit: 1,
    pins: [1157, 1158, 1160, 84, 1159, 63]
  },
  {
    // Passover moves with the Hebrew calendar. Dates run from a week before
    // the first seder to the last day of Passover, worked out with the Gauss
    // Passover formula and checked against known years on 2026-11-22. Add a
    // year each spring. Few family Passover films exist, so it needs only 2.
    id: 'passover',
    short: 'Passover',
    name: 'Passover movies',
    copy: 'Moses, matzah and a puppet seder.',
    blurb: 'The Exodus story for different ages, from a puppet seder to three big retellings.',
    dates: [['2027-04-14', '2027-04-29'], ['2028-04-03', '2028-04-18'], ['2029-03-23', '2029-04-07'], ['2030-04-10', '2030-04-25']],
    minFit: 2,
    pins: [1170, 500, 1171, 1912]
  },
  {
    // Easter (Western date) moves too: two weeks before through Easter
    // Monday. Dates computed with the standard Gregorian Easter algorithm.
    id: 'easter',
    short: 'Easter',
    name: 'Easter movies',
    copy: 'Egg hunts, bunnies and a beagle.',
    blurb: 'Specials, cartoons and an old musical for the weeks around Easter.',
    dates: [['2027-03-14', '2027-03-29'], ['2028-04-02', '2028-04-17'], ['2029-03-18', '2029-04-02'], ['2030-04-07', '2030-04-22']],
    minFit: 3,
    pins: [1174, 1175, 1173, 1176, 1172, 521, 1177, 1178, 1416, 1419, 1474, 1892, 1957, 2013, 2034]
  },
  {
    // US Thanksgiving, the fourth Thursday of November. It starts on
    // November 3 so it doesn't overlap Día de los Muertos, which ends
    // November 2, and sits ahead of Christmas so it comes first on Tonight
    // until Thanksgiving Day.
    id: 'thanksgiving',
    short: 'Thanksgiving',
    name: 'Thanksgiving movies',
    copy: 'Toast, popcorn and two runaway turkeys.',
    blurb: 'A Peanuts classic, a Pooh feast and a turkey comedy for November.',
    dates: [['2026-11-03', '2026-11-26'], ['2027-11-03', '2027-11-25'], ['2028-11-03', '2028-11-23'], ['2029-11-03', '2029-11-22'], ['2030-11-03', '2030-11-28']],
    minFit: 2,
    pins: [1179, 1181, 1180, 1866]
  },
  {
    id: 'christmas',
    short: 'Christmas',
    name: 'Christmas movies',
    copy: 'Cocoa, cardigans and a reindeer or two.',
    blurb: 'Specials, classics and newer favorites for the weeks before Christmas.',
    season: { from: '11-20', to: '12-26' },
    pins: [1137, 863, 1138, 864, 917, 1501, 1502, 1505, 1523, 1504, 1503, 1506, 653, 624, 966, 1142, 663, 1498, 962, 390, 112, 1118, 463, 908, 909, 1030, 115, 866, 381, 1083, 1075, 178, 186, 229, 559, 660, 959, 250, 1049, 1061, 1149, 1211, 1216, 1221, 1235, 1245, 1246, 1284, 1296, 1326, 1369, 1372, 1381, 1386, 1408, 1429, 1430, 1449, 1451, 1454, 1455, 1456, 1457, 1458, 1459, 1460, 1464, 1465, 1467, 1469, 1492, 1494, 1497, 1499, 1500, 1508, 1507, 1509, 1510,1524, 1541, 1572, 1573, 1590, 1599, 1611, 1632, 1636, 1655, 1658, 1663, 1674, 1678, 1687, 1712, 1736, 1752, 1758, 1787, 1790, 1791, 1792, 1809, 1827, 1838, 1849, 1850, 1856, 1860, 1881, 1884, 1888, 1897, 1931, 1933, 1944, 1962, 1970, 1975, 1984, 1987, 1999, 2024, 2055, 2060, 2062, 2063, 2103, 2110]
  },
  {
    id: 'snow-day',
    name: 'Snow day',
    copy: 'Sleds, snowmen and a lot of ice.',
    blurb: 'Snow, ice and sled dogs for the cold months.',
    season: { from: '12-01', to: '02-28' },
    pins: [103, 305, 546, 1138, 966, 645, 968, 969, 936, 408, 422, 465, 387, 596, 414, 1095, 478, 1197, 1211, 1241, 1381, 1429, 1430, 1433, 1451, 1468, 1541, 1573, 1611, 1674, 1768, 1810, 1864, 1962, 1966, 1977, 1995]
  },
  {
    id: 'spooky-not-too-scary',
    short: 'Spooky',
    name: 'Spooky but not too scary',
    copy: 'Friendly ghosts and goofy monsters.',
    blurb: 'Pumpkins, friendly ghosts and goofy monsters for October.',
    season: { from: '10-01', to: '10-31' },
    pins: [1139, 1146, 929, 1103, 1104, 1106, 142, 143, 202, 213, 1094, 1098, 1099, 209, 216, 626, 642, 87, 1109, 1110, 1028, 1029, 594, 475, 1191, 1262, 1269, 1325, 1334, 1401, 1477, 1484, 1567, 1691, 1692, 1715, 1724, 1767, 1793, 1794, 1805, 1821, 1879, 1960, 2098, 2099]
  },
  {
    // Sits after Spooky so Spooky comes first on Tonight through October 31.
    id: 'dia-de-los-muertos',
    short: 'Día de los Muertos',
    name: 'Día de los Muertos',
    copy: 'Marigolds, music and family memories.',
    blurb: 'Stories about remembering the people we love, from a preschool special to Coco.',
    season: { from: '10-25', to: '11-02' },
    minFit: 2,
    pins: [1182, 1183, 111, 1133, 1094, 1194, 1691]
  },
  {
    id: 'baseball',
    short: 'Baseball',
    name: 'Baseball movies',
    copy: 'Sandlots, big leagues, one good dog.',
    blurb: 'Sandlots, big leagues and one very good dog, for baseball season.',
    season: { from: '03-20', to: '10-31' },
    pins: [71, 1067, 391, 410, 445, 583, 196, 1205, 1232, 1291, 1292, 1339, 1345, 1399, 1418, 1538, 1652, 1657, 1723, 1776, 1808, 1894, 1896, 1906, 1945, 1972]
  },
  {
    id: 'nothing-but-net',
    name: 'Nothing but net',
    copy: 'Big shots, buzzer beaters and one very good dog.',
    blurb: 'Basketball dreams, unlikely teams and players learning when to pass.',
    pins: [399, 869, 140, 187, 197, 1035, 1199, 1279, 1353, 1354, 1370, 1424, 1639, 1695, 1696, 1699, 1727, 1780, 2010, 2033]
  },
  {
    id: 'the-beautiful-game',
    name: 'The beautiful game',
    copy: 'Big goals and teams built from scratch.',
    blurb: 'Soccer stories about finding your position, your people and the back of the net.',
    pins: [1069, 664, 582, 43, 1081, 1519, 1773, 1802, 1948, 1985, 2021]
  },
  {
    id: 'friday-night-football',
    short: 'Football nights',
    name: 'Friday night football',
    copy: 'Hail Marys, hard hits and second chances.',
    blurb: 'Football teams and families learning what matters after the whistle.',
    pins: [1143, 581, 1068, 406, 424, 468, 132, 1287, 1315, 1317, 1350, 1483, 1620, 1643, 1859, 1880, 1947, 2053]
  },
  {
    id: 'ice-snow-and-underdogs',
    short: 'Ice & snow',
    name: 'Ice, snow and underdogs',
    copy: 'Skates, snowboards and one fast bobsled.',
    blurb: 'Cold-weather competitors finding their nerve on ice, snow and the bobsled track.',
    pins: [206, 851, 234, 162, 414, 387, 596, 1095, 1210, 1251, 1361, 1605, 1654, 1768, 1810, 2049]
  },
  {
    id: 'wheels-and-waves',
    name: 'Wheels and waves',
    copy: 'Boards, bikes and the courage to commit.',
    blurb: 'Surfers, skaters and racers chasing the next wave, turn or finish line.',
    pins: [1119, 158, 170, 162, 179, 194, 171, 1080, 1120, 1209, 1212, 1267, 1273, 1306, 1307, 1412, 1444, 1544, 1641, 1834, 1858]
  },
  {
    id: 'girls-in-the-game',
    name: 'Girls in the game',
    copy: 'They came to play—and changed the field.',
    blurb: 'Girls competing, leading and making room for the athletes coming next.',
    pins: [170, 187, 194, 206, 234, 1068, 1095, 63, 190, 1218, 1231, 1251, 1258, 1267, 1276, 1291, 1297, 1353, 1355, 1361, 1424, 1519, 1530, 1544, 1583, 1629, 1641, 1693, 1726, 1754, 1802, 1862, 1880, 1907, 1942, 1958, 1985, 2035, 2057]
  },
  {
    id: 'black-joy-family-big-dreams',
    short: 'Black joy',
    name: 'Black joy, family and big dreams',
    copy: 'Big imaginations, close families and room to shine.',
    blurb: 'Black children and families finding joy, chasing ambitions and showing up for one another.',
    pins: [299, 636, 49, 125, 214, 55, 869, 919, 468, 80, 93, 1195, 1198, 1200, 1213, 1219, 1220, 1235, 1246, 1282, 1283, 1317, 1330, 1374, 1377, 1388, 1393, 1418, 1488, 1491, 1613, 1631, 1664, 1727, 1753, 1772, 1780, 1782, 1785, 1789, 1807, 1859, 1862, 1880, 1899, 1907, 1916, 1926, 1962, 1991, 2035, 2039, 2049]
  },
  {
    id: 'latino-families-many-stories',
    short: 'Latino families',
    name: 'Latino families, many stories',
    copy: 'Music, adventure and families with plenty to say.',
    blurb: 'Latino children and families at the center of stories about home, memory, courage and celebration.',
    pins: [11, 111, 23, 122, 661, 133, 190, 567, 1091, 1147, 448, 1193, 1194, 1196, 1237, 1242, 1263, 1283, 1414, 1423, 1435, 1436, 1438, 1547, 1649, 1662, 1691, 1692, 1707, 1732, 1740, 1773, 1894, 1981, 1987, 2028]
  },
  {
    id: 'asian-families-many-stories',
    short: 'Asian families',
    name: 'Asian families, many stories',
    copy: 'Tradition, change and adventures of their own.',
    blurb: 'Distinct East, South, Southeast and Central Asian stories about family, heritage and growing into yourself.',
    pins: [15, 50, 248, 211, 51, 48, 286, 497, 1093, 1157, 63, 73, 1199, 1236, 1254, 1324, 1353, 1412, 1463, 1476, 1496, 1543, 1593, 1601, 1668, 1684, 1685, 1686, 1694, 1699, 1701, 1720, 1733, 1755, 1760, 1771, 1788, 1804, 1814, 1836, 1869, 1913, 1950, 1958, 1992, 2054, 2097]
  },
  {
    id: 'more-than-one-culture-at-home',
    short: 'More than one culture',
    name: 'More than one culture at home',
    copy: 'Families shaped by more than one story.',
    blurb: 'Multiracial, blended, adoptive and bicultural families finding their own way to belong together.',
    pins: [45, 1161, 457, 408, 636, 1162, 1193, 1196, 1199, 1239, 1376, 1428, 1438, 1478, 1645, 1684, 1749, 1814, 1869]
  },
  {
    id: 'families-with-pride',
    name: 'Families with pride',
    copy: 'Queer kids, parents and love, right at home.',
    blurb: 'Stories where LGBTQ+ kids, parents and partners are part of the family—not a punchline or a passing cameo.',
    pins: [306, 53, 252, 496, 1163, 1164, 1400, 1612, 1825, 1887]
  },
  {
    id: 'muslim-kids-at-the-center',
    short: 'Muslim kids',
    name: 'Muslim kids at the center',
    copy: 'Their homes, hopes and everyday courage.',
    blurb: 'Stories that put Muslim children, families and communities at the heart of the frame.',
    minFit: 1,
    pins: [1157, 1158, 84, 63, 1159, 1160, 1478, 1928, 1929]
  },
  {
    id: 'sibling-teams',
    name: 'Sibling teams',
    copy: 'Built-in teammates, occasional rivals.',
    blurb: 'Brothers and sisters who squabble, solve problems and show up for one another.',
    pins: [103, 305, 35, 292, 489, 11, 53, 294, 1184, 1191, 1221, 1226, 1304, 1305, 1313, 1318, 1332, 1372, 1413, 1420, 1427, 1461, 1473, 1479, 1484, 1486, 1492, 1496, 1530, 1531, 1558, 1571, 1583, 1603, 1627, 1635, 1654, 1668, 1676, 1680, 1698, 1720, 1749, 1769, 1780, 1786, 1803, 1823, 1882, 1898, 1909, 1946, 1974, 1988, 1990, 2007, 2023, 2026, 2035, 2057, 2077, 2087, 2106]
  },
  {
    id: 'girls-lead-the-way',
    short: 'Girls lead',
    name: 'Girls lead the way',
    copy: 'Brave choices and big ideas.',
    blurb: 'Girls taking the lead with courage, curiosity and their own point of view.',
    pins: [303, 286, 48, 491, 118, 125, 80, 104, 650, 93, 1184, 1185, 1194, 1195, 1198, 1200, 1208, 1213, 1214, 1218, 1219, 1220, 1224, 1226, 1231, 1235, 1237, 1239, 1246, 1254, 1255, 1256, 1258, 1260, 1261, 1263, 1271, 1283, 1289, 1303, 1304, 1306, 1307, 1321, 1334, 1335, 1337, 1338, 1347, 1348, 1358, 1361, 1364, 1369, 1378, 1379, 1387, 1395, 1400, 1404, 1414, 1424, 1425, 1426, 1427, 1431, 1434, 1437, 1439, 1442, 1452, 1463, 1473, 1479, 1486, 1487, 1488, 1491, 1492, 1493, 1495, 1496, 1517, 1525, 1526, 1527, 1528, 1529, 1530, 1532, 1533, 1534, 1535, 1536, 1543, 1551, 1601, 1603, 1608, 1610, 1613, 1615, 1616, 1619, 1621, 1635, 1637, 1641, 1647, 1648, 1659, 1662, 1672, 1678, 1690, 1693, 1701, 1706, 1708, 1722, 1726, 1733, 1734, 1742, 1743, 1751, 1755, 1759, 1761, 1769, 1777, 1785, 1798, 1801, 1822, 1829, 1830, 1837, 1854, 1855, 1898, 1919, 1928, 1929, 1965, 1993, 1995, 2000, 2006, 2023, 2041, 2106, 2108]
  },
  {
    id: 'food-family-and-the-table',
    short: 'Food & family',
    name: 'Food, family and the table',
    copy: 'Recipes, restaurants and room for everyone.',
    blurb: 'Food as craft, memory and the thing that brings a family back around the same table.',
    pins: [485, 299, 1071, 1002, 1031, 9, 104, 11, 1321, 1439, 1478, 1518, 1570, 1675, 1745, 1746, 1869, 1962, 1987, 2012, 2051, 2063]
  },
  {
    id: 'inventors-and-problem-solvers',
    short: 'Problem-solvers',
    name: 'Inventors and problem-solvers',
    copy: 'Tinker, test, fail, try again.',
    blurb: 'Curious kids and grown-ups who build, experiment and find another way through.',
    pins: [302, 297, 397, 382, 548, 646, 109, 93, 78, 53, 1189, 1196, 1202, 1204, 1207, 1217, 1222, 1224, 1246, 1272, 1277, 1285, 1298, 1299, 1314, 1323, 1328, 1346, 1356, 1361, 1363, 1364, 1380, 1385, 1395, 1436, 1446, 1448, 1461, 1470, 1473, 1535, 1548, 1549, 1554, 1604, 1613, 1617, 1622, 1631, 1661, 1774, 1784, 1803, 1852, 1883, 1885, 1929, 1963, 1997, 2008, 2109]
  },
  {
    id: 'around-the-world',
    name: 'Around the world',
    copy: 'A passport full of stories.',
    blurb: 'Family stories and adventures rooted in places and cultures around the world.',
    pins: [1, 111, 657, 637, 63, 80, 78, 72, 655, 1158, 104, 1193, 1194, 1205, 1210, 1215, 1221, 1230, 1231, 1236, 1244, 1254, 1270, 1279, 1312, 1316, 1344, 1352, 1414, 1438, 1444, 1447, 1452, 1463, 1492, 1537, 1546, 1571, 1583, 1616, 1633, 1634, 1644, 1665, 1675, 1678, 1679, 1693, 1694, 1716, 1720, 1725, 1740, 1741, 1756, 1760, 1763, 1780, 1801, 1804, 1836, 1857, 1858, 1874, 1893, 1903, 1911, 1922, 1924, 1940, 1948, 1966, 1982, 1997, 2029, 2037, 2038, 2041, 2046, 2068, 2075, 2076, 2086, 2089]
  },
  {
    id: 'good-teammates',
    name: 'Good teammates',
    copy: 'Winning, and losing, together.',
    blurb: 'Teams that win, and lose, by sticking together.',
    pins: [596, 851, 852, 1068, 1069, 71, 387, 406, 414, 448, 391, 1081, 187, 190, 169, 197, 214, 664, 1192, 1199, 1205, 1208, 1209, 1210, 1212, 1217, 1218, 1223, 1229, 1231, 1232, 1237, 1238, 1241, 1253, 1255, 1260, 1262, 1272, 1280, 1287, 1291, 1292, 1297, 1298, 1305, 1307, 1310, 1314, 1315, 1319, 1322, 1330, 1347, 1354, 1355, 1356, 1360, 1365, 1379, 1380, 1385, 1391, 1393, 1399, 1411, 1423, 1424, 1427, 1432, 1436, 1449, 1471, 1472, 1475, 1479, 1483, 1484, 1525, 1529, 1532, 1535, 1536, 1548, 1549, 1552, 1602, 1603, 1615, 1620, 1624, 1626, 1639, 1657, 1666, 1679, 1694, 1705, 1727, 1762, 1820, 1826, 1834, 1835, 1877, 1902, 1906, 1915, 1926, 1947, 2039, 2053, 2061, 2065, 2066, 2067]
  },
  {
    id: 'underdogs',
    short: 'Underdogs',
    name: 'Underdogs who never quit',
    copy: 'Long shots who keep on going.',
    blurb: 'Long shots who keep going when nobody expects them to.',
    pins: [1119, 523, 488, 1080, 1085, 435, 387, 1067, 410, 420, 414, 664, 571, 991, 96, 448, 445, 90, 424, 132, 1196, 1199, 1207, 1218, 1222, 1227, 1231, 1232, 1250, 1252, 1255, 1258, 1260, 1267, 1286, 1287, 1288, 1318, 1320, 1339, 1350, 1354, 1391, 1406, 1411, 1412, 1418, 1423, 1424, 1436, 1476, 1483, 1487, 1544, 1605, 1615, 1626, 1629, 1639, 1641, 1643, 1657, 1679, 1683, 1686, 1690, 1694, 1699, 1723, 1726, 1731, 1734, 1744, 1754, 1772, 1775, 1880, 1894, 1947, 2012, 2021, 2028, 2038, 2041, 2057, 2080, 2096]
  },
  {
    id: 'eighties',
    short: 'The ’80s',
    name: 'What Mom & Dad watched: the ’80s',
    copy: 'The ones you wore out on tape.',
    blurb: 'The movies a lot of parents grew up on.',
    pins: [36, 70, 88, 114, 119, 1, 621, 617, 279, 382, 379, 901, 872, 840, 841, 912, 913, 104, 866, 129, 1059, 90, 902, 906, 876, 1310, 1320, 1345, 1354, 1429, 1441, 1520, 1550, 1730, 1747, 1799, 1818, 1843, 1848, 1850, 1875, 1941, 1956, 2017]
  },
  {
    id: 'nineties',
    short: 'The ’90s',
    name: 'What Mom & Dad watched: the ’90s',
    copy: 'Big musicals and the first Toy Story.',
    blurb: 'Nineties classics, from Disney musicals to the Sandlot.',
    pins: [101, 281, 282, 4, 286, 110, 389, 116, 118, 1066, 71, 387, 1067, 596, 115, 624, 626, 929, 395, 397, 869, 606, 605, 594, 599, 602, 881, 1203, 1207, 1222, 1257, 1263, 1291, 1338, 1342, 1383, 1402, 1405, 1521, 1561, 1567, 1571, 1579, 1582, 1586, 1593, 1607, 1670, 1837, 1974, 1978, 1992, 2022, 2028, 2030, 2043, 2045, 2064, 2072, 2106]
  },
  {
    id: 'summer-break',
    name: 'Summer break',
    copy: 'Beaches, camps and long, lazy days.',
    blurb: 'Beaches, camps, road trips and long summer days.',
    season: { from: '06-01', to: '08-31' },
    pins: [12, 1, 9, 71, 632, 1105, 292, 303, 1119, 606, 150, 156, 603, 578, 654, 407, 227, 561, 1091, 1077, 1126, 92, 1240, 1318, 1327, 1341, 1414, 1475, 1532, 1561, 1562, 1626, 1628, 1705, 1732, 1776, 1793, 1837, 1858, 1945, 1969, 2029, 2043, 2077]
  },
  {
    id: 'back-to-school',
    name: 'Back to school',
    copy: 'New classrooms and first-day jitters.',
    blurb: 'New classrooms, new kids and first days, for the start of the school year.',
    season: { from: '08-15', to: '09-15' },
    pins: [10, 492, 118, 1010, 974, 549, 955, 543, 466, 1017, 160, 214, 155, 125, 85, 140, 98, 1001, 498, 89, 1352, 1387, 1409, 1427, 1487, 1589, 1606, 1706, 1724, 1766, 1785, 1789, 1814, 2018, 2085]
  },
  {
    id: 'studio-ghibli',
    short: 'Studio Ghibli',
    name: 'Studio Ghibli, where to start',
    copy: 'Totoro first, then wander on.',
    blurb: 'The Japanese studio behind Totoro, in a good order to watch it.',
    pins: [1, 104, 9, 831, 820, 829, 121, 827, 828, 832, 825, 835, 833, 823, 824, 836, 834, 837, 830, 822, 826]
  },
  {
    id: 'dogs',
    name: 'Dog movies',
    copy: 'Good dogs, lost dogs, sled dogs.',
    blurb: 'Good dogs, lost dogs, sled dogs and one dog who plays basketball.',
    pins: [266, 268, 389, 298, 936, 399, 1079, 74, 395, 597, 422, 408, 465, 278, 380, 1051, 427, 555, 339, 423, 157, 464, 394, 1153, 442, 973, 915, 275, 338, 1192, 1208, 1209, 1243, 1281, 1305, 1319, 1322, 1391, 1413, 1430, 1531, 1541, 1546, 1547, 1576, 1595, 1674, 1709, 1735, 1762, 1763, 1764, 1768, 1770, 1783, 1810, 1826, 1833, 1856, 1966, 1983, 2014, 2081, 2082, 2090]
  },
  {
    id: 'read-the-book-first',
    name: 'Read the book first',
    copy: 'Read it at bedtime, watch it Friday.',
    blurb: 'Films of children’s books, from picture books to chapter books, to read before you watch.',
    pins: [1132, 1144, 1018, 1071, 6, 5, 641, 994, 396, 113, 67, 118, 116, 542, 1010, 974, 531, 74, 47, 14, 39, 870, 92, 425, 98, 57, 105, 1014, 1016, 1017, 1021, 70, 30, 1190, 1194, 1206, 1207, 1224, 1248, 1258, 1268, 1270, 1271, 1274, 1280, 1334, 1336, 1337, 1378, 1383, 1387, 1402, 1404, 1408, 1410, 1419, 1428, 1429, 1437, 1449, 1451, 1454, 1455, 1473, 1481, 1482, 1486, 1487, 1489, 1492, 1514, 1515, 1518, 1526, 1528, 1545, 1576, 1579, 1589, 1601, 1606, 1607, 1608, 1612, 1616, 1618, 1647, 1672, 1703, 1717, 1721, 1723, 1735, 1742, 1743, 1766, 1769, 1798, 1802, 1812, 1822, 1837, 1839, 1848, 1854, 1855, 1868, 1869, 1871, 1879, 1882, 1903, 1905, 1909, 1913, 1917, 1918, 1962, 1966, 1976, 1996, 2011, 2014, 2017, 2018, 2022, 2031, 2041, 2044, 2093, 2095, 2101, 2103, 2104, 2106, 2108]
  },
  {
    id: 'award-winners',
    short: 'Oscar winners',
    name: 'Oscar winners: Best Animated Feature',
    copy: 'Every Best Animated winner we have.',
    blurb: 'Every winner of the Academy Award for Best Animated Feature that is in the catalog, newest first.',
    pins: [673, 837, 11, 49, 495, 133, 111, 13, 10, 302, 103, 491, 557, 494, 22, 109, 485, 968, 508, 489, 2, 121, 502, 1798, 1800, 1824]
  },
  {
    id: 'funny-for-grown-ups-too',
    short: 'Funny for grown-ups',
    name: 'Funny for grown-ups too',
    copy: 'Jokes for them, and jokes for you.',
    blurb: 'Comedies with jokes for the kids and a second layer of jokes for the adults on the couch.',
    pins: [120, 5, 310, 4, 439, 106, 290, 18, 502, 513, 1071, 524, 47, 762, 53, 537, 489, 13, 133, 70, 1086, 1203, 1331, 1383, 1466, 1586, 1651, 1671, 1730, 1816, 1853, 1865, 1895, 1941, 2043, 2058, 2073, 2079]
  },
  {
    id: 'made-by-hand',
    name: 'Made by hand',
    copy: 'Puppets moved one frame at a time.',
    blurb: 'Stop-motion films, where every puppet and set was moved by hand one frame at a time.',
    pins: [7, 665, 1089, 102, 508, 1121, 664, 540, 113, 396, 672, 1145, 626, 69, 442, 650, 971, 972, 973, 1130, 1230, 1296, 1364, 1372, 1381, 1662, 1804, 1807, 1842, 1957, 1963, 2005]
  },
  {
    id: 'real-life-adventures',
    short: 'Real-life adventures',
    name: 'Real-life adventures',
    copy: 'Penguins, polar bears, true stories.',
    blurb: 'True stories and nature documentaries, from penguins and polar bears to a girl who hunts with an eagle.',
    pins: [21, 471, 470, 446, 455, 478, 16, 17, 66, 61, 63, 58, 86, 85, 60, 83, 1186, 1188, 1194, 1195, 1196, 1197, 1198, 1200, 1204, 1205, 1207, 1210, 1213, 1219, 1220, 1222, 1225, 1227, 1235, 1238, 1243, 1244, 1247, 1251, 1253, 1256, 1259, 1263, 1267, 1272, 1276, 1277, 1279, 1281, 1282, 1283, 1287, 1290, 1295, 1298, 1299, 1312, 1315, 1316, 1317, 1320, 1328, 1333, 1340, 1346, 1349, 1353, 1356, 1357, 1358, 1363, 1370, 1371, 1373, 1374, 1376, 1377, 1380, 1384, 1388, 1390, 1391, 1393, 1400, 1402, 1403, 1406, 1411, 1418, 1423, 1424, 1425, 1426, 1433, 1434, 1436, 1438, 1439, 1444, 1446, 1450, 1468, 1470, 1476, 1483, 1485, 1490, 1512, 1516, 1522, 1540, 1542, 1544, 1551, 1553, 1557, 1559, 1560, 1563, 1569, 1570, 1577, 1581, 1583, 1587, 1588, 1591, 1592, 1595, 1605, 1609, 1612, 1614, 1617, 1619, 1620, 1622, 1624, 1629, 1630, 1632, 1633, 1634, 1637, 1639, 1640, 1642, 1643, 1644, 1646, 1654, 1665, 1666, 1667, 1669, 1670, 1673, 1675, 1677, 1679, 1690, 1693, 1699, 1702, 1716, 1727, 1740, 1741, 1746, 1753, 1756, 1757, 1761, 1764, 1772, 1773, 1774, 1775, 1777, 1779, 1781, 1784, 1785, 1789, 1795, 1797, 1801, 1811, 1813, 1817, 1824, 1828, 1841, 1857, 1858, 1859, 1861, 1862, 1870, 1873, 1874, 1885, 1886, 1894, 1896, 1899, 1901, 1902, 1907, 1908, 1911, 1926, 1927, 1928, 1942, 1946, 1947, 1948, 1949, 1953, 1955, 1958, 1971, 1972, 1977, 1981, 1982, 1991, 2010, 2012, 2035, 2038, 2049, 2051, 2053, 2057, 2083, 2090, 2096, 2102, 2109]
  },
  {
    id: 'sing-along-musicals',
    name: 'Sing-along musicals',
    copy: 'Songs you will hum all week.',
    blurb: 'Big, hummable songs the whole family ends up singing, from Disney favorites to the classic stage musicals.',
    pins: [270, 101, 103, 300, 286, 19, 29, 30, 282, 279, 303, 11, 67, 612, 28, 615, 299, 285, 353, 1001, 1037, 385, 1201, 1206, 1215, 1216, 1229, 1242, 1246, 1268, 1271, 1278, 1303, 1344, 1351, 1368, 1369, 1383, 1404, 1420, 1441, 1443, 1462, 1475, 1495, 1525, 1527, 1528, 1532, 1545, 1568, 1627, 1630, 1638, 1648, 1650, 1653, 1676, 1685, 1697, 1703, 1713, 1728, 1771, 1782, 1783, 1794, 1805, 1807, 1831, 1832, 1916, 1944, 1952, 1979, 2020, 2054, 2072, 2075, 2076, 2078, 2080, 2085, 2091, 2092, 2093]
  },
  // The age lists are the one exception to "never which families they suit"
  // (tokim25, 2026-12-25). Each has 25 picks inside one CSM age range: mostly
  // titles audiences rate highest on TMDB, plus eight lesser-known ones.
  // They are hand-picked, so don't append new titles to them by default.
  {
    id: 'ages-2-to-4',
    name: 'Ages 2 to 4',
    copy: 'Gentle first favorites.',
    blurb: 'Twenty-five picks rated ages 2 to 4 by Common Sense Media, from Winnie the Pooh to the Gruffalo, with a few that are easy to miss.',
    pins: [273, 1274, 271, 1996, 1429, 264, 1229, 1131, 570, 1979, 329, 1525, 1280, 1766, 1234, 1135, 263, 1288, 2025, 332, 1136, 1190, 1278, 967, 1997]
  },
  {
    id: 'ages-5-to-6',
    name: 'Ages 5 to 6',
    copy: 'Big stories for new big kids.',
    blurb: 'Twenty-five picks rated ages 5 to 6 by Common Sense Media. Totoro, Simba and Moana are here, along with a few you may have missed.',
    pins: [1, 282, 109, 655, 4, 22, 865, 303, 10, 943, 2, 104, 38, 120, 485, 1204, 11, 12, 1764, 30, 300, 1086, 19, 28, 1716]
  },
  {
    id: 'ages-7-to-8',
    name: 'Ages 7 to 8',
    copy: 'Bigger adventures, braver heroes.',
    blurb: 'Twenty-five picks rated ages 7 to 8 by Common Sense Media. Robots, aliens and Luke Skywalker, plus a few lesser-known films worth finding.',
    pins: [542, 111, 36, 1050, 302, 123, 1995, 13, 829, 58, 53, 820, 2017, 489, 657, 618, 537, 113, 1277, 49, 990, 1230, 838, 54, 1223]
  },
  {
    id: 'ages-9-to-10',
    name: 'Ages 9 to 10',
    copy: 'Big ideas and bigger laughs.',
    blurb: 'Twenty-five picks rated ages 9 to 10 by Common Sense Media. Time machines, true stories and a baseball team in a sandlot, with a few lesser-known finds.',
    pins: [88, 121, 133, 80, 98, 71, 2057, 465, 93, 1387, 985, 69, 1463, 114, 1207, 1196, 650, 406, 1662, 1914, 94, 1425, 1150, 1983, 1384]
  },
  {
    id: 'ages-11-to-12',
    name: 'Ages 11 to 12',
    copy: 'For kids ready for more.',
    blurb: 'Twenty-five picks rated ages 11 to 12 by Common Sense Media. These run longer and more intense, so check the watch notes before you press play.',
    pins: [2065, 130, 2069, 1159, 881, 78, 1130, 413, 1164, 1351, 1222, 1020, 1694, 741, 973, 1373, 2068, 1583, 1515, 1899, 826, 1947, 472, 2070, 1675]
  },
  {
    id: 'my-first-movie',
    name: 'My first movie',
    copy: 'Gentle stories for little viewers.',
    blurb: 'An easy way into a full movie, with clear stories, familiar faces and mild moments of suspense. The watch notes can help you pick a first one.',
    pins: [967, 273, 1229, 927, 1131, 329, 570, 1053, 943, 1, 1288, 1322, 1537, 1606, 1649, 1799, 1846, 1890, 1921, 1922, 1923, 1951, 1952, 1959, 1961, 1970, 1973, 1979, 1980, 1996, 1997, 1998, 2004, 2019, 2020, 2025]
  },
  {
    id: 'under-an-hour',
    name: 'Under an hour',
    copy: 'A whole story in less than 60 minutes.',
    blurb: 'Short stories, specials and documentaries that fit in less than an hour. Pick a picture-book adventure or spend the evening learning something together.',
    pins: [32, 1135, 1136, 1274, 1190, 59, 1277, 61, 1206, 1055, 1426, 1282, 1485, 1488, 1491, 1492, 1493, 1494, 1496, 1537, 1551, 1564, 1574, 1591, 1602, 1603, 1604, 1606, 1631, 1642, 1649, 1654, 1658, 1661, 1672, 1674, 1805, 1808, 1820, 1821, 1827, 1838, 1850, 1857, 1870, 1877, 1886, 1917, 1919, 1933, 1935, 1936, 1937, 1944, 1949, 1951, 1952, 1959, 1960, 1962, 1969, 1970, 1973, 1991, 1994, 1996, 2005, 2008, 2009, 2019, 2020, 2025, 2026, 2034, 2047, 2055, 2056, 2099]
  },
  {
    id: 'almost-no-talking',
    name: 'Almost no talking',
    copy: 'Stories you can follow by watching.',
    blurb: 'The action, faces and music do most of the storytelling. Some films have a few words, songs or title cards.',
    pins: [7, 107, 673, 665, 1429, 1230, 380, 836, 607, 1265, 1564, 1646, 1863, 1864, 1954, 2005, 2017, 2047, 2083, 2107]
  },
  {
    id: 'start-a-movie-series',
    name: 'Start a movie series',
    copy: 'Begin with the first adventure.',
    blurb: 'Start here when a film series is new to your family. Each pick begins its own story and has a sequel in the catalog.',
    pins: [5, 4, 103, 14, 389, 486, 13, 513, 19, 18, 122, 964, 39, 870, 1492, 1531, 1819, 2065, 2075, 2081, 2084]
  },
  {
    id: 'under-90-minutes',
    name: 'Under 90 minutes',
    copy: 'A whole movie before bedtime.',
    blurb: 'Full stories that fit a short movie night. Every film runs under 90 minutes.',
    pins: [116, 290, 1131, 4, 7, 113, 632, 301, 389, 272, 264, 1484, 1525, 1526, 1527, 1528, 1529, 1530, 1531, 1532, 1533, 1534, 1535, 1536, 1539, 1547, 1548, 1549, 1550, 1613, 1625, 1626, 1628, 1634, 1636, 1644, 1650, 1652, 1660, 1673, 1826, 1828, 1829, 1833, 1834, 1835, 2073, 2083, 2087, 2090, 2102, 2107]
  },
  {
    id: 'overlooked-favorites',
    name: 'Overlooked favorites',
    copy: 'Smaller films with devoted audiences.',
    blurb: 'A sea legend, a friendship between a bear and a mouse, and other films with strong audience ratings that are easy to miss.',
    pins: [657, 655, 105, 54, 637, 1014, 836, 125, 1230, 1084, 636]
  },
  {
    id: 'big-screen-night',
    name: 'Big-screen night',
    copy: 'Turn down the lights.',
    blurb: 'Comic-book cityscapes, dragon flights and ocean worlds that reward a bigger picture and good sound.',
    pins: [133, 14, 36, 282, 9, 109, 19, 254, 18, 833, 1384, 1543, 1642, 1659, 1800, 1806, 1819, 1914, 2002, 2061, 2065, 2066, 2067, 2069]
  },
  {
    id: 'big-feelings',
    name: 'Big feelings',
    copy: 'Something to talk about after.',
    blurb: 'Stories about grief, friendship and belonging. Open a film’s watch notes for a question to ask after the credits.',
    pins: [672, 10, 542, 292, 1, 111, 12, 22, 49, 98, 425, 1488, 1489, 1538, 1543, 1610, 1640, 1647, 1813, 1923, 2006, 2017, 2039]
  },
  {
    id: 'mystery-night',
    name: 'Mystery night',
    copy: 'Follow the clues together.',
    blurb: 'Missing animals, stolen jewels and buried secrets. Pick a suspect or make a guess before the reveal.',
    pins: [13, 127, 277, 508, 838, 865, 835, 346, 274, 1265, 876, 1597, 1608, 1635, 1793, 1794, 1868, 2002, 2007, 2018, 2032, 2050, 2058, 2070, 2071, 2108]
  },
  {
    id: 'losing-someone-we-love',
    short: 'Losing someone',
    name: 'Losing someone we love',
    copy: 'Gentle stories about grief and remembering.',
    blurb: 'Films where a character loses a parent, grandparent, friend or pet, from gentle picture-book stories to tearjerkers for older kids. Open a film’s watch notes to see what happens before you start.',
    pins: [6, 984, 15, 20, 22, 111, 282, 621, 35, 302, 657, 37, 458, 1014, 338, 425, 62, 1012, 1489, 1538, 1543, 1560, 1564, 1643, 1647, 1662, 1796, 1825, 1829, 1839, 1843, 1872, 1918, 1964, 1978, 1983, 1992, 2003, 2006, 2011, 2016, 2054, 2064, 2088, 2089, 2097, 2106]
  },
  {
    id: 'grandparents',
    name: 'Grandparents',
    copy: 'Wise, funny and full of stories.',
    blurb: 'Grandparents at the heart of the story, from a family trip to see Grandpère to a boy and his grandfather in Mexico.',
    pins: [1201, 1266, 989, 625, 303, 11, 37, 827, 1104, 1246, 111, 1084, 672, 306, 1435, 191, 1193, 1438, 1487, 1488, 1494, 1531, 1560, 1564, 1565, 1628, 1874, 1913, 1919, 1925, 1962, 1995, 2003, 2006, 2016, 2029, 2036, 2041]
  },
  {
    id: 'adopted-and-found-families',
    short: 'Found families',
    name: 'Adopted and found families',
    copy: 'Families made by choosing each other.',
    blurb: 'Adoption, foster care and families built by choice, from a mouse adopted by the Littles to a robot raising a gosling.',
    pins: [1278, 639, 278, 671, 922, 287, 292, 652, 655, 22, 5, 518, 615, 409, 391, 618, 297, 641, 1079, 112, 542, 1161, 127, 1014, 1655, 1799, 1823, 1825, 1829, 1842, 1882, 1907, 1925, 1964, 1976, 1980, 1989, 1993, 2001, 2004, 2030, 2033, 2068, 2073]
  },
  {
    id: 'when-parents-live-apart',
    short: 'Parents apart',
    name: 'When parents live apart',
    copy: 'Two homes, still one family.',
    blurb: 'Kids whose parents are divorced, separated or far away, and the families they make work.',
    pins: [1221, 606, 172, 182, 155, 57, 390, 1289, 1097, 117, 600, 1489, 1899, 1909, 1985, 2042, 2048, 2077]
  },
  {
    id: 'kids-with-disabilities',
    short: 'Disability stories',
    name: 'Kids with disabilities at the center',
    copy: 'Their goals, their friends, their way.',
    blurb: 'Deaf, blind, autistic and disabled kids and teens leading their own stories, plus the families and teachers beside them.',
    pins: [484, 654, 1297, 1059, 199, 188, 171, 369, 1238, 1277, 1377, 1435, 1292, 1281, 97, 1387, 1324, 1425, 1287, 1358, 98, 1485, 1494, 1544, 1553, 1558, 1560, 1612, 1660, 1796, 1813, 1817, 1843, 1903, 2064]
  },
  {
    id: 'kindness-and-fitting-in',
    short: 'Kindness',
    name: 'Kindness and fitting in',
    copy: 'Being different, and being kind.',
    blurb: 'Bullies, outsiders and kids who don’t quite fit, and the kindness that changes things.',
    pins: [301, 255, 107, 5, 120, 662, 527, 936, 292, 196, 12, 64, 32, 466, 231, 46, 542, 284, 118, 125, 98, 1484, 1486, 1488, 1494, 1529, 1532, 1534, 1545, 1626, 1637, 1638, 1648, 1651, 1660, 1672, 1673, 1817, 1822, 1827, 1830, 1849, 1903, 1935, 1968, 1969, 1998, 2015, 2018, 2033, 2064, 2086, 2087, 2098]
  },
  {
    id: 'superheroes-kid-sized',
    short: 'Kid-sized heroes',
    name: 'Superheroes, kid-sized',
    copy: 'Capes and powers, without the PG-13 punch.',
    blurb: 'Superhero films rated for ages 8 and under by Common Sense Media, for kids who want heroes before the big Marvel and DC films.',
    pins: [1192, 1427, 517, 795, 167, 302, 427, 762, 1262, 65, 417, 489, 490, 1154, 770, 1539, 1613, 1815, 1821, 1826, 1835, 2008, 2030, 2100]
  },
  {
    id: 'space-and-stars',
    short: 'Space and stars',
    name: 'Space and stars',
    copy: 'Rockets, rovers and friendly aliens.',
    blurb: 'Astronauts, aliens and planets, from a little Mars rover to the real Apollo missions.',
    pins: [1428, 1204, 66, 15, 25, 75, 1167, 496, 363, 1296, 527, 437, 515, 982, 996, 36, 293, 123, 1213, 1233, 1363, 1356, 93, 1207, 1011, 1196, 1380, 1222, 1536, 1565, 1579, 1623, 1818, 1819, 1820, 1844, 1861, 1873, 1875, 1885, 1902, 1908, 1938, 1994, 2009, 2069]
  },
  {
    id: 'dinosaurs',
    name: 'Dinosaurs',
    copy: 'Long necks, sharp teeth, big feet.',
    blurb: 'Dinosaur films from a preschool train ride to Jurassic Park for older kids.',
    pins: [1202, 1187, 1125, 621, 944, 945, 946, 950, 289, 941, 1359, 1360, 678, 254, 964, 8, 881, 1549, 1878, 1923, 1980, 1989, 2101]
  },
  {
    id: 'under-the-sea',
    short: 'Under the sea',
    name: 'Under the sea',
    copy: 'Reefs, whales and one lost clownfish.',
    blurb: 'Oceans, reefs, whales and mermaids, in cartoons and real underwater footage.',
    pins: [1135, 1327, 1053, 1055, 9, 279, 2, 484, 303, 12, 471, 16, 578, 538, 675, 1119, 654, 506, 86, 1390, 1384, 83, 1540, 1592, 1644, 1795, 1874, 1955, 1965, 2095]
  },
  {
    id: 'robots',
    name: 'Robots',
    copy: 'Beep, boop, best friends.',
    blurb: 'Robot friends, robot helpers and a few robots who need to learn what feelings are.',
    pins: [646, 109, 644, 1167, 302, 236, 116, 46, 53, 542, 161, 879, 1011, 1554, 1659, 1806, 1943, 1963, 2017]
  },
  {
    id: 'pirates-and-treasure',
    short: 'Pirates and treasure',
    name: 'Pirates and treasure',
    copy: 'Maps, ships and an X that marks the spot.',
    blurb: 'Treasure maps, pirate ships and buried gold, from Jake’s Never Land crew to the Goonies.',
    pins: [1365, 1189, 333, 312, 1121, 1383, 349, 265, 337, 42, 293, 341, 602, 114, 413, 1531, 1851, 2002, 2022, 2071, 2104]
  },
  {
    id: 'take-care-of-the-planet',
    short: 'Care for the planet',
    name: 'Take care of the planet',
    copy: 'Forests, oceans and the creatures in them.',
    blurb: 'Stories and documentaries about protecting forests, oceans and wildlife, and kids who speak up for the Earth.',
    pins: [1055, 9, 109, 1144, 1244, 623, 66, 955, 1299, 1433, 1468, 551, 280, 577, 170, 204, 54, 60, 1446, 1270, 1259, 83, 1358, 824, 1490, 1540, 1542, 1551, 1577, 1587, 1633, 1634, 1642, 1644, 1659, 1795, 1808, 1818, 1828, 1829, 1836, 1874, 1901, 1911, 1930, 1940, 1974, 2000, 2076, 2102]
  },
  {
    id: 'horses',
    name: 'Horse movies',
    copy: 'Wild horses and the kids who ride them.',
    blurb: 'Wild mustangs, racehorses and the riders who love them, plus a zebra who thinks he is one.',
    pins: [918, 669, 32, 503, 628, 1258, 173, 1085, 1080, 535, 166, 435, 1487, 1530, 1584, 1796, 1839, 1840, 1919, 1988, 2029, 2047, 2096]
  },
  {
    id: 'black-history',
    short: 'Black history',
    name: 'Black history and civil rights',
    copy: 'People who changed things, and how they did it.',
    blurb: 'Black Americans who made history and stories about the fight for civil rights, from animated shorts for younger kids to films for ages 10 and up. Open a film’s watch notes first, because many show racism and violence.',
    pins: [1870, 1200, 1753, 1418, 1282, 1991, 93, 1785, 168, 1491, 1195, 1213, 1198, 406, 1926, 1247, 1953, 1639, 1908, 1782, 2053, 2049, 1294, 1781, 1219, 1376, 1772, 1859]
  },
  {
    id: 'spies-and-heists',
    name: 'Spies and heists',
    copy: 'Secret gadgets, stolen jewels and big plans.',
    blurb: 'Kid spies, reformed crooks and very complicated plans, from the Bad Guys to Hitchcock for older kids.',
    pins: [47, 122, 52, 976, 865, 956, 1535, 237, 1022, 1023, 205, 245, 487, 1070, 2079, 1097, 354, 370, 1452, 1480, 2002, 182, 1895, 1482, 2070, 2032]
  },
  {
    id: 'time-travel',
    name: 'Time travel',
    copy: 'Time machines, wrong turns and second chances.',
    blurb: 'Trips to the past and the future, from Mr. Peabody and Sherman to Marty McFly.',
    pins: [524, 297, 88, 1180, 941, 185, 1753, 217, 1223, 1929, 482, 134, 379, 366, 855, 1520, 1521, 1310, 1967]
  }
]);


// The Lists tab groups the year-round lists onto themed shelves. Seasonal
// lists sit in "In season" while in season and "Coming back later" when not,
// so they don't belong on a shelf. Every year-round list must be on exactly
// one shelf (validate-data.mjs checks).
const MOVIE_LIST_SHELVES = Object.freeze([
  { id: 'by-age', name: 'Movies by age', aside: 'Top-rated picks and hidden gems', lists: ['ages-2-to-4', 'ages-5-to-6', 'ages-7-to-8', 'ages-9-to-10', 'ages-11-to-12'] },
  { id: 'movie-night-picks', name: 'Movie night picks', aside: 'Pick the kind of night you want', lists: ['under-90-minutes', 'overlooked-favorites', 'big-screen-night', 'big-feelings', 'mystery-night', 'spies-and-heists'] },
  { id: 'family-movie-shortcuts', name: 'Family movie shortcuts', aside: 'When you know what will work tonight', lists: ['my-first-movie', 'under-an-hour', 'almost-no-talking', 'start-a-movie-series'] },
  { id: 'story-time', name: 'Story time', aside: 'Books, puppets and songs', lists: ['read-the-book-first', 'studio-ghibli', 'made-by-hand', 'sing-along-musicals'] },
  { id: 'kids-keep-asking', name: 'They keep asking for', aside: 'Space, dinosaurs, the sea and more', lists: ['space-and-stars', 'time-travel', 'dinosaurs', 'under-the-sea', 'robots', 'pirates-and-treasure', 'horses'] },
  { id: 'families-and-neighbors', name: 'Families and neighbors', aside: 'Home, identity and the wider world', lists: ['muslim-kids-at-the-center', 'black-joy-family-big-dreams', 'black-history', 'latino-families-many-stories', 'asian-families-many-stories', 'more-than-one-culture-at-home', 'families-with-pride', 'kids-with-disabilities', 'sibling-teams', 'food-family-and-the-table', 'around-the-world'] },
  { id: 'life-at-home', name: 'Life at home', aside: 'For the big moments families go through', lists: ['losing-someone-we-love', 'grandparents', 'adopted-and-found-families', 'when-parents-live-apart'] },
  { id: 'game-day', name: 'Game day', aside: 'Courts, fields, ice and open water', lists: ['nothing-but-net', 'the-beautiful-game', 'friday-night-football', 'ice-snow-and-underdogs', 'wheels-and-waves', 'girls-in-the-game'] },
  { id: 'brave-and-curious', name: 'Brave and curious', aside: 'Leaders, makers and bright ideas', lists: ['girls-lead-the-way', 'inventors-and-problem-solvers', 'superheroes-kid-sized', 'take-care-of-the-planet'] },
  { id: 'cheer-them-on', name: 'Cheer them on', aside: 'Teams, long shots, good dogs', lists: ['good-teammates', 'underdogs', 'kindness-and-fitting-in', 'dogs', 'real-life-adventures'] },
  { id: 'from-the-grown-ups', name: 'From the grown-ups', aside: 'The ones you remember', lists: ['eighties', 'nineties', 'funny-for-grown-ups-too', 'award-winners'] }
]);
// One small two-tone icon per list (32x32, currentColor plus var(--icon-tint)),
// drawn for this app. Shown on the Shelf tile and the Tonight season card.
const LIST_ICONS = Object.freeze({
  'ages-2-to-4': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="16" width="12" height="12" rx="2" fill="var(--icon-1)" stroke="currentColor"/><rect x="16" y="16" width="12" height="12" rx="2" fill="var(--icon-2)" stroke="currentColor"/><rect x="10" y="4" width="12" height="12" rx="2" fill="var(--icon-3)" stroke="currentColor"/></g></svg>',
  'ages-5-to-6': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3.5c5 0 8.5 3.8 8.5 8.6 0 5-4.3 9.4-8.5 9.4s-8.5-4.4-8.5-9.4c0-4.8 3.5-8.6 8.5-8.6z" fill="var(--icon-1)" stroke="currentColor"/><path d="m14 24.5 2-3 2 3z" fill="var(--icon-2)" stroke="currentColor"/><path d="M16 24.5c0 2-2.5 2-2.5 4" fill="none" stroke="currentColor"/></g></svg>',
  'ages-7-to-8': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3.5 27 12 15.5 23.5 8 12z" fill="var(--icon-1)" stroke="currentColor"/><path d="M17 3.5 15.5 23.5M8 12h19" fill="none" stroke="currentColor"/><path d="M15.5 23.5c-3 0-3 3-6 3s-3 2-5 2" fill="none" stroke="currentColor"/></g></svg>',
  'ages-9-to-10': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="21" r="5" fill="var(--icon-1)" stroke="currentColor"/><circle cx="23.5" cy="21" r="5" fill="var(--icon-1)" stroke="currentColor"/><path d="M8.5 21 13 12h8l2.5 9M13 12l3.5 9H8.5m8 0L21 12l-1-3.5h3.5M11 12h3.5" fill="none" stroke="currentColor"/></g></svg>',
  'ages-11-to-12': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="12" fill="var(--icon-1)" stroke="currentColor"/><path d="m21.5 10.5-3.5 7.5-7.5 3.5L14 14z" fill="var(--icon-2)" stroke="currentColor"/></g></svg>',
  'my-first-movie': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7" width="25" height="18" rx="3" fill="var(--icon-1)" stroke="currentColor"/><path d="m16 10 1.5 4.1 4.5.1-3.6 2.8 1.3 4.2-3.7-2.6-3.7 2.6 1.3-4.2L10 14.2l4.5-.1z" fill="var(--icon-2)" stroke="currentColor"/></g></svg>',
  'under-an-hour': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5h16M8 27h16M10 5c0 6 1.5 8.8 6 11-4.5 2.2-6 5-6 11m12-22c0 6-1.5 8.8-6 11 4.5 2.2 6 5 6 11" fill="var(--icon-1)" stroke="currentColor"/><path d="m12 24 4-3 4 3z" fill="var(--icon-2)" stroke="currentColor"/></g></svg>',
  'almost-no-talking': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 16S8.5 8 16 8s12.5 8 12.5 8-5 8-12.5 8S3.5 16 3.5 16z" fill="var(--icon-1)" stroke="currentColor"/><circle cx="16" cy="16" r="3.75" fill="var(--icon-2)" stroke="currentColor"/></g></svg>',
  'start-a-movie-series': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="4.5" width="16" height="20" rx="2" fill="var(--icon-2)" stroke="currentColor"/><rect x="5" y="7.5" width="16" height="20" rx="2" fill="var(--icon-1)" stroke="currentColor"/><path d="m10.5 15 3-2v9m-2.5 0H16" fill="none" stroke="currentColor"/></g></svg>',
  'under-90-minutes': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="10.5" fill="var(--icon-1)" stroke="currentColor"/><path d="M16 9v7l5 3M12 3h8" fill="none" stroke="currentColor"/></g></svg>',
  'overlooked-favorites': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5-6h12l5 6-11 14z" fill="var(--icon-1)" stroke="currentColor"/><path d="M5 12h22m-15 0 4 14 4-14" fill="none" stroke="currentColor"/></g></svg>',
  'big-screen-night': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="6" width="25" height="16" rx="2" fill="var(--icon-1)" stroke="currentColor"/><path d="m13 10 7 4-7 4z" fill="var(--icon-2)" stroke="currentColor"/><path d="M10 26h12" fill="none" stroke="currentColor"/></g></svg>',
  'big-feelings': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h22v15H15l-6 5v-5H5z" fill="var(--icon-1)" stroke="currentColor"/><path d="M16 17c-2-1.5-4-3-4-5 0-2.5 3-3 4-1 1-2 4-1.5 4 1 0 2-2 3.5-4 5z" fill="var(--icon-2)" stroke="currentColor"/></g></svg>',
  'mystery-night': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="13" r="7.5" fill="var(--icon-1)" stroke="currentColor"/><path d="m19 19 7 7m-15-13h4m-2-2v4" fill="none" stroke="currentColor"/></g></svg>',
  "passover": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" x=\"3.5\" y=\"13.5\" width=\"15\" height=\"14.5\" rx=\"1.5\"/><path fill=\"currentColor\" d=\"M7 17.2h1.6v1.6H7zM11.2 17.2h1.6v1.6h-1.6zM15.4 17.2H17v1.6h-1.6zM7 22h1.6v1.6H7zM11.2 22h1.6v1.6h-1.6zM15.4 22H17v1.6h-1.6z\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M19.5 4.5h8.5l-.8 6.2a3.5 3.5 0 0 1-6.9 0z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M23.75 14.2v12.8M20.3 27.5h6.9\"/></svg>",
  "easter": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 3.5c5.4 0 9.5 8.2 9.5 14.2a9.5 9.5 0 0 1-19 0C6.5 11.7 10.6 3.5 16 3.5z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M7 15.8l3-2.6 3 2.6 3-2.6 3 2.6 3-2.6 3 2.6\"/><circle fill=\"currentColor\" cx=\"12\" cy=\"21.8\" r=\"1.4\"/><circle fill=\"currentColor\" cx=\"16\" cy=\"23.2\" r=\"1.4\"/><circle fill=\"currentColor\" cx=\"20\" cy=\"21.8\" r=\"1.4\"/><circle fill=\"currentColor\" cx=\"16\" cy=\"9.2\" r=\"1.3\"/></svg>",
  "thanksgiving": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M3.5 17.5C5 11.8 10 8.5 16 8.5s11 3.3 12.5 9z\"/><path fill=\"currentColor\" d=\"M3 17h26a1 1 0 0 1 1 1.2l-1.7 7.2a2 2 0 0 1-2 1.6H5.7a2 2 0 0 1-2-1.6L2 18.2A1 1 0 0 1 3 17z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M10 15.5l2.6-4.4M15 15.5l2.6-5.4M20 15.5l2.6-3.8\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M13 3.2q-1.4 1.5 0 3M18 2.6q-1.4 1.5 0 3\"/></svg>",
  "dia-de-los-muertos": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"11\" cy=\"11\" r=\"7.5\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M11 3.8v3M11 15.2v3M3.8 11h3M15.2 11h3M5.9 5.9 8 8M14 14l2.1 2.1M16.1 5.9 14 8M8 14l-2.1 2.1\"/><circle fill=\"currentColor\" cx=\"11\" cy=\"11\" r=\"2.6\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M11 18.5v9.5M11 24.5c-2.6-.2-4.4-1.6-5-3.8 2.4-.2 4.2.9 5 3.8z\"/><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" x=\"19.5\" y=\"15.5\" width=\"8\" height=\"12.5\" rx=\"1.2\"/><path fill=\"currentColor\" d=\"M23.5 5.6c2.1 2.6 2.7 4.4 2.7 5.6a2.7 2.7 0 0 1-5.4 0c0-1.2.6-3 2.7-5.6z\"/></svg>",
  "christmas": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 3.5 22 12h-3l6 10H7l6-10h-3z\"/><rect fill=\"currentColor\" x=\"13.5\" y=\"22\" width=\"5\" height=\"5.5\" rx=\"1\"/><circle fill=\"currentColor\" cx=\"13.2\" cy=\"18.2\" r=\"1.6\"/><circle fill=\"currentColor\" cx=\"19\" cy=\"15.6\" r=\"1.6\"/><circle fill=\"currentColor\" cx=\"16\" cy=\"9.6\" r=\"1.4\"/></svg>",
  "snow-day": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M11.6 22.5V18.2C8.6 17.8 6.3 15.2 6.7 12.4c.3-1.7 2.3-2 3.4-.8l1.5 1.7v-2.8a5.6 5.6 0 0 1 11.2 0v12z\"/><rect fill=\"currentColor\" x=\"10.2\" y=\"22\" width=\"14\" height=\"5.8\" rx=\"1.6\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M5.2 2.6v5.2M2.95 3.9l4.5 2.6M2.95 6.5l4.5-2.6M27.2 7v5.2M24.95 8.3l4.5 2.6M24.95 10.9l4.5-2.6\"/></svg>",
  "spooky-not-too-scary": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M7.5 27.5V14.5a8.5 8.5 0 0 1 17 0v13l-2.83-2.2-2.84 2.2-2.83-2.2-2.83 2.2-2.84-2.2z\"/><ellipse fill=\"currentColor\" cx=\"12.7\" cy=\"14.8\" rx=\"1.5\" ry=\"2\"/><ellipse fill=\"currentColor\" cx=\"19.3\" cy=\"14.8\" rx=\"1.5\" ry=\"2\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M14.3 19.4q1.7 1.5 3.4 0\"/></svg>",
  "baseball": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"16\" cy=\"16\" r=\"11.5\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M9.4 6.6c3.8 4.6 3.8 14.2 0 18.8M22.6 6.6c-3.8 4.6-3.8 14.2 0 18.8\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M9.6 10.6l2.6-1.1M10.6 14.6h2.8M10.6 17.4h2.8M9.6 21.4l2.6 1.1M22.4 10.6l-2.6-1.1M21.4 14.6h-2.8M21.4 17.4h-2.8M22.4 21.4l-2.6 1.1\"/></svg>",
  "good-teammates": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M14.6 28v-2.6a6.3 6.3 0 0 1 12.6 0V28z\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"20.9\" cy=\"13.8\" r=\"3.3\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M4.8 28v-2.6a6.3 6.3 0 0 1 12.6 0V28z\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"11.1\" cy=\"13.8\" r=\"3.3\"/><path fill=\"currentColor\" d=\"M16 3.6c-.8-1.5-3.2-1.2-3.2.6 0 1.4 1.8 2.5 3.2 3.5 1.4-1 3.2-2.1 3.2-3.5 0-1.8-2.4-2.1-3.2-.6z\"/></svg>",
  "underdogs": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 22.5V12.5\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 16.5c-4.2 0-7.6-2.2-8.2-6.6 4.4-.4 7.8 1.8 8.2 6.6z\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 13c.4-4.6 3.8-7.6 9-7.6-.2 4.6-3.8 7.4-9 7.6z\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M3 22.5h9.8l2 3 1.2-2.2 1.2 2.2 2-3H29v5.5H3z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M10.6 20.4 8.6 19.4M21.4 20.4l2-1\"/></svg>",
  "eighties": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M10 11V7.5h12V11\"/><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" x=\"2.5\" y=\"11\" width=\"27\" height=\"15.5\" rx=\"3\"/><circle fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"9\" cy=\"19.5\" r=\"4\"/><circle fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"23\" cy=\"19.5\" r=\"4\"/><path fill=\"currentColor\" d=\"M9 17.7a1.8 1.8 0 1 0 .01 0zM23 17.7a1.8 1.8 0 1 0 .01 0z\"/><rect fill=\"currentColor\" x=\"14\" y=\"14\" width=\"4\" height=\"4.5\" rx=\"0.8\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M14.3 22.5h3.4\"/></svg>",
  "nineties": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" x=\"7.5\" y=\"2.5\" width=\"17\" height=\"27\" rx=\"3\"/><rect fill=\"currentColor\" x=\"10.5\" y=\"5.5\" width=\"11\" height=\"9\" rx=\"1.5\"/><path fill=\"currentColor\" d=\"M11.4 19.2h1.9v-1.9h1.8v1.9H17v1.8h-1.9v1.9h-1.8V21h-1.9z\" transform=\"translate(-0.6 0)\"/><circle fill=\"currentColor\" cx=\"20.6\" cy=\"18.8\" r=\"1.4\"/><circle fill=\"currentColor\" cx=\"18.6\" cy=\"22\" r=\"1.4\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M14 26.2h1.6M17.4 26.2H19\"/></svg>",
  "summer-break": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 1.8v2.4M16 27.8v2.4M1.8 16h2.4M27.8 16h2.4M6 6l1.7 1.7M24.3 24.3 26 26M26 6l-1.7 1.7M7.7 24.3 6 26\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"16\" cy=\"16\" r=\"8.6\"/><path fill=\"currentColor\" d=\"M10.2 13.6h5v1.9a2.5 2.5 0 0 1-5 0zM16.8 13.6h5v1.9a2.5 2.5 0 0 1-5 0z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M15 14.2h2M13 20q3 2.2 6 0\"/></svg>",
  "back-to-school": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M12.5 7.5V6a3.5 3.5 0 0 1 7 0v1.5\"/><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" x=\"6.5\" y=\"7.5\" width=\"19\" height=\"21\" rx=\"6\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M6.8 14.2q9.2 3.4 18.4 0\"/><rect fill=\"currentColor\" x=\"10.5\" y=\"18.5\" width=\"11\" height=\"7.5\" rx=\"2\"/><path fill=\"currentColor\" d=\"M14.6 17.6h2.8v2.2h-2.8z\"/></svg>",
  "studio-ghibli": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 5V2.8M16 16v8.6a2.3 2.3 0 0 1-4.6 0\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M3.8 16C3.8 9.5 9.3 5 16 5s12.2 4.5 12.2 11c-2-1.5-4.1-1.5-6.1 0-2-1.5-4.1-1.5-6.1 0-2-1.5-4.1-1.5-6.1 0-2-1.5-4.1-1.5-6.1 0z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 5c-2.6 2.6-3.6 6.4-3.4 10.4M16 5c2.6 2.6 3.6 6.4 3.4 10.4\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M6 20.5l-1 2.6M23.6 20.5l-1 2.6M26.6 24.5l-1 2.6\"/></svg>",
  "dogs": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"16\" cy=\"17.5\" r=\"9.5\"/><path fill=\"currentColor\" d=\"M10 8.6C5.2 7.6 2.6 12 3.4 18.4c.2 1.6 1.7 2.1 2.7 1C8.4 17 9.6 13.4 10 8.6zM22 8.6c4.8-1 7.4 3.4 6.6 9.8-.2 1.6-1.7 2.1-2.7 1C23.6 17 22.4 13.4 22 8.6z\"/><circle fill=\"currentColor\" cx=\"12.6\" cy=\"16.2\" r=\"1.45\"/><circle fill=\"currentColor\" cx=\"19.4\" cy=\"16.2\" r=\"1.45\"/><path fill=\"currentColor\" d=\"M13.8 20.2h4.4c.4 0 .6.4.4.7l-1.7 1.9c-.5.5-1.3.5-1.8 0l-1.7-1.9c-.2-.3 0-.7.4-.7z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 22.6v1.4c-.8 1.2-2.4 1.2-3 .2M16 24c.8 1.2 2.4 1.2 3 .2\"/></svg>",
  "read-the-book-first": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 9.2C12.4 6.6 7.6 6.2 3 7.2v18c4.6-1 9.4-.6 13 2z\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 9.2c3.6-2.6 8.4-3 13-2v18c-4.6-1-9.4-.6-13 2z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M6.4 12.4c2.2-.3 4.4-.1 6.2.6M6.4 16.4c2.2-.3 4.4-.1 6.2.6M6.4 20.4c2.2-.3 4.4-.1 6.2.6M19.4 17c1.8-.7 4-.9 6.2-.6M19.4 21c1.8-.7 4-.9 6.2-.6\"/><path fill=\"currentColor\" d=\"M20.5 6.6h4.2v8.6l-2.1-1.7-2.1 1.7z\"/></svg>",
  "award-winners": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M10.2 7.5H6.5c0 4 1.8 6.2 4.8 6.6M21.8 7.5h3.7c0 4-1.8 6.2-4.8 6.6\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M10 4h12v7.5a6 6 0 0 1-12 0z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16 17.5v4.2\"/><rect fill=\"currentColor\" x=\"10\" y=\"22\" width=\"12\" height=\"5.5\" rx=\"1.5\"/><path fill=\"currentColor\" d=\"M16 6.4l1.05 2.13 2.35.34-1.7 1.66.4 2.34L16 11.77l-2.1 1.1.4-2.34-1.7-1.66 2.35-.34z\"/></svg>",
  "funny-for-grown-ups-too": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"10.4\" cy=\"9.8\" r=\"3.4\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"21.6\" cy=\"9.8\" r=\"3.4\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"16\" cy=\"7.2\" r=\"3.8\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M7.5 13h17l-2.2 15H9.7z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M11.8 18.4q1.3-1.6 2.6 0M17.6 18.4q1.3-1.6 2.6 0\"/><path fill=\"currentColor\" d=\"M12.2 20.8h7.6a3.8 3.8 0 0 1-7.6 0z\"/></svg>",
  "made-by-hand": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M3 8.5V3h5.5M23.5 3H29v5.5M29 23.5V29h-5.5M8.5 29H3v-5.5\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M20.6 18.6l4-3.2\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M9.2 26.4c-.6-4.4.8-8.2 3.2-9.9-1.6-1.4-1.8-4.3 0-6s5-1.8 6.6 0 1.6 4.6 0 6c2.4 1.7 3.8 5.5 3.2 9.9z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M14.4 15.3q1.3 1 2.6 0\"/><path fill=\"currentColor\" d=\"M14.2 12.8a.95.95 0 1 0 .01 0zM17.2 12.8a.95.95 0 1 0 .01 0z\"/></svg>",
  "real-life-adventures": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" x=\"5\" y=\"6\" width=\"9\" height=\"13\" rx=\"2.5\"/><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" x=\"18\" y=\"6\" width=\"9\" height=\"13\" rx=\"2.5\"/><rect fill=\"currentColor\" x=\"13\" y=\"10\" width=\"6\" height=\"5\" rx=\"1\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"9.5\" cy=\"21\" r=\"6\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"22.5\" cy=\"21\" r=\"6\"/><path fill=\"currentColor\" d=\"M8 18.4a2.2 2.2 0 1 0 .01 0zM21 18.4a2.2 2.2 0 1 0 .01 0z\"/></svg>",
  "sing-along-musicals": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M15.1 15.2l3.6 3.6-9.4 9a1.9 1.9 0 0 1-2.7-2.7z\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" cx=\"20.6\" cy=\"11.4\" r=\"6\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M16.4 7.2l8.4 8.4\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M5.2 13.5V4.6l6-1.4V12\"/><path fill=\"currentColor\" d=\"M5.2 13.5a1.9 1.5 -20 1 1-3.6 1.2 1.9 1.5 -20 1 1 3.6-1.2zM11.2 12a1.9 1.5 -20 1 1-3.6 1.2 1.9 1.5 -20 1 1 3.6-1.2z\"/></svg>",
  "hanukkah": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M4 15.5V12M7 15.5V12M10 15.5V12M13 15.5V12M16 15.5V8.5M19 15.5V12M22 15.5V12M25 15.5V12M28 15.5V12\"/><path fill=\"currentColor\" d=\"M4 8c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2zM7 8c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2zM10 8c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2zM13 8c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2zM16 4.5c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2zM19 8c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2zM22 8c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2zM25 8c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2zM28 8c.75.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.35-1.3 1.1-2.2z\"/><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" x=\"3\" y=\"15.5\" width=\"26\" height=\"3.6\" rx=\"1.8\"/><path fill=\"currentColor\" d=\"M14.6 19h2.8v5.4h-2.8z\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" d=\"M9 28.5c0-2.9 3.1-4.6 7-4.6s7 1.7 7 4.6z\"/></svg>",
  "ramadan-eid": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"M12 7V4h8v3M16 4V2\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linejoin=\"round\" d=\"m9 10 3-3h8l3 3-2 19H11z\"/><path fill=\"currentColor\" d=\"M16 13a5.5 5.5 0 0 0-3.2 10 5 5 0 1 1 5.8-8.1A5.5 5.5 0 0 0 16 13zM22 13l.7 1.4 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2z\"/></svg>",
  "muslim-kids-at-the-center": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" d=\"M16 14c-4-3-8-3-12-2v14c4-1 8-1 12 2zM16 14c4-3 8-3 12-2v14c-4-1-8-1-12 2z\"/><path fill=\"currentColor\" d=\"m16 3 2 3 3.6-.4-.4 3.6 3 2-3 2 .4 3.6-3.6-.4-2 3-2-3-3.6.4.4-3.6-3-2 3-2-.4-3.6 3.6.4z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" d=\"M8 17h5M19 17h5M8 21h4M20 21h4\"/></svg>",
  "sibling-teams": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" d=\"M4 5h11v14L9.5 16 4 19zM17 5h11v14l-5.5-3-5.5 3z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8 25c2-3 5-3 8 0 3-3 6-3 8 0M11 22l5 5 5-5\"/><circle fill=\"var(--icon-3, #BFDCEB)\" cx=\"9.5\" cy=\"10.5\" r=\"2\"/><circle fill=\"var(--icon-3, #BFDCEB)\" cx=\"22.5\" cy=\"10.5\" r=\"2\"/></svg>",
  "girls-lead-the-way": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" cx=\"14\" cy=\"17\" r=\"11\"/><path fill=\"var(--icon-3, #BFDCEB)\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" d=\"m16 8-4 7-6 4 7 1 2 7 3-7 7-4-7-1z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M25 4v12\"/><path fill=\"var(--icon-2, #F2A36B)\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\" d=\"M25 5h5l-2 3 2 3h-5z\"/></svg>",
  "food-family-and-the-table": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><ellipse fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" cx=\"16\" cy=\"19\" rx=\"12\" ry=\"6\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M7 24v5M25 24v5M4 19H1v7h4M28 19h3v7h-4\"/><path fill=\"var(--icon-3, #F3D28A)\" stroke=\"currentColor\" stroke-width=\"1.8\" d=\"M10 18c1-5 11-5 12 0z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" d=\"M16 13v-2M10 8c0-2 2-2 2-5M18 8c0-2 2-2 2-5\"/></svg>",
  "inventors-and-problem-solvers": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" d=\"M5 13a9 9 0 1 1 15 7v3H10v-3a9 9 0 0 1-5-7z\"/><path fill=\"var(--icon-3, #C9B7E8)\" stroke=\"currentColor\" stroke-width=\"1.7\" d=\"m24 18 2-2 2 2-1 3 3 1v3l-3 1 1 3-2 2-3-2-2 2-2-2 1-3-3-1v-3l3-1-1-3 2-2 2 2z\"/><circle fill=\"var(--icon-2, #8EBFE6)\" stroke=\"currentColor\" stroke-width=\"1.5\" cx=\"24\" cy=\"24\" r=\"2.5\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M10 27h8M11 23v-7l3 2 3-2v7\"/></svg>",
  "around-the-world": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" x=\"5\" y=\"3\" width=\"22\" height=\"26\" rx=\"3\"/><circle fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" cx=\"16\" cy=\"15\" r=\"7\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" d=\"M9 15h14M16 8c3 3 3 11 0 14M16 8c-3 3-3 11 0 14M10 25h8\"/></svg>",
  "nothing-but-net": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5 5h16v11H7M7 17h16M9 18l2 10h8l2-10M11 21h10M12 25h8\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" cx=\"24\" cy=\"8\" r=\"5\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M19 8h10M24 3c-2 2-2 8 0 10M24 3c2 2 2 8 0 10\"/></svg>",
  "the-beautiful-game": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" d=\"M4 18c7 0 10-4 13-10l5 3-3 7 6 3c1 1 1 4-2 5H8c-3 0-5-3-4-8z\"/><circle fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" cx=\"25\" cy=\"9\" r=\"5\"/><path fill=\"currentColor\" d=\"m25 6 2 1.5-.8 2.5h-2.4L23 7.5z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M4 11H1M7 7 4 5\"/></svg>",
  "friday-night-football": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"M5 4v12M27 4v12M5 8h22M16 8v6\"/><circle fill=\"currentColor\" cx=\"5\" cy=\"3\" r=\"2\"/><circle fill=\"currentColor\" cx=\"27\" cy=\"3\" r=\"2\"/><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" d=\"M5 25c3-9 11-12 22-7-3 9-11 12-22 7z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" d=\"m11 24 10-5M14 20l4 4M17 19l3 3\"/></svg>",
  "ice-snow-and-underdogs": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" d=\"M8 5h10v12l7 3v5H7c-4 0-4-5 1-8z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M5 28h20c3 0 4-1 4-3M21 4v9M17 8h8M18 5l6 6M24 5l-6 6\"/></svg>",
  "wheels-and-waves": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M3 23c5 4 9 4 13 0s8-4 13 0v6H3z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"M5 16c6 2 14 2 22 0M7 13c5 1 11 1 18 0\"/><circle fill=\"currentColor\" cx=\"10\" cy=\"18\" r=\"2\"/><circle fill=\"currentColor\" cx=\"23\" cy=\"18\" r=\"2\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M4 7c4-4 8 4 12 0s8 4 12 0\"/></svg>",
  "girls-in-the-game": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" cx=\"16\" cy=\"8\" r=\"4\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16 12v8M16 15l-7-3M16 15l7-4M16 20l-5 8M16 20l7 7\"/><path fill=\"currentColor\" d=\"m25 3 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.8-.4z\"/><circle fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" cx=\"7\" cy=\"11\" r=\"3\"/></svg>",
  "black-joy-family-big-dreams": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><circle fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2.2\" cx=\"15\" cy=\"17\" r=\"11\"/><circle fill=\"currentColor\" cx=\"15\" cy=\"17\" r=\"4\"/><circle fill=\"var(--icon-tint, #ECC6B3)\" cx=\"15\" cy=\"17\" r=\"1.4\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M8 12a8 8 0 0 1 11-2M7 18a8 8 0 0 0 12 6\"/><path fill=\"currentColor\" d=\"m25 2 1.4 3 3.3.5-2.4 2.3.6 3.3-2.9-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5zM27 16l.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.3z\"/></svg>",
  "latino-families-many-stories": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" d=\"M5 28V13C5 6 10 3 16 3s11 3 11 10v15z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M11 28V16c0-4 2-6 5-6s5 2 5 6v12\"/><path fill=\"currentColor\" d=\"M24 5c-1-3-4-2-4 0-2-2-5 0-3 2l3 2 2-2 2 2 3-2c2-2-1-4-3-2zM9 7h2v7c2-1 4 0 4 2s-2 3-4 3-4-1-4-3c0-1 1-2 2-2z\"/></svg>",
  "asian-families-many-stories": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><rect fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" x=\"3\" y=\"3\" width=\"26\" height=\"26\" rx=\"4\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" d=\"M16 4v24M4 16h24\"/><path fill=\"currentColor\" d=\"M10 7a4 4 0 1 0 3 6 3.5 3.5 0 1 1-3-6zM19 13l3-5 4 5zM8 25h6l-3-5z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" d=\"M20 25v-6l5-1v5M20 25c-2 0-2-3 0-3M25 23c2 0 2-3 0-3\"/></svg>",
  "more-than-one-culture-at-home": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" d=\"M3 15 16 4l13 11v14H3z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" d=\"M16 5v24M3 20h26M8 15l4-4M20 14l4-4M6 25l4-4M20 27l7-7\"/><path fill=\"currentColor\" d=\"M16 17c-3-3-7 1-4 4l4 4 4-4c3-3-1-7-4-4z\"/></svg>",
  "families-with-pride": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"32\" height=\"32\" aria-hidden=\"true\"><path fill=\"var(--icon-tint, #ECC6B3)\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" d=\"M3 15 16 4l13 11v14H3z\"/><path fill=\"none\" stroke=\"#D96A5F\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"M7 23a9 9 0 0 1 18 0\"/><path fill=\"none\" stroke=\"#D99B27\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"M10 23a6 6 0 0 1 12 0\"/><path fill=\"none\" stroke=\"#4F86C6\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"M13 23a3 3 0 0 1 6 0\"/><path fill=\"currentColor\" d=\"M16 20c-2-3-6 0-3 3l3 3 3-3c3-3-1-6-3-3z\"/></svg>",
  'losing-someone-we-love': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 27S5 20.5 5 12.5A5.5 5.5 0 0 1 16 10a5.5 5.5 0 0 1 11 2.5C27 20.5 16 27 16 27Z" fill="var(--icon-1)" stroke="currentColor"/><path d="m16 4 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L13 6.3l2-.3Z" fill="none" stroke="currentColor"/></g></svg>',
  'grandparents': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="18" r="5.5" fill="var(--icon-1)" stroke="currentColor"/><circle cx="22.5" cy="18" r="5.5" fill="var(--icon-1)" stroke="currentColor"/><path d="M15 17.5c.7-.7 1.3-.7 2 0M4 16l-1-4m25 4 1-4" fill="none" stroke="currentColor"/></g></svg>',
  'adopted-and-found-families': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15 16 5l11 10v12H5Z" fill="var(--icon-1)" stroke="currentColor"/><path d="M16 23s-4.5-2.6-4.5-5.6a2.2 2.2 0 0 1 4.5-.9 2.2 2.2 0 0 1 4.5.9c0 3-4.5 5.6-4.5 5.6Z" fill="none" stroke="currentColor"/></g></svg>',
  'when-parents-live-apart': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 8.5 12l5.5 5v8H3Zm15 0 5.5-5 5.5 5v8H18Z" fill="var(--icon-1)" stroke="currentColor"/><path d="M11 9c3-3 7-3 10 0" fill="none" stroke="currentColor" stroke-dasharray="2 3"/></g></svg>',
  'kids-with-disabilities': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="21" r="6.5" fill="var(--icon-1)" stroke="currentColor"/><circle cx="14" cy="5.5" r="2" fill="none" stroke="currentColor"/><path d="M14 9v8h7l3 6M10 13h8" fill="none" stroke="currentColor"/></g></svg>',
  'kindness-and-fitting-in': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h22v14H14l-6 5v-5H5Z" fill="var(--icon-1)" stroke="currentColor"/><path d="M16 18s-4-2.3-4-5a2 2 0 0 1 4-.8 2 2 0 0 1 4 .8c0 2.7-4 5-4 5Z" fill="none" stroke="currentColor"/></g></svg>',
  'superheroes-kid-sized': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4 26 8v7c0 6.5-4.5 10.5-10 13C10.5 25.5 6 21.5 6 15V8Z" fill="var(--icon-1)" stroke="currentColor"/><path d="m17 9-4 8h4l-2 6" fill="none" stroke="currentColor"/></g></svg>',
  'space-and-stars': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3c5 4 6 10 4 17h-8c-2-7-1-13 4-17Z" fill="var(--icon-1)" stroke="currentColor"/><path d="M12 20l-4 4 1-6m11 2 4 4-1-6m-9 4v4m4-4v4" fill="none" stroke="currentColor"/><circle cx="16" cy="11" r="2" fill="none" stroke="currentColor"/></g></svg>',
  'dinosaurs': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28c-5 0-8-3-8-7 0-3 3-6 8-6s8 3 8 6c0 4-3 7-8 7Z" fill="var(--icon-1)" stroke="currentColor"/><ellipse cx="8" cy="10" rx="2.2" ry="3.2" transform="rotate(-20 8 10)" fill="var(--icon-1)" stroke="currentColor"/><ellipse cx="16" cy="7" rx="2.2" ry="3.4" fill="var(--icon-1)" stroke="currentColor"/><ellipse cx="24" cy="10" rx="2.2" ry="3.2" transform="rotate(20 24 10)" fill="var(--icon-1)" stroke="currentColor"/></g></svg>',
  'under-the-sea': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15c4-6 11-6 15 0-4 6-11 6-15 0Zm15 0 6-4v8Z" fill="var(--icon-1)" stroke="currentColor"/><path d="M3 26c3-2 5-2 8 0s5 2 8 0 5-2 8 0" fill="none" stroke="currentColor"/><circle cx="10" cy="14" r=".5" fill="none" stroke="currentColor"/></g></svg>',
  'robots': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="10" width="18" height="15" rx="3" fill="var(--icon-1)" stroke="currentColor"/><path d="M16 10V5m-4 15h8M4 15v5m24-5v5" fill="none" stroke="currentColor"/><circle cx="16" cy="4" r="1.5" fill="none" stroke="currentColor"/><circle cx="12" cy="15.5" r="1.5" fill="none" stroke="currentColor"/><circle cx="20" cy="15.5" r="1.5" fill="none" stroke="currentColor"/></g></svg>',
  'pirates-and-treasure': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l7-3 10 3 7-3v21l-7 3-10-3-7 3Z" fill="var(--icon-1)" stroke="currentColor"/><path d="m18 13 5 5m0-5-5 5M8 21c2-2 4-3 7-4" fill="none" stroke="currentColor" stroke-dasharray="0"/></g></svg>',
  'take-care-of-the-planet': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11" fill="var(--icon-1)" stroke="currentColor"/><path d="M16 23c0-6 3-9 8-10-1 6-4 9-8 10Zm0 0c-1-4-3-6-7-7 0 4 3 6 7 7" fill="none" stroke="currentColor"/></g></svg>',
  'horses': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 26V15a7 7 0 0 1 14 0v11h-5V15a2 2 0 0 0-4 0v11Z" fill="var(--icon-1)" stroke="currentColor"/><path d="M11 18h1m8 0h1m-10 4h1m8 0h1" fill="none" stroke="currentColor"/></g></svg>',
  'lunar-new-year': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3v3" fill="none" stroke="currentColor"/><ellipse cx="16" cy="14" rx="11" ry="7.5" fill="var(--icon-1)" stroke="currentColor"/><path d="M16 6.5c-5 4-5 11 0 15 5-4 5-11 0-15z" fill="var(--icon-2)" stroke="currentColor"/><path d="M12 21.5h8M16 21.5V29m-3-5v4m6-4v4" fill="none" stroke="currentColor"/></g></svg>',
  'black-history': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10c-3-2.5-7-3-12-3v18c5 0 9 .5 12 3 3-2.5 7-3 12-3V7c-5 0-9 .5-12 3z" fill="var(--icon-1)" stroke="currentColor"/><path d="M16 10v18" fill="none" stroke="currentColor"/><path d="m22 11.5 1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="var(--icon-2)" stroke="currentColor" stroke-width="1.25"/><path d="M8 13h4m-4 5h4" fill="none" stroke="currentColor"/></g></svg>',
  'spies-and-heists': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 13 11 5.5c2-1.5 3.5.5 5 .5s3-2 5-.5L23 13z" fill="var(--icon-1)" stroke="currentColor"/><path d="M3.5 14.5c8-2 17-2 25 0" fill="none" stroke="currentColor"/><circle cx="10" cy="22" r="4.5" fill="var(--icon-2)" stroke="currentColor"/><circle cx="22" cy="22" r="4.5" fill="var(--icon-2)" stroke="currentColor"/><path d="M14.5 21.5c1-.8 2-.8 3 0" fill="none" stroke="currentColor"/></g></svg>',
  'time-travel': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><g stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10.5A11.5 11.5 0 1 1 4.5 16" fill="var(--icon-1)" stroke="currentColor"/><path d="M5 4.5v6.5h6.5" fill="none" stroke="currentColor"/><path d="M16 9.5V16l4.5 3" fill="none" stroke="currentColor"/></g></svg>'
});
