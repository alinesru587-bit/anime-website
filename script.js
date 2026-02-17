const animeData = [
    {
      title: "Naruto",
      thumbnail: "assets/naruto.jpg",
      id: "naruto"
    },
    {
      title: "Demon Slayer",
      thumbnail: "assets/demonslayer.jpg",
      id: "demonslayer"
    }
  ];
  
  const animeList = document.getElementById("animeList");
  const searchInput = document.getElementById("search");
  
  // Display anime cards
  function displayAnime(list) {
    animeList.innerHTML = "";
    list.forEach(anime => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <img src="${anime.thumbnail}" alt="${anime.title}">
        <h3>${anime.title}</h3>
      `;
      card.onclick = () => {
        window.location.href = `episodes.html?anime=${anime.id}`;
      };
      animeList.appendChild(card);
    });
  }
  
  // Search filter
  searchInput.addEventListener("input", function() {
    const value = searchInput.value.toLowerCase();
    const filtered = animeData.filter(a => a.title.toLowerCase().includes(value));
    displayAnime(filtered);
  });
  
  displayAnime(animeData);
  