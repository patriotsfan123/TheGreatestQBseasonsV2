// Data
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

// State
let state = {
  searchTerm: '',
  filterPlayer: 'All',
  filterEra: 'All',
  showFormula: false,
  selectedSeason: null
};

// Get unique players
const uniquePlayers = ['All', ...new Set(allSeasons.map(s => s.player))].sort();
const eras = ['All', 'Modern (2020s)', '2010s', '2000s', '1990s', '1980s', '1970s'];

// Helper functions
function getMedalColor(rank) {
  if (rank === 1) return 'text-yellow-400';
  if (rank === 2) return 'text-gray-300';
  if (rank === 3) return 'text-orange-400';
  return 'text-gray-500';
}

function getRowColor(mvpFinish) {
  if (mvpFinish === '1st') return 'bg-gradient-to-r from-yellow-600 to-orange-600';
  if (mvpFinish === '2nd') return 'bg-gradient-to-r from-blue-700 to-indigo-700';
  if (mvpFinish === '3rd' || mvpFinish.includes('~')) return 'bg-gray-700';
  return 'bg-gray-800';
}

function getSortedSeasons() {
  return [...allSeasons].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    
    const aBonuses = (a.ydsLeader ? 1 : 0) + (a.tdLeader ? 1 : 0) + (a.rushYdsLeader ? 1 : 0) + (a.rushTdLeader ? 1 : 0);
    const bBonuses = (b.ydsLeader ? 1 : 0) + (b.tdLeader ? 1 : 0) + (b.rushYdsLeader ? 1 : 0) + (b.rushTdLeader ? 1 : 0);
    if (bBonuses !== aBonuses) return bBonuses - aBonuses;
    
    return a.player.localeCompare(b.player);
  }).map((season, index) => ({
    ...season,
    rank: index + 1
  }));
}

function getFilteredSeasons() {
  const sortedSeasons = getSortedSeasons();
  
  return sortedSeasons.filter(season => {
    const matchesSearch = season.player.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
                         season.season.includes(state.searchTerm) ||
                         season.team.toLowerCase().includes(state.searchTerm.toLowerCase());
    const matchesPlayer = state.filterPlayer === 'All' || season.player === state.filterPlayer;
    const seasonYear = parseInt(season.season);
    const matchesEra = state.filterEra === 'All' || 
                      (state.filterEra === 'Modern (2020s)' && seasonYear >= 2020) ||
                      (state.filterEra === '2010s' && seasonYear >= 2010 && seasonYear < 2020) ||
                      (state.filterEra === '2000s' && seasonYear >= 2000 && seasonYear < 2010) ||
                      (state.filterEra === '1990s' && seasonYear >= 1990 && seasonYear < 2000) ||
                      (state.filterEra === '1980s' && seasonYear >= 1980 && seasonYear < 1990) ||
                      (state.filterEra === '1970s' && seasonYear >= 1970 && seasonYear < 1980);
    return matchesSearch && matchesPlayer && matchesEra;
  });
}

// Render functions
function render() {
  const app = document.getElementById('app');
  const filteredSeasons = getFilteredSeasons();
  
  app.innerHTML = `
    <div class="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 p-4 md:p-8">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-8">
          <div class="flex justify-center items-center gap-3 mb-4">
            <i data-lucide="trophy" class="w-10 h-10 md:w-14 md:h-14 text-yellow-400"></i>
            <h1 class="text-3xl md:text-5xl font-bold text-white">Greatest QB Seasons</h1>
            <i data-lucide="trophy" class="w-10 h-10 md:w-14 md:h-14 text-yellow-400"></i>
          </div>
          <p class="text-gray-400 text-sm mt-2">Based on Index Stats Formula</p>
        </div>

        <div class="bg-gray-800 bg-opacity-80 backdrop-blur rounded-lg p-4 md:p-6 mb-6 border border-blue-500">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="text-gray-300 text-sm font-semibold mb-2 block">Search</label>
              <div class="relative">
                <i data-lucide="search" class="absolute left-3 top-3 w-5 h-5 text-gray-400"></i>
                <input
                  type="text"
                  id="searchInput"
                  placeholder="Player, team, or year..."
                  value="${state.searchTerm}"
                  class="w-full pl-10 pr-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label class="text-gray-300 text-sm font-semibold mb-2 block">Filter by Player</label>
              <div class="relative">
                <i data-lucide="filter" class="absolute left-3 top-3 w-5 h-5 text-gray-400"></i>
                <select
                  id="playerFilter"
                  class="w-full pl-10 pr-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none appearance-none"
                >
                  ${uniquePlayers.map(player => `<option value="${player}" ${state.filterPlayer === player ? 'selected' : ''}>${player}</option>`).join('')}
                </select>
              </div>
            </div>
            <div>
              <label class="text-gray-300 text-sm font-semibold mb-2 block">Filter by Era</label>
              <div class="relative">
                <i data-lucide="trending-up" class="absolute left-3 top-3 w-5 h-5 text-gray-400"></i>
                <select
                  id="eraFilter"
                  class="w-full pl-10 pr-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none appearance-none"
                >
                  ${eras.map(era => `<option value="${era}" ${state.filterEra === era ? 'selected' : ''}>${era}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>
          
          <button
            id="toggleFormula"
            class="mt-4 text-blue-400 hover:text-blue-300 text-sm underline"
          >
            ${state.showFormula ? 'Hide' : 'Show'} Formula Details
          </button>
          
          ${state.showFormula ? `
            <div class="mt-4 bg-gray-900 bg-opacity-60 rounded-lg p-4 text-gray-300 text-sm">
              <p class="font-bold text-yellow-400 mb-2">Scoring Formula:</p>
              <p class="mb-2">Score = (ANY/A+ ÷ 2) + (Cmp%+ ÷ 2) + (TD%+ ÷ 2) + (INT%+ ÷ 2) + (Rate+ ÷ 2) + Bonuses</p>
              <p class="mb-1"><strong>Bonuses:</strong></p>
              <ul class="ml-4 space-y-1">
                <li>• League Leader Passing Yards: +10 pts</li>
                <li>• League Leader Passing TDs: +10 pts</li>
                <li>• QB Leader Rushing Yards: +5 pts</li>
                <li>• QB Leader Rushing TDs: +2.5 pts</li>
              </ul>
            </div>
          ` : ''}
        </div>

        <div class="bg-gray-800 bg-opacity-60 backdrop-blur rounded-lg overflow-hidden border border-blue-500">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-900 bg-opacity-80">
                <tr>
                  <th class="px-3 py-4 text-left text-yellow-400 font-bold text-xs md:text-sm">Rank</th>
                  <th class="px-3 py-4 text-left text-yellow-400 font-bold text-xs md:text-sm">Score</th>
                  <th class="px-3 py-4 text-left text-yellow-400 font-bold text-xs md:text-sm">Player</th>
                  <th class="px-3 py-4 text-left text-yellow-400 font-bold text-xs md:text-sm">Season</th>
                  <th class="px-3 py-4 text-left text-yellow-400 font-bold text-xs md:text-sm">Team</th>
                  <th class="px-3 py-4 text-left text-yellow-400 font-bold text-xs md:text-sm">MVP</th>
                  <th class="px-3 py-4 text-left text-yellow-400 font-bold text-xs md:text-sm">Bonuses</th>
                </tr>
              </thead>
              <tbody>
                ${filteredSeasons.map((season, idx) => `
                  <tr 
                    class="${getRowColor(season.mvpFinish)} border-b border-gray-700 hover:brightness-110 transition-all cursor-pointer season-row"
                    data-season-index="${idx}"
                  >
                    <td class="px-3 py-3">
                      <div class="flex items-center gap-2">
                        ${season.rank <= 3 ? `<i data-lucide="medal" class="w-4 h-4 md:w-5 md:h-5 ${getMedalColor(season.rank)}"></i>` : 
                          season.rank <= 10 ? `<i data-lucide="award" class="w-4 h-4 md:w-5 md:h-5 text-blue-400"></i>` : ''}
                        <span class="text-white font-bold text-sm md:text-base">#${season.rank}</span>
                      </div>
                    </td>
                    <td class="px-3 py-3">
                      <span class="text-white font-bold text-base md:text-lg">${season.score.toFixed(1)}</span>
                    </td>
                    <td class="px-3 py-3">
                      <span class="text-white font-semibold text-xs md:text-sm">${season.player}</span>
                    </td>
                    <td class="px-3 py-3">
                      <span class="text-gray-200 text-xs md:text-sm">${season.season}</span>
                    </td>
                    <td class="px-3 py-3">
                      <span class="text-gray-200 text-xs md:text-sm">${season.team}</span>
                    </td>
                    <td class="px-3 py-3">
                      <span class="text-xs md:text-sm font-semibold ${
                        season.mvpFinish === '1st' ? 'text-yellow-400' :
                        season.mvpFinish === '2nd' ? 'text-gray-300' :
                        'text-orange-400'
                      }">
                        ${season.mvpFinish}
                      </span>
                    </td>
                    <td class="px-3 py-3">
                      <div class="flex gap-1 flex-wrap">
                        ${season.ydsLeader ? '<span class="bg-blue-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">YDS</span>' : ''}
                        ${season.tdLeader ? '<span class="bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">TD</span>' : ''}
                        ${season.rushYdsLeader ? '<span class="bg-purple-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">R-YDS</span>' : ''}
                        ${season.rushTdLeader ? '<span class="bg-purple-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">R-TD</span>' : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="mt-6 bg-blue-900 bg-opacity-40 backdrop-blur rounded-lg p-4 border border-blue-600">
          <h3 class="text-lg font-bold text-blue-300 mb-3">🏈 Top 10 All-Time QB Seasons</h3>
          <div class="text-gray-300 text-sm space-y-1">
            <p><strong class="text-yellow-400">1. Peyton Manning 2004:</strong> 369.5</p>
            <p><strong class="text-gray-300">2. Tom Brady 2007:</strong> 369.0</p>
            <p><strong class="text-orange-400">3. Dan Marino 1984:</strong> 360.5</p>
            <p><strong>4. Steve Young 1994:</strong> 354.0</p>
            <p><strong>5. Peyton Manning 2013:</strong> 353.0</p>
            <p><strong>6. Aaron Rodgers 2011:</strong> 351.5</p>
            <p><strong>7. Aaron Rodgers 2020:</strong> 347.0</p>
            <p><strong>8. Steve Young 1992:</strong> 343.0</p>
            <p><strong>9. Lamar Jackson 2024:</strong> 342.5</p>
            <p><strong>10. Drew Brees 2011:</strong> 342.0</p>
          </div>
        </div>
      </div>
    </div>

    ${state.selectedSeason ? `
      <div class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50" id="modal">
        <div class="bg-gray-800 rounded-lg p-6 max-w-2xl w-full border-2 border-blue-500 max-h-screen overflow-y-auto">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h2 class="text-2xl font-bold text-white">${state.selectedSeason.player} - ${state.selectedSeason.season}</h2>
              <p class="text-gray-400">${state.selectedSeason.team} | MVP: ${state.selectedSeason.mvpFinish}</p>
            </div>
            <button id="closeModal" class="text-gray-400 hover:text-white">
              <i data-lucide="x" class="w-6 h-6"></i>
            </button>
          </div>
          
          <div class="bg-gray-900 rounded-lg p-4">
            <div class="text-center mb-4">
              <p class="text-gray-400 text-sm">Total Score</p>
              <p class="text-5xl font-bold text-yellow-400">${state.selectedSeason.score.toFixed(1)}</p>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-gray-800 rounded p-3">
                <p class="text-gray-400 text-xs mb-1">ANY/A+</p>
                <p class="text-2xl font-bold text-white">${state.selectedSeason.anyaPlus}</p>
                <p class="text-green-400 text-sm">+${(state.selectedSeason.anyaPlus / 2).toFixed(1)} pts</p>
              </div>
              <div class="bg-gray-800 rounded p-3">
                <p class="text-gray-400 text-xs mb-1">Cmp%+</p>
                <p class="text-2xl font-bold text-white">${state.selectedSeason.cmpPlus}</p>
                <p class="text-green-400 text-sm">+${(state.selectedSeason.cmpPlus / 2).toFixed(1)} pts</p>
              </div>
              <div class="bg-gray-800 rounded p-3">
                <p class="text-gray-400 text-xs mb-1">TD%+</p>
                <p class="text-2xl font-bold text-white">${state.selectedSeason.tdPlus}</p>
                <p class="text-green-400 text-sm">+${(state.selectedSeason.tdPlus / 2).toFixed(1)} pts</p>
              </div>
              <div class="bg-gray-800 rounded p-3">
                <p class="text-gray-400 text-xs mb-1">INT%+</p>
                <p class="text-2xl font-bold text-white">${state.selectedSeason.intPlus}</p>
                <p class="text-green-400 text-sm">+${(state.selectedSeason.intPlus / 2).toFixed(1)} pts</p>
              </div>
              <div class="bg-gray-800 rounded p-3">
                <p class="text-gray-400 text-xs mb-1">Rate+</p>
                <p class="text-2xl font-bold text-white">${state.selectedSeason.ratePlus}</p>
                <p class="text-green-400 text-sm">+${(state.selectedSeason.ratePlus / 2).toFixed(1)} pts</p>
              </div>
              <div class="bg-gray-800 rounded p-3">
                <p class="text-gray-400 text-xs mb-1">Bonuses</p>
                <div class="flex gap-1 mb-2 flex-wrap">
                  ${state.selectedSeason.ydsLeader ? '<span class="bg-blue-600 text-white text-xs px-2 py-1 rounded">YDS</span>' : ''}
                  ${state.selectedSeason.tdLeader ? '<span class="bg-green-600 text-white text-xs px-2 py-1 rounded">TD</span>' : ''}
                  ${state.selectedSeason.rushYdsLeader ? '<span class="bg-purple-600 text-white text-xs px-2 py-1 rounded">R-YDS</span>' : ''}
                  ${state.selectedSeason.rushTdLeader ? '<span class="bg-purple-500 text-white text-xs px-2 py-1 rounded">R-TD</span>' : ''}
                </div>
                <p class="text-green-400 text-sm">+${((state.selectedSeason.ydsLeader ? 10 : 0) + (state.selectedSeason.tdLeader ? 10 : 0) + (state.selectedSeason.rushYdsLeader ? 5 : 0) + (state.selectedSeason.rushTdLeader ? 2.5 : 0)).toFixed(1)} pts</p>
              </div>
            </div>
          </div>
          
          <button id="closeModalBtn" class="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Close
          </button>
        </div>
      </div>
    ` : ''}
  `;

  // Initialize Lucide icons
  lucide.createIcons();

  // Add event listeners with proper handling
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchTerm = e.target.value;
      render();
    });
  }

  const playerFilter = document.getElementById('playerFilter');
  if (playerFilter) {
    playerFilter.addEventListener('change', (e) => {
      state.filterPlayer = e.target.value;
      render();
    });
  }

  const eraFilter = document.getElementById('eraFilter');
  if (eraFilter) {
    eraFilter.addEventListener('change', (e) => {
      state.filterEra = e.target.value;
      render();
    });
  }

  const toggleFormula = document.getElementById('toggleFormula');
  if (toggleFormula) {
    toggleFormula.addEventListener('click', () => {
      state.showFormula = !state.showFormula;
      render();
    });
  }

  document.querySelectorAll('.season-row').forEach((row, idx) => {
    row.addEventListener('click', () => {
      state.selectedSeason = filteredSeasons[idx];
      render();
    });
  });

  if (state.selectedSeason) {
    document.getElementById('modal').addEventListener('click', (e) => {
      if (e.target.id === 'modal') {
        state.selectedSeason = null;
        render();
      }
    });

    document.getElementById('closeModal').addEventListener('click', () => {
      state.selectedSeason = null;
      render();
    });

    document.getElementById('closeModalBtn').addEventListener('click', () => {
      state.selectedSeason = null;
      render();
    });
  }
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
  render();
});