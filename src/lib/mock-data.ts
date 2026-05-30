import { Movie, TMDBResponse } from "@/types/movie";

export const MOCK_MOVIES = [
  {
    id: 1,
    title: "Dune: Part Two",
    overview: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    poster_path: "https://picsum.photos/seed/dune/500/750",
    backdrop_path: "https://picsum.photos/seed/duneb/1280/720",
    release_date: "2024-02-27",
    vote_average: 8.3,
    genre_ids: [878, 12]
  },
  {
    id: 2,
    title: "Godzilla x Kong: The New Empire",
    overview: "Following their explosive showdown, Godzilla and Kong must reunite against a colossal undiscovered threat hidden within our world.",
    poster_path: "https://picsum.photos/seed/kong/500/750",
    backdrop_path: "https://picsum.photos/seed/kongb/1280/720",
    release_date: "2024-03-27",
    vote_average: 7.2,
    genre_ids: [28, 878, 12]
  },
  {
    id: 3,
    title: "Kung Fu Panda 4",
    overview: "Po is gearing up to become the spiritual leader of his Valley of Peace, but also needs someone to take his place as Dragon Warrior.",
    poster_path: "https://picsum.photos/seed/panda/500/750",
    backdrop_path: "https://picsum.photos/seed/pandab/1280/720",
    release_date: "2024-03-02",
    vote_average: 7.1,
    genre_ids: [16, 28, 10751, 35, 14]
  },
  {
    id: 4,
    title: "Civil War",
    overview: "In the near future, a team of journalists travel across the United States during a rapidly escalating civil war.",
    poster_path: "https://picsum.photos/seed/war/500/750",
    backdrop_path: "https://picsum.photos/seed/warb/1280/720",
    release_date: "2024-04-10",
    vote_average: 7.0,
    genre_ids: [10752, 28, 18]
  },
  {
    id: 5,
    title: "Oppenheimer",
    overview: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    poster_path: "https://picsum.photos/seed/opp/500/750",
    backdrop_path: "https://picsum.photos/seed/oppb/1280/720",
    release_date: "2023-07-19",
    vote_average: 8.1,
    genre_ids: [18, 36]
  },
  {
    id: 6,
    title: "Spider-Man: Across the Spider-Verse",
    overview: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
    poster_path: "https://picsum.photos/seed/spider/500/750",
    backdrop_path: "https://picsum.photos/seed/spiderb/1280/720",
    release_date: "2023-05-31",
    vote_average: 8.4,
    genre_ids: [16, 28, 12, 878]
  },
  {
    id: 7,
    title: "The Batman",
    overview: "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
    poster_path: "https://picsum.photos/seed/batman/500/750",
    backdrop_path: "https://picsum.photos/seed/batmanb/1280/720",
    release_date: "2022-03-01",
    vote_average: 7.7,
    genre_ids: [80, 9648, 53]
  },
  {
    id: 8,
    title: "Avatar: The Way of Water",
    overview: "Set more than a decade after the events of the first film, learn the story of the Sully family (Jake, Neytiri, and their kids).",
    poster_path: "https://picsum.photos/seed/avatar/500/750",
    backdrop_path: "https://picsum.photos/seed/avatarb/1280/720",
    release_date: "2022-12-14",
    vote_average: 7.6,
    genre_ids: [878, 12, 28]
  },
  {
    id: 9,
    title: "Animal",
    overview: "The hardened son of a powerful industrialist returns home after years abroad and vows to take blood-soaked vengeance on those threatening his father's life.",
    poster_path: "https://picsum.photos/seed/animal/500/750",
    backdrop_path: "https://picsum.photos/seed/animalb/1280/720",
    release_date: "2023-12-01",
    vote_average: 7.3,
    genre_ids: [28, 80, 18]
  }
] as unknown as Movie[];

export const MOCK_TMDB_RESPONSE: TMDBResponse<Movie> = {
  page: 1,
  results: MOCK_MOVIES,
  total_pages: 10,
  total_results: 100
};
