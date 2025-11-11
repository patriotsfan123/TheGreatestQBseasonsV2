const { useState } = React;
const { Trophy, Medal, Award, Filter, Search, TrendingUp, X } = lucide;

function NFLQBMVPRankings() {
  const allSeasons = [
    { rank: 1, score: 369.5, player: "Peyton Manning", season: "2004", team: "Colts", mvpFinish: "1st", anyaPlus: 153, cmpPlus: 127, tdPlus: 168, intPlus: 120, ratePlus: 151, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 2, score: 369.0, player: "Tom Brady", season: "2007", team: "Patriots", mvpFinish: "1st", anyaPlus: 142, cmpPlus: 129, tdPlus: 153, intPlus: 126, ratePlus: 148, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 3, score: 360.5, player: "Dan Marino", season: "1984", team: "Dolphins", mvpFinish: "1st", anyaPlus: 150, cmpPlus: 127, tdPlus: 148, intPlus: 115, ratePlus: 141, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 4, score: 354.0, player: "Steve Young", season: "1994", team: "49ers", mvpFinish: "1st", anyaPlus: 141, cmpPlus: 138, tdPlus: 147, intPlus: 115, ratePlus: 147, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 5, score: 353.0, player: "Peyton Manning", season: "2013", team: "Broncos", mvpFinish: "1st", anyaPlus: 139, cmpPlus: 125, tdPlus: 145, intPlus: 120, ratePlus: 137, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 6, score: 351.5, player: "Aaron Rodgers", season: "2011", team: "Packers", mvpFinish: "1st", anyaPlus: 147, cmpPlus: 127, tdPlus: 153, intPlus: 127, ratePlus: 149, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 7, score: 348.5, player: "Joe Montana", season: "1989", team: "49ers", mvpFinish: "1st", anyaPlus: 141, cmpPlus: 152, tdPlus: 132, intPlus: 123, ratePlus: 149, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 8, score: 347.0, player: "Aaron Rodgers", season: "2020", team: "Packers", mvpFinish: "1st", anyaPlus: 135, cmpPlus: 127, tdPlus: 146, intPlus: 126, ratePlus: 140, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 9, score: 343.0, player: "Steve Young", season: "1992", team: "49ers", mvpFinish: "1st", anyaPlus: 139, cmpPlus: 129, tdPlus: 130, intPlus: 126, ratePlus: 142, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 9, score: 342.5, player: "Lamar Jackson", season: "2024", team: "Ravens", mvpFinish: "2nd", anyaPlus: 147, cmpPlus: 107, tdPlus: 151, intPlus: 127, ratePlus: 143, ydsLeader: false, tdLeader: false, rushYdsLeader: true, rushTdLeader: false },
    { rank: 10, score: 341.0, player: "Ken Stabler", season: "1976", team: "Raiders", mvpFinish: "1st", anyaPlus: 138, cmpPlus: 142, tdPlus: 148, intPlus: 94, ratePlus: 140, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 10, score: 342.0, player: "Drew Brees", season: "2011", team: "Saints", mvpFinish: "2nd", anyaPlus: 132, cmpPlus: 137, tdPlus: 131, intPlus: 111, ratePlus: 133, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 11, score: 339.5, player: "Daunte Culpepper", season: "2004", team: "Vikings", mvpFinish: "2nd", anyaPlus: 132, cmpPlus: 133, tdPlus: 136, intPlus: 120, ratePlus: 138, ydsLeader: true, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 12, score: 336.0, player: "Kurt Warner", season: "1999", team: "Rams", mvpFinish: "1st", anyaPlus: 134, cmpPlus: 130, tdPlus: 143, intPlus: 109, ratePlus: 136, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 13, score: 335.0, player: "Joe Montana", season: "1987", team: "49ers", mvpFinish: "~3rd", anyaPlus: 127, cmpPlus: 139, tdPlus: 138, intPlus: 110, ratePlus: 136, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 14, score: 333.5, player: "Randall Cunningham", season: "1998", team: "Vikings", mvpFinish: "2nd", anyaPlus: 140, cmpPlus: 140, tdPlus: 141, intPlus: 112, ratePlus: 134, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 14, score: 333.5, player: "Brett Favre", season: "1995", team: "Packers", mvpFinish: "1st", anyaPlus: 130, cmpPlus: 117, tdPlus: 135, intPlus: 115, ratePlus: 130, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 15, score: 334.0, player: "Roger Staubach", season: "1971", team: "Cowboys", mvpFinish: "1st", anyaPlus: 139, cmpPlus: 125, tdPlus: 128, intPlus: 132, ratePlus: 144, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 16, score: 328.5, player: "Bert Jones", season: "1976", team: "Colts", mvpFinish: "1st", anyaPlus: 141, cmpPlus: 124, tdPlus: 127, intPlus: 127, ratePlus: 118, ydsLeader: true, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 14, score: 330.5, player: "Matt Ryan", season: "2016", team: "Falcons", mvpFinish: "1st", anyaPlus: 141, cmpPlus: 128, tdPlus: 133, intPlus: 119, ratePlus: 140, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 15, score: 329.5, player: "Tom Brady", season: "2010", team: "Patriots", mvpFinish: "1st", anyaPlus: 128, cmpPlus: 117, tdPlus: 135, intPlus: 129, ratePlus: 130, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 18, score: 325.0, player: "Ken Anderson", season: "1981", team: "Bengals", mvpFinish: "1st", anyaPlus: 136, cmpPlus: 123, tdPlus: 123, intPlus: 131, ratePlus: 137, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 18, score: 325.0, player: "Ken Stabler", season: "1974", team: "Raiders", mvpFinish: "2nd", anyaPlus: 132, cmpPlus: 117, tdPlus: 137, intPlus: 113, ratePlus: 131, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 16, score: 329.0, player: "Kurt Warner", season: "2001", team: "Rams", mvpFinish: "1st", anyaPlus: 130, cmpPlus: 133, tdPlus: 136, intPlus: 87, ratePlus: 132, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 16, score: 329.0, player: "Drew Brees", season: "2009", team: "Saints", mvpFinish: "2nd", anyaPlus: 131, cmpPlus: 133, tdPlus: 131, intPlus: 111, ratePlus: 132, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 17, score: 325.5, player: "Joe Burrow", season: "2024", team: "Bengals", mvpFinish: "6th", anyaPlus: 118, cmpPlus: 122, tdPlus: 127, intPlus: 117, ratePlus: 127, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 18, score: 325.0, player: "Dan Marino", season: "1986", team: "Dolphins", mvpFinish: "3rd", anyaPlus: 128, cmpPlus: 121, tdPlus: 132, intPlus: 105, ratePlus: 124, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 18, score: 325.0, player: "Drew Brees", season: "2018", team: "Saints", mvpFinish: "2nd", anyaPlus: 131, cmpPlus: 141, tdPlus: 122, intPlus: 122, ratePlus: 134, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 19, score: 324.5, player: "Joe Montana", season: "1984", team: "49ers", mvpFinish: "~3rd", anyaPlus: 138, cmpPlus: 128, tdPlus: 125, intPlus: 124, ratePlus: 134, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 19, score: 324.5, player: "Tom Brady", season: "2016", team: "Patriots", mvpFinish: "2nd", anyaPlus: 138, cmpPlus: 119, tdPlus: 125, intPlus: 134, ratePlus: 133, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 20, score: 323.5, player: "Dan Fouts", season: "1981", team: "Chargers", mvpFinish: "2nd", anyaPlus: 134, cmpPlus: 111, tdPlus: 115, intPlus: 122, ratePlus: 125, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 20, score: 323.5, player: "Steve Young", season: "1993", team: "49ers", mvpFinish: "3rd", anyaPlus: 132, cmpPlus: 130, tdPlus: 133, intPlus: 99, ratePlus: 133, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 21, score: 328.0, player: "Warren Moon", season: "1990", team: "Oilers", mvpFinish: "3rd", anyaPlus: 127, cmpPlus: 121, tdPlus: 119, intPlus: 120, ratePlus: 129, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 21, score: 323.0, player: "Lamar Jackson", season: "2019", team: "Ravens", mvpFinish: "1st", anyaPlus: 125, cmpPlus: 106, tdPlus: 143, intPlus: 114, ratePlus: 128, ydsLeader: false, tdLeader: true, rushYdsLeader: true, rushTdLeader: false },
    { rank: 22, score: 322.5, player: "Patrick Mahomes", season: "2018", team: "Chiefs", mvpFinish: "1st", anyaPlus: 136, cmpPlus: 109, tdPlus: 144, intPlus: 105, ratePlus: 131, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 22, score: 322.5, player: "Brock Purdy", season: "2023", team: "49ers", mvpFinish: "4th", anyaPlus: 146, cmpPlus: 124, tdPlus: 137, intPlus: 96, ratePlus: 142, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 23, score: 321.0, player: "Roger Staubach", season: "1973", team: "Cowboys", mvpFinish: "~3rd", anyaPlus: 121, cmpPlus: 133, tdPlus: 135, intPlus: 100, ratePlus: 133, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 24, score: 320.0, player: "Jim Kelly", season: "1990", team: "Bills", mvpFinish: "~3rd", anyaPlus: 131, cmpPlus: 126, tdPlus: 134, intPlus: 114, ratePlus: 135, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 25, score: 317.0, player: "Jim Kelly", season: "1991", team: "Bills", mvpFinish: "~3rd", anyaPlus: 123, cmpPlus: 126, tdPlus: 136, intPlus: 100, ratePlus: 129, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 24, score: 312.0, player: "Fran Tarkenton", season: "1973", team: "Vikings", mvpFinish: "~3rd", anyaPlus: 122, cmpPlus: 130, tdPlus: 112, intPlus: 128, ratePlus: 132, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 23, score: 320.0, player: "Steve Young", season: "1997", team: "49ers", mvpFinish: "2nd", anyaPlus: 128, cmpPlus: 142, tdPlus: 114, intPlus: 122, ratePlus: 134, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 24, score: 319.5, player: "Aaron Rodgers", season: "2014", team: "Packers", mvpFinish: "1st", anyaPlus: 135, cmpPlus: 113, tdPlus: 132, intPlus: 127, ratePlus: 132, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 24, score: 319.5, player: "Patrick Mahomes", season: "2022", team: "Chiefs", mvpFinish: "1st", anyaPlus: 129, cmpPlus: 112, tdPlus: 124, intPlus: 110, ratePlus: 124, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 24, score: 319.5, player: "Dak Prescott", season: "2023", team: "Cowboys", mvpFinish: "2nd", anyaPlus: 121, cmpPlus: 125, tdPlus: 126, intPlus: 118, ratePlus: 129, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 25, score: 319.0, player: "Steve Young", season: "1998", team: "49ers", mvpFinish: "2nd", anyaPlus: 125, cmpPlus: 123, tdPlus: 130, intPlus: 112, ratePlus: 128, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 26, score: 318.5, player: "Drew Brees", season: "2004", team: "Chargers", mvpFinish: "~3rd", anyaPlus: 129, cmpPlus: 120, tdPlus: 132, intPlus: 125, ratePlus: 131, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 27, score: 317.5, player: "Peyton Manning", season: "2006", team: "Colts", mvpFinish: "3rd", anyaPlus: 131, cmpPlus: 116, tdPlus: 118, intPlus: 124, ratePlus: 126, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 27, score: 317.5, player: "Rich Gannon", season: "2002", team: "Raiders", mvpFinish: "1st", anyaPlus: 126, cmpPlus: 130, tdPlus: 104, intPlus: 127, ratePlus: 128, ydsLeader: true, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 28, score: 316.5, player: "Philip Rivers", season: "2008", team: "Chargers", mvpFinish: "3rd", anyaPlus: 128, cmpPlus: 114, tdPlus: 134, intPlus: 110, ratePlus: 127, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 29, score: 316.0, player: "Fran Tarkenton", season: "1975", team: "Vikings", mvpFinish: "1st", anyaPlus: 118, cmpPlus: 133, tdPlus: 116, intPlus: 120, ratePlus: 125, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 29, score: 316.5, player: "Ken Anderson", season: "1975", team: "Bengals", mvpFinish: "~3rd", anyaPlus: 129, cmpPlus: 122, tdPlus: 113, intPlus: 122, ratePlus: 127, ydsLeader: true, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 30, score: 315.5, player: "Donovan McNabb", season: "2004", team: "Eagles", mvpFinish: "2nd", anyaPlus: 130, cmpPlus: 115, tdPlus: 130, intPlus: 125, ratePlus: 131, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 30, score: 315.0, player: "Peyton Manning", season: "2003", team: "Colts", mvpFinish: "1st", anyaPlus: 125, cmpPlus: 124, tdPlus: 113, intPlus: 124, ratePlus: 124, ydsLeader: true, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 31, score: 314.5, player: "Brett Favre", season: "1996", team: "Packers", mvpFinish: "1st", anyaPlus: 121, cmpPlus: 109, tdPlus: 141, intPlus: 112, ratePlus: 126, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 32, score: 314.0, player: "Roger Staubach", season: "1979", team: "Cowboys", mvpFinish: "~3rd", anyaPlus: 133, cmpPlus: 111, tdPlus: 121, intPlus: 131, ratePlus: 132, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 33, score: 312.0, player: "Terry Bradshaw", season: "1978", team: "Steelers", mvpFinish: "1st", anyaPlus: 127, cmpPlus: 111, tdPlus: 143, intPlus: 97, ratePlus: 126, ydsLeader: false, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 32, score: 313.0, player: "Brett Favre", season: "2009", team: "Vikings", mvpFinish: "2nd", anyaPlus: 123, cmpPlus: 125, tdPlus: 126, intPlus: 123, ratePlus: 129, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 33, score: 312.0, player: "Peyton Manning", season: "2005", team: "Colts", mvpFinish: "2nd", anyaPlus: 130, cmpPlus: 125, tdPlus: 124, intPlus: 116, ratePlus: 129, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 34, score: 311.0, player: "Aaron Rodgers", season: "2021", team: "Packers", mvpFinish: "1st", anyaPlus: 123, cmpPlus: 117, tdPlus: 124, intPlus: 130, ratePlus: 128, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 31, score: 320.5, player: "Peyton Manning", season: "2000", team: "Colts", mvpFinish: "~3rd", anyaPlus: 127, cmpPlus: 118, tdPlus: 122, intPlus: 111, ratePlus: 123, ydsLeader: true, tdLeader: true, rushYdsLeader: false, rushTdLeader: false },
    { rank: 33, score: 313.0, player: "Mark Rypien", season: "1991", team: "Washington", mvpFinish: "1st", anyaPlus: 141, cmpPlus: 108, tdPlus: 132, intPlus: 115, ratePlus: 130, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
    { rank: 32, score: 314.5, player: "Vinny Testaverde", season: "1998", team: "Jets", mvpFinish: "~3rd", anyaPlus: 129, cmpPlus: 120, tdPlus: 129, intPlus: 122, ratePlus: 129, ydsLeader: false, tdLeader: false, rushYdsLeader: false, rushTdLeader: false },
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlayer, setFilterPlayer] = useState('All');
  const [filterEra, setFilterEra] = useState('All');
  const [showFormula, setShowFormula] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(null);

  const uniquePlayers = ['All', ...new Set(allSeasons.map(s => s.player))].sort();
  const eras = ['All', 'Modern (2020s)', '2010s', '2000s', '1990s', '1980s', '1970s'];
  
  const sortedSeasons = [...allSeasons].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    
    const aBonuses = (a.ydsLeader ? 1 : 0) + (a.tdLeader ? 1 : 0) + (a.rushYdsLeader ? 1 : 0) + (a.rushTdLeader ? 1 : 0);
    const bBonuses = (b.ydsLeader ? 1 : 0) + (b.tdLeader ? 1 : 0) + (b.rushYdsLeader ? 1 : 0) + (b.rushTdLeader ? 1 : 0);
    if (bBonuses !== aBonuses) return bBonuses - aBonuses;
    
    return a.player.localeCompare(b.player);
  }).map((season, index) => ({
    ...season,
    rank: index + 1
  }));

  const filteredSeasons = sortedSeasons.filter(season => {
    const matchesSearch = season.player.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         season.season.includes(searchTerm) ||
                         season.team.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlayer = filterPlayer === 'All' || season.player === filterPlayer;
    const seasonYear = parseInt(season.season);
    const matchesEra = filterEra === 'All' || 
                      (filterEra === 'Modern (2020s)' && seasonYear >= 2020) ||
                      (filterEra === '2010s' && seasonYear >= 2010 && seasonYear < 2020) ||
                      (filterEra === '2000s' && seasonYear >= 2000 && seasonYear < 2010) ||
                      (filterEra === '1990s' && seasonYear >= 1990 && seasonYear < 2000) ||
                      (filterEra === '1980s' && seasonYear >= 1980 && seasonYear < 1990) ||
                      (filterEra === '1970s' && seasonYear >= 1970 && seasonYear < 1980);
    return matchesSearch && matchesPlayer && matchesEra;
  });

  const getMedalColor = (rank) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-orange-400';
    return 'text-gray-500';
  };

  const getRowColor = (mvpFinish) => {
    if (mvpFinish === '1st') return 'bg-gradient-to-r from-yellow-600 to-orange-600';
    if (mvpFinish === '2nd') return 'bg-gradient-to-r from-blue-700 to-indigo-700';
    if (mvpFinish === '3rd' || mvpFinish.includes('~')) return 'bg-gray-700';
    return 'bg-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <i data-lucide="trophy" className="w-10 h-10 md:w-14 md:h-14 text-yellow-400"></i>
            <h1 className="text-3xl md:text-5xl font-bold text-white">Greatest QB Seasons</h1>
            <i data-lucide="trophy" className="w-10 h-10 md:w-14 md:h-14 text-yellow-400"></i>
          </div>
          <p className="text-gray-400 text-sm mt-2">Based on Index Stats Formula</p>
        </div>