import { SearchBar } from 'features/search-bar/ui/SearchBar';

export function HomePage(){
  return (
    <main className="container" style={{padding:'24px 0'}}>
      <SearchBar />
    </main>
  );
}
